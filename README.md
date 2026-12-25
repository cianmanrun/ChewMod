# ChewMod

[Open the terminal](https://cianmanrun.github.io/ChewMod/) · [Full directory](https://cianmanrun.github.io/ChewMod/directory.html) · [Project files](https://cianmanrun.github.io/ChewMod/#archive-files)

**A public brain. A private conversation.**

ChewMod is a Zcash-inspired local AI terminal with a herd of 1,000 interactive 3D giraffes. Each serial maps to one checked model fragment. The gallery offers filters for background, coat, headwear, eyewear, pattern, neckwear, mouth accessories and earrings. Select a portrait to rotate it, check the original bytes, export artwork or take that character into chat.

The preserved source is the BAWK v0.1.0 Litecoin edition from Noshi. This release serves a copy of that data. It has no Zcash inscription or on-chain chat storage. No wallet is required. The inspiration for this edition is selective disclosure: the model is public and inference is local.

![ChewMod terminal](preview.png)

## Model and archive

The terminal runs Qwen3 0.6B Heretic in the browser using WebAssembly. Select **Load model** to download the model fragments. Allow about 400 MB of network traffic for a cold start. Conversations stay in the browser session.

The [ChewMod archive](https://cianmanrun.github.io/ChewMod/#archive-index) documents the terminal, model, Herd, privacy boundaries, local setup and downloads. The downloads are generated from the checkout by project_files.py. Their digests are embedded with the page. Browser verification catches corrupt downloads but cannot authenticate the host. The upstream archive is preserved as source material in site/ for provenance. See [NOTICES.txt](NOTICES.txt) and the original license and source links for attribution.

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
