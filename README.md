# ChewMod

[Open the terminal](https://cianmanrun.github.io/ChewMod/) · [Full directory](https://cianmanrun.github.io/ChewMod/directory.html) · [Project files](https://cianmanrun.github.io/ChewMod/#archive-files)

**Two public brains. A private conversation.**

ChewMod runs two different language models in the browser. **TinyStories** is a tiny story-completion network. Its full quantized weights, vocabulary, 1,000 portraits and offline rendering code can be recovered from the 512 KB CW3 archive. **Gemma 3** uses Google's 270M instruction-tuned model in a separate 184.5 MB [Unsloth GGUF](https://huggingface.co/unsloth/gemma-3-270m-it-GGUF). Only its SHA-256 fingerprint is in the first record. Review the [Gemma terms](https://ai.google.dev/gemma/terms) and [use policy](https://ai.google.dev/gemma/prohibited_use_policy) before loading it. Prompts stay in the tab. The hosting and download providers can see ordinary file requests.

**All 1,000 Genesis records are confirmed on Zcash mainnet.** We recovered the complete 512,000-byte archive from 32 transactions and matched its SHA-256 to the website copy. [Look up a giraffe’s Zcash transaction](https://cianmanrun.github.io/ChewMod/#archive-zcash) or [download all confirmed transaction IDs](https://cianmanrun.github.io/ChewMod/chewmod/txids.txt). The [format, independent recovery and proof tests](ZCASH.md) describe the 1,000 zero-value Sapling records and their public archive viewing key. Never send funds to archive receivers. Using either model does not require a wallet or an API key.

![ChewMod terminal](preview.png)

## Model and archive

Select TinyStories, start a story and press Enter. For questions, switch to Gemma 3. Changing models clears the current conversation. The browser checks the archive SHA-256, reconstitutes the quantized model and checks the GGUF before starting inference. The same check anchors the external Gemma file. Select a giraffe in Herd to filter by eight traits, inspect its 512 bytes, export PNG or take the character into chat.

Run `python -B -m unittest test_zec_pack test_public_site` to check shuffled recovery, corrupt and missing data, every portrait and rejection of inconsistent receipts, public links, download hashes and stale content. The publisher uses a separate pinned Rust dependency graph. The web application reads no owner material. Keep operator files outside the source tree.

## Run locally

Use Python 3.10 or newer. No third-party packages are needed.

```sh
python -B verify.py
python -B server.py --open
```

On Windows, use `Start.cmd` or `Verify.cmd`. The server listens at http://127.0.0.1:4386/. Keep the server running while using the terminal.

## Artwork and development

The original desktop logo is in `web/logo.png`. Its 3D interpretation lives in `web/giraffe.js`. The renderer, controls and terminal are adapted from the Noshi browser edition. The files in `site/` are the source archive. `chewmod.py` and `build_pages.py` apply the same presentation in the local server and Pages build. Opening the unmodified archive HTML directly bypasses that layer.

Use Node 22+ to run `node render-herd.mjs --test` and check all serials, eight traits per animal, image uniqueness and rotation. After changing geometry use `node render-herd.mjs` with FFmpeg on the path to rebuild `web/herd.webp`. The full 3D renderer remains available if the atlas fails to load.

## GitHub Pages

The main branch workflow checks the untouched archive against its SHA-256 manifest, validates the decompressed model, and builds a separate static site. It assigns file extensions for the Pages web server and resolves project-relative URLs, including links in the compressed archive after verification. The weights and runtime are served as their original bytes.

To preview the Pages layout from a fresh checkout:

```sh
python -B build_pages.py --out preview/ChewMod --base /ChewMod
python -m http.server 8080 --bind 127.0.0.1 --directory preview
```

Open http://127.0.0.1:8080/ChewMod/. Use an empty output folder for each build. The original offline files are preserved in `site/`.

### Update the contract address

The header reads only `ca.json` from the separate `runtime` branch. From a checkout with write access to the ChewMod remote, run `python publish_ca.py set MINT` with the public Solana mint or `python publish_ca.py clear` to show TBA. This checks the public key format only. Confirm the mint independently before publishing. Never supply a secret key.

The publisher uses an ordinary fast-forward Git push and checks the public result. Only pushes to main trigger Pages. Active tabs re-read the public GitHub API when an ntfy.sh update arrives, when returning to the page, and every two minutes as a fallback. Only a revision number goes to the public notification relay. The raw file on GitHub is a cacheable fallback. Older revisions cannot roll back an open tab. A network or cache delay can increase delivery time. Offline model inference does not depend on this feed.
