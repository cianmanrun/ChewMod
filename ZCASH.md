# ChewMod CW3 · Zcash publication and recovery

**Complete on Zcash mainnet.** The 32 transactions carry 1,000 records. The final eight records (#0993–#1000) are in [block 3,712,924](https://blockchair.com/zcash/transaction/5fa4be6660e31e26fe128e277b70c3453da4b0b6d6e7996b0fce8e5a633f555e). Recovery from the raw transactions in a clean directory reproduced the 512,000-byte archive and the 1,185,376-byte GGUF. The website serves a mirror for speed.

**First batch.** Records #0001–#0032 were confirmed at Zcash mainnet height 3,712,802 in [transaction 8ed2ae83044a90a9addf346daf5cf263a5e74f184a33992c7c66be52acea77a6](https://blockchair.com/zcash/transaction/8ed2ae83044a90a9addf346daf5cf263a5e74f184a33992c7c66be52acea77a6). All 32 decrypted memos matched the first 16,384 archive bytes. The [index](publication/receipts.json) lists each verified batch in record order. With the reader and a synced node configured as below, run `python publication/verify_published.py` from the repository to verify published batches. See [receipts](publication/receipts.json). The site distributes a copy of the archive over HTTPS. It runs locally in the browser. There is no dependency on a second blockchain.

## Payload

The SHA-256 of the 512,000-byte file is `cb1dbc586fb4c1b67057f872dfe1b00dd6d792382c35a1c04132acf14df0c4f5`. The Genesis model is a lossy Q8 conversion of [stories260K](https://huggingface.co/ggml-org/models/blob/main/tinyllamas/stories260K.gguf) from Karpathy’s llama2.c project. The original GGUF has SHA-256 `270cba1bd5109f42d03350f60406024560464db173c0e387d91f0426d3bd256d`. Each group of 32 little-endian floats uses the maximum absolute value divided by 127, floored at 1e-15, as its float32 scale. Round each normalized value to the nearest signed byte, ties to even. The committed file can restore the quantized model exactly. It cannot restore the original unquantized floats.

Each giraffe owns a 512-byte binary record, carried by one zero-value Sapling memo. Integer fields are unsigned big endian unless noted.

|Offset|Content|
|---|---|
|0|FF 43 57 33|
|4|Two-byte serial, 1 to 1000|
|6|Eight trait nibbles, high nibble first|
|10|Two-byte weight length W|
|12|Two-byte recovery length A|
|14|W signed int8 weights, then A recovery bytes, then zero padding|
|480 in record 1 only|32 bytes of SHA-256 for the external Gemma GGUF|

Order by serial, reject gaps or repeats and verify the full digest. Join the two streams separately. The recovery stream starts with a 4-byte GGUF header length, 4-byte group count, 32-byte reconstructed model digest, GGUF header including tokenizer, 9,150 little-endian float32 scales and an XZ-compressed UTF-8 JSON bundle of the offline gallery and notices. Expand every weight using its group scale and append little-endian float32 values to the header. Expected GGUF SHA-256 is `1cbdaf9a728c25a4226bf2861b8978ee9c5b780dace781921791f1155a19e9c4`. Gemma weights are **not** in this archive.

## Recover locally

Run `python recover_genesis.py web/genesis.bin recovered` from the repository. In the downloadable kit use `python recover_genesis.py genesis.bin recovered`. Use a new destination. Open recovered/index.html locally or load the recovered GGUF in a compatible llama.cpp runtime. No model server or wallet is needed.

## Publication tools

Build with `cargo build --locked --release --manifest-path publication/Cargo.toml`. The bundled prover includes the Sapling parameters. Put the executable on PATH. The reader.ivk file is an intentionally public incoming viewing key for zero-value records, generated independently from the funding wallet. All records are public. Never use these memo receivers for funds.

* `chewmod-publish trial 0 web/genesis.bin` builds proofs with a nonexistent input and checks all decoded records and change. Repeat for batch numbers 0 through 31. Trials do not access the network.
* `python publication/check_chain.py PATH_TO_EXECUTABLE` tests two chained transactions with an ephemeral account, a synthetic funding output, duplicate rejection, txid checking and recovery. It does not broadcast.
* The offline `prepare` command accepts a zero-based batch number, archive filename, previous raw binary transaction filename, previous txid, output index, target block height and owner address in that order. The signer must supply its 64-byte BIP39 seed via an anonymous stdin pipe on a trusted device. Keep key material out of arguments, logs, shells, websites and repositories. Account zero uses the first external transparent receiver at m/44'/133'/0'/0/0. Signed bytes are sensitive until broadcast.
* Before signing, independently check the funding output, confirmations, unspent status, current consensus upgrade and fees against a synced mainnet node. Batch 0 requires one confirmed P2PKH output. Each subsequent batch spends only the preceding transaction’s confirmed change at output zero. Persist the submitted txid and confirm it before advancing. If a submission times out, check the txid and input before any retry. Never silently replace a pending transaction. The helper has no broadcast function.
* There are 31 batches of 32 records and a last batch of 8. Under [ZIP 317 revision 2](https://zips.z.cash/zip-0317) at 1,000 zatoshis per action and one transparent input and change, the fees paid were 31 × 33,000 + 9,000 = 1,032,000 zatoshis. Minimum final change is 10,000 zatoshis. The receipts include the actual fee in zatoshis for each transaction.
* Download the [32 transaction IDs](https://cianmanrun.github.io/ChewMod/chewmod/txids.txt), one per line, and cross-check them against the receipts. Run `python publication/restore.py txids.txt output` with the reader and a local Zcash CLI on PATH. A trusted synced node with historical transaction and block header access is required. This read-only path checks mainnet, confirmations (default 10), block references, raw transaction IDs, memo counts, zero values, serials and both file hashes, then saves a receipt list. Use an independently operated node for trust-minimized inclusion checks. The complete restore command requires all 32 batches. For a partial release use the published-record checker above.


## Read from a public lightwalletd service

This optional read-only route uses the [Zcash lightwallet protocol](https://github.com/zcash/lightwallet-protocol/tree/main/walletrpc). It needs the reader built above, a recent Python installation and the two pinned Python packages. It does not open a wallet, query any personal addresses, or use the web copy of genesis.bin.

1. From the repository root, build the Rust reader as described above. Put the release binary on PATH or pass its location with --reader.
2. Install the optional dependencies in a virtual environment. Run `python -m pip install -r publication/requirements-light.txt`.
3. Run `python publication/restore_light.py --endpoint zec.rocks:443 --check-only` to fetch and verify the published batches without writing files.
4. Once all 32 transactions have the required depth, run `python publication/restore_light.py --endpoint zec.rocks:443 recovered-from-chain`. Choose a fresh output directory. The directory will contain genesis.bin, the recovered receipts and an artifacts folder containing the GGUF and offline gallery.

The default is ten confirmations. Set `--confirmations 1` to check a newly mined receipt, then verify again after more blocks. Replace the example endpoint with a trusted TLS lightwalletd service that indexes historical transactions. Some services rate-limit requests or omit transaction data. The provider sees public transaction queries and your IP address.

The reader checks mainnet, block heights, transaction membership in compact blocks, the recorded block and transaction fingerprints, the raw transaction IDs, and the zero-value Sapling memos. A full recovery also verifies serials, the aggregate archive hash and the rebuilt GGUF. The service is trusted for canonical chain membership and depth. The compact block is not an independent consensus proof. For independent chain validation use the full-node route above.
