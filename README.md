# BAWK on ChewMod

[Open the terminal](https://cianmanrun.github.io/ChewMod/) · [Full directory](https://cianmanrun.github.io/ChewMod/directory.html) · [Original Noshi inscription](https://index.noshi.cc/content/ae759cf5cabf3471423ee00a518c826db536c80d568f8cb430b0f98ca2ecc9b2i0)

A self-contained copy of the BAWK v0.1.0 Litecoin edition. The terminal runs Qwen3 0.6B Heretic in the browser using WebAssembly. Select **Load model** to download the model fragments. Allow about 400 MB of network traffic for a cold start. Conversations stay in the browser session.

The archive contains the 35 Heretic archive pages, the Flock viewer, 1,000 individual fragment viewers, 32 recovery groups, the model runtime, and the original download attachments. See [NOTICES.txt](NOTICES.txt) and the original license and source links for attribution.

## Run locally

Use Python 3.10 or newer. No third-party packages are needed.

```sh
python -B verify.py
python -B server.py --open
```

On Windows, use `Start.cmd` or `Verify.cmd`. The server listens at http://127.0.0.1:4380/. Keep the server running while using the terminal.

## GitHub Pages

The main branch workflow checks the untouched archive against its SHA-256 manifest, validates the decompressed model, and builds a separate static site. It assigns file extensions for the Pages web server and resolves project-relative URLs, including links in the compressed archive after verification. The weights and runtime are served as their original bytes.

To preview the Pages layout from a fresh checkout:

```sh
python -B build_pages.py --out preview/ChewMod --base /ChewMod
python -m http.server 8080 --bind 127.0.0.1 --directory preview
```

Open http://127.0.0.1:8080/ChewMod/. Use an empty output folder for each build. The original offline files are preserved in `site/`. The notes about drive letters in the original README.txt only apply to the machine on which the archive was collected.
