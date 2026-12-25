# ChewMod / offline payload format 1

This kit contains no signed transactions, seed material, private network credentials or Zcash receipts. It cannot spend or transmit funds. Its root is a release fingerprint, not proof of inclusion or a token ID. Shielded notes are encrypted and their data is not indexed publicly by serial.

## Reproduce

Use Python 3.10 or newer. In a full clone, run:

    python zec_pack.py estimate
    python zec_pack.py pack new-pack
    python zec_pack.py check new-pack
    python zec_pack.py restore new-pack --out new-copy

The pack and output directories must be new. Allow 1 GB extra disk space. To verify outside the checkout, place registry.json and all 1,001 .memos files in one directory. Run the standalone Python script with a trusted fingerprint obtained independently:

    python zec_pack.py restore new-pack --root TRUSTED_CMR1_HEX --out new-copy

The recovery result is the GGUF file and the offline portrait viewer. This pack does not include the chat runtime, full site, or 32 extra repair files. Never open recovered executable material unless you trust its source. A fingerprint provided by the same party as a file is not independent authentication.

## Records

Zero identifies the canonical ASCII JSON bundle of the offline viewer and credits. Records 1–1000 correspond to the numbered giraffes in the same order as the model manifest. Each stores the exact compressed HAT2 file, with its original 72-byte header. Its digest covers the unpacked GGUF fragment. The eight renderer trait numbers occupy successive high and low nibbles, in the same order as the Herd viewer.

Each .memos file consists of ordered, fixed 512-byte records. All numbers are unsigned and big-endian. Bytes 0–3 are FF 43 4D 31, bytes 4–5 are the serial, 6–7 are the zero-based part, 8–9 the part count, 10–11 the actual data length, 12–15 the four trait bytes. Bytes 16–511 contain up to 496 data bytes and zero padding. The first byte uses the binary memo convention in [ZIP 302](https://zips.z.cash/zip-0302). There is no native Zcash NFT or inscription standard implied by this layout.

CMT1 is the four-byte ASCII prefix of a per-record commitment, followed by the two-byte serial, four trait bytes and 32-byte digest. The overall 36-byte CMR1 payload consists of the ASCII prefix CMR1 and SHA-256 of the concatenation of ChewMod/v1 with a single null terminator, the binary GGUF digest, then the 1,001 binary CMT1 records in order. It binds the content and traits, not a particular compression. Recheck the entire model hash after reconstruction.

## Publication boundaries

The figures printed by estimate assume a single shielded pool with at most as many spends as outputs, a single change output per batch, no additional padding or cross-pool costs and 1,000 zatoshis per logical action under [ZIP 317 revision 2](https://zips.z.cash/zip-0317). The output counts are scenarios, not network or wallet guarantees. In particular, identical recipient handling, wallet output limits, pool support, transaction policy, proofs, ordering, fee selection, recovery and independent reading must be checked before any broadcast.

Public recovery would require a separate publication-only viewing arrangement, finalized transaction locations and a reproducible reader. Never disclose a spending key or a personal wallet's viewing key. Publishing only the 36-byte commitment or individual receipts cannot recover the model. No transaction builder, signer, indexer or network reader is included.

