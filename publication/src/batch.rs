//! Fixed-purpose offline transaction construction. Does not contact an RPC.
use super::*;
use zcash_primitives::transaction::{
    builder::{BuildConfig, Builder, BundlePadding},
    fees::zip317::FeeRule,
};
use zcash_proofs::prover::LocalTxProver;
use zcash_protocol::{consensus::BlockHeight, memo::MemoBytes, value::Zatoshis};
use zcash_transparent::{
    address::TransparentAddress,
    builder::{NoPqKeys, TransparentSigningSet},
    bundle::{OutPoint, TxOut},
};

const READER: &str = include_str!("../reader.ivk");
const ROOT: &str = "cb1dbc586fb4c1b67057f872dfe1b00dd6d792382c35a1c04132acf14df0c4f5";
pub fn build(
    bytes: &[u8],
    batch: usize,
    sk: secp256k1::SecretKey,
    prev: OutPoint,
    amount: u64,
    height: u32,
    prover: &LocalTxProver,
) -> Result<Vec<u8>> {
    if batch >= 32 || bytes.len() != 512000 || hex::encode(Sha256::digest(bytes)) != ROOT {
        return Err("Unexpected batch or Genesis digest".into());
    }
    let start = batch * 32;
    let end = (start + 32).min(1000);
    // One transparent input and change, plus one Sapling output per record.
    let fee = ((end - start + 1) as u64) * 1000;
    let change = amount
        .checked_sub(fee)
        .filter(|x| *x >= 10000)
        .ok_or("Insufficient balance or dust change")?;
    let mut keys = TransparentSigningSet::new();
    let pk = keys.add_key(sk);
    let self_addr = TransparentAddress::from_pubkey(&pk);
    let mut b = Builder::new(
        MainNetwork,
        BlockHeight::from_u32(height),
        BuildConfig::Standard {
            sapling_anchor: Some(sapling::Anchor::empty_tree()),
            orchard_anchor: None,
            ironwood_anchor: None,
            orchard_padding: BundlePadding::DEFAULT,
            ironwood_padding: BundlePadding::DEFAULT,
        },
    );
    let coin = TxOut::new(Zatoshis::from_u64(amount)?, self_addr.script().into());
    b.add_transparent_p2pkh_input(pk, prev, coin)?;
    b.add_transparent_output(&self_addr, Zatoshis::from_u64(change)?)?;
    let ivk = public_view(READER.trim())?;
    let mut cursor = zip32::DiversifierIndex::default();
    for i in 0..end {
        let (j, to) = ivk.find_address(cursor).ok_or("No receiver")?;
        cursor = j;
        cursor.increment().map_err(|_| "No further receivers")?;
        if i >= start {
            let memo = MemoBytes::from_bytes(&bytes[i * 512..(i + 1) * 512])
                .map_err(|_| "Invalid memo")?;
            b.add_sapling_output::<std::convert::Infallible>(None, to, Zatoshis::ZERO, memo)?;
        }
    }
    let built = b.build(
        &keys,
        &NoPqKeys,
        &[],
        &[],
        rand::rng(),
        prover,
        prover,
        &FeeRule::standard(),
    )?;
    let tx = built.transaction();
    let mut raw = Vec::new();
    tx.write(&mut raw)?;
    let mut buf = raw.as_slice();
    let recovered = Transaction::read(&mut buf, BranchId::Nu5)?.into_data();
    let t = recovered.transparent_bundle().ok_or("No change")?;
    if t.vout().len() != 1
        || t.vout()[0].value().into_u64() != change
        || t.vout()[0].recipient_address() != Some(self_addr)
    {
        return Err("Change mismatch".into());
    }
    let outputs = recovered
        .sapling_bundle()
        .ok_or("No records")?
        .shielded_outputs();
    let prepared = ivk.prepare();
    let mut notes = Vec::new();
    for o in outputs {
        let (note, _, memo) = try_sapling_note_decryption(&prepared, o, Zip212Enforcement::On)
            .ok_or("Unreadable output")?;
        if note.value().inner() != 0 {
            return Err("Nonzero archive output".into());
        }
        notes.push(memo);
    }
    notes.sort();
    if notes.concat() != bytes[start * 512..end * 512] {
        return Err("Record mismatch".into());
    }
    Ok(raw)
}

