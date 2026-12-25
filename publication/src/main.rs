//! Offline helper. The two key operations accept independent seed material on stdin only.
mod batch;
use sapling::{
    bundle::OutputDescription,
    note_encryption::{
        SaplingDomain, Zip212Enforcement, sapling_note_encryption, try_sapling_note_decryption,
    },
    value::{NoteValue, ValueCommitTrapdoor, ValueCommitment},
    zip32::{ExtendedSpendingKey, IncomingViewingKey},
};
use serde_json::json;
use sha2::{Digest, Sha256};
use std::{
    env, fs,
    io::{self, Read},
};
use zcash_keys::{
    encoding::AddressCodec,
    keys::{UnifiedSpendingKey, transparent::IncomingViewingKey as _},
};
use zcash_note_encryption::Domain;
use zcash_primitives::transaction::Transaction;
use zcash_protocol::consensus::{BranchId, MainNetwork};
use zeroize::Zeroizing;
type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;
fn seed() -> Result<Zeroizing<[u8; 64]>> {
    let mut s = Zeroizing::new([0; 64]);
    io::stdin().read_exact(&mut *s)?;
    Ok(s)
}
fn public_view(ivk: &str) -> Result<IncomingViewingKey> {
    let raw: [u8; 64] = hex::decode(ivk)?
        .try_into()
        .map_err(|_| "Expected an archive-only viewing key")?;
    Option::from(IncomingViewingKey::from_bytes(&raw)).ok_or("Invalid archive key".into())
}
fn exercise(ivk: IncomingViewingKey, bytes: &[u8]) -> Result<()> {
    if bytes.len() != 512000 {
        return Err("Need 1,000 records".into());
    }
    let prepared = ivk.prepare();
    let mut rng = rand::rng();
    let mut recovered = Vec::new();
    let mut addr = zip32::DiversifierIndex::default();
    for chunk in bytes.chunks_exact(512) {
        let (j, pa) = ivk.find_address(addr).ok_or("Cannot diversify")?;
        addr = j;
        addr.increment().map_err(|_| "Diversifier exhausted")?;
        let value = NoteValue::from_raw(0);
        let cv = ValueCommitment::derive(value, ValueCommitTrapdoor::random(&mut rng));
        let note = pa.create_note(
            value,
            sapling::util::generate_random_rseed(Zip212Enforcement::On, &mut rng),
        );
        let cmu = note.cmu();
        let enc = sapling_note_encryption(None, note, chunk.try_into()?, &mut rng);
        let epk = SaplingDomain::epk_bytes(enc.epk());
        let ct = enc.encrypt_note_plaintext().0;
        let out = enc.encrypt_outgoing_plaintext(&cv, &cmu, &mut rng);
        // Only the note encryption layer is exercised here. There is no Groth16 proof.
        let output = OutputDescription::from_parts(cv, cmu, epk, ct, out, ());
        let (_, _, memo) = try_sapling_note_decryption(&prepared, &output, Zip212Enforcement::On)
            .ok_or("Decryption failed")?;
        if memo.as_slice() != chunk {
            return Err("Record changed".into());
        }
        recovered.extend_from_slice(&memo);
    }
    println!(
        "{}",
        json!({"mode":"local note encryption only","records":1000,"sha256":hex::encode(Sha256::digest(&recovered))})
    );
    Ok(())
}
fn main() -> Result<()> {
    let args: Vec<_> = env::args().collect();
    match args.get(1).map(String::as_str) {
        Some("trial") if args.len()==4=>batch::offline_trial(args[2].parse()?,&args[3])?,
        Some("prepare") if args.len()==9=>{
            // An offline signer. No network calls. Seed is never a command-line argument.
            let k=UnifiedSpendingKey::from_seed(&MainNetwork,seed()?.as_ref(),zip32::AccountId::ZERO)
                .map_err(|_|"Account derivation failed")?;
            let account=k.transparent().ok_or("Missing transparent account")?;
            let (addr,index)=account.to_account_pubkey().derive_external_ivk().map_err(|_|"Invalid address")?.default_address();
            if index.index()!=0 || addr.encode(&MainNetwork)!=args[8]{return Err("Incorrect owner address".into())}
            let sk=account.derive_external_secret_key(index).map_err(|_|"Key derivation failed")?;
            batch::prepare(args[2].parse()?,&fs::read(&args[3])?,&fs::read(&args[4])?,&args[5],args[6].parse()?,args[7].parse()?,sk,addr)?;
        }
        Some("funding")=>{
            let k=UnifiedSpendingKey::from_seed(&MainNetwork,seed()?.as_ref(),zip32::AccountId::ZERO)
                .map_err(|_|"Account derivation failed")?;
            let ivk=k.transparent().ok_or("No transparent component")?.to_account_pubkey().derive_external_ivk().map_err(|_|"Derivation failed")?;
            let (t,index)=ivk.default_address();
            if index.index()!=0 {return Err("Unexpected index".into())}
            println!("{}",json!({"address":t.encode(&MainNetwork),"path":"m/44'/133'/0'/0/0","network":"Zcash mainnet"}));
        }
        Some("archive-view")=>{
            let key=ExtendedSpendingKey::master(seed()?.as_ref());
            let ivk=key.ok_or("Invalid seed")?.to_diversifiable_full_viewing_key().to_external_ivk();
            println!("{}",hex::encode(ivk.to_bytes()));
        }
        Some("check-notes") if args.len()==4=>exercise(public_view(&args[2])?,&fs::read(&args[3])?)?,
        Some("read") if args.len()==4=>{
            let prepared=public_view(&args[2])?.prepare();
            let mut raw=Vec::new();
            io::stdin().take(2_000_001).read_to_end(&mut raw)?;
            if raw.len()>2_000_000{return Err("Oversized transfer".into())}
            let mut buf=raw.as_slice();
            let tx=Transaction::read(&mut buf,BranchId::Nu5)?;
            if !buf.is_empty()||tx.txid().to_string()!=args[3]{return Err("Wrong transaction".into())}
            let mut found=Vec::new();
            if let Some(bundle)=tx.into_data().sapling_bundle(){
                for output in bundle.shielded_outputs(){
                    if let Some((note,_,memo))=try_sapling_note_decryption(&prepared,output,Zip212Enforcement::On) {
                        if note.value().inner()==0 && memo.starts_with(b"\xffCW3") {found.push(hex::encode(memo))}
                    }
                }
            }
            println!("{}",serde_json::to_string(&found)?);
        }
        _=>return Err("Use funding, archive-view, check-notes <archive-ivk> <file> or read <archive-ivk> <txid>".into())
    }
    Ok(())
}