pub fn offline_trial(batch: usize, path: &str) -> Result<()> {
    let bytes = fs::read(path)?;
    let sk = secp256k1::SecretKey::from_secret_bytes([37u8; 32])?;
    // Nonexistent outpoint. A trial cannot spend any coins. Never serialize it to the filesystem.
    let raw = build(
        &bytes,
        batch,
        sk,
        OutPoint::new([0; 32], 0),
        5_000_000,
        3712665,
        &LocalTxProver::bundled(),
    )?;
    println!(
        "{}",
        json!({"mode":"offline proof with nonexistent input","batch":batch,"bytes":raw.len(),"verifiedRecoveredMemos":32.min(1000-batch*32),"broadcast":false})
    );
    Ok(())
}

// This command can only return change to the first address of the signing account.
// Batch zero requires a funding transaction. All later batches must spend the
// preceding batch's change. Check its confirmation separately on a synced node.
pub fn prepare(
    batch: usize,
    payload: &[u8],
    parent: &[u8],
    txid: &str,
    vout: u32,
    height: u32,
    sk: secp256k1::SecretKey,
    owner: TransparentAddress,
) -> Result<()> {
    if parent.len() > 2_000_000
        || batch >= 32
        || height < 3_590_000
        || hex::encode(Sha256::digest(payload)) != ROOT
    {
        return Err("Unexpected input, payload, network height or batch".into());
    }
    let mut buf = parent;
    let previous = Transaction::read(&mut buf, BranchId::Nu5)?;
    if !buf.is_empty() || previous.txid().to_string() != txid {
        return Err("Funding txid mismatch".into());
    }
    let prev = OutPoint::new(*previous.txid().as_ref(), vout);
    let data = previous.into_data();
    let coin = data
        .transparent_bundle()
        .and_then(|t| t.vout().get(vout as usize))
        .ok_or("Missing funding output")?;
    if coin.recipient_address() != Some(owner) {
        return Err("Wrong recipient".into());
    }
    let amount = coin.value().into_u64();
    let ivk = public_view(READER.trim())?.prepare();
    let mut notes = Vec::new();
    if let Some(bundle) = data.sapling_bundle() {
        for o in bundle.shielded_outputs() {
            if let Some((note, _, memo)) =
                try_sapling_note_decryption(&ivk, o, Zip212Enforcement::On)
            {
                if note.value().inner() == 0 && memo.starts_with(b"\xffCW3") {
                    notes.push(memo)
                }
            }
        }
    }
    notes.sort();
    if (batch == 0 && !notes.is_empty())
        || (batch > 0
            && (vout != 0 || notes.concat() != payload[(batch - 1) * 16384..batch * 16384]))
    {
        return Err("Batch gap or duplicate".into());
    }
    let remaining = ((1000 - batch * 32 + 32 - batch) as u64) * 1000;
    if amount < remaining + 10000 {
        return Err("One confirmed output must cover all remaining fees plus change".into());
    }
    let raw = build(
        payload,
        batch,
        sk,
        prev,
        amount,
        height,
        &LocalTxProver::bundled(),
    )?;
    let tx = Transaction::read(raw.as_slice(), BranchId::Nu5)?;
    let txid = tx.txid().to_string();
    let fee = (32.min(1000 - 32 * batch) + 1) as u64 * 1000;
    println!(
        "{}",
        json!({"batch":batch,"owner":owner.encode(&MainNetwork),"feeZat":fee,
        "changeZat":amount-fee,"txid":txid,"raw":hex::encode(raw),"broadcast":false})
    );
    Ok(())
}
