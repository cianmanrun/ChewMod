(() => {
  const zt = {
    parts: [
      "2ea130a666156e3c289d5f770e4d16cb9cd5f842e9e4325a78dfd8d25d4b8b45i0",
    ],
    size: 1871,
    sha256: "bbf45b3511d568b38d4b8e68cb93a5395a3b55a8debe0e4d4d84a7a463032e36",
  };
  async function Ut(e) {
    if (!/^[a-f0-9]{64}i(0|[1-9]\d*)$/.test(e))
      throw Error("Invalid inscription ID.");
    for (let n = 0; n < 3; n++)
      try {
        const a = await fetch("/content/" + e, {
          credentials: "omit",
          redirect: "error",
          signal: AbortSignal.timeout(3e4),
        });
        if (!a.ok) throw Error("HTTP " + a.status);
        const o = await a.arrayBuffer();
        if (!o.byteLength || o.byteLength > 395e3)
          throw Error("Invalid length");
        return o;
      } catch (a) {
        if (n === 2) throw Error("Cannot read " + e + " (" + a.message + ").");
        await new Promise((o) => setTimeout(o, 400 * (n + 1)));
      }
  }
  async function Ie({ parts: e, zip: n, size: a, sha256: o }, s = !0) {
    const i = [];
    for (let c = 0; c < e.length; c += 4)
      i.push(...(await Promise.all(e.slice(c, c + 4).map(Ut))));
    let l = new Blob(i);
    if (n) {
      const c = l.stream().pipeThrough(new DecompressionStream("gzip")),
        h = [];
      let q = 0;
      const L = c.getReader();
      try {
        for (;;) {
          const { done: O, value: I } = await L.read();
          if (O) break;
          if ((q += I.length) > a)
            throw (await L.cancel().catch(() => {}), Error("Oversized group."));
          h.push(I);
        }
      } finally {
        L.releaseLock();
      }
      l = new Blob(h);
    }
    if (l.size !== a) throw Error("Incomplete file.");
    if (s) {
      const c = await crypto.subtle.digest("SHA-256", await l.arrayBuffer());
      if (
        Array.from(new Uint8Array(c), (h) =>
          h.toString(16).padStart(2, "0"),
        ).join("") !== o
      )
        throw Error("SHA-256 mismatch.");
    }
    return l;
  }
  async function Ne(e) {
    return JSON.parse(await (await Ie(e)).text());
  }
  function _t() {
    for (const e of document.querySelectorAll("button[data-key]"))
      (e.hidden = !1),
        (e.onclick = async () => {
          const n = e.closest("section").querySelector(".status");
          (e.disabled = !0), (n.textContent = "Verifying\u2026");
          try {
            const a = (await Ne(zt)).files[e.dataset.key],
              o = await Ie(a),
              s = document.createElement("a");
            (s.href = URL.createObjectURL(o)),
              (s.download = a.filename),
              (s.textContent = "Save " + a.filename),
              (n.textContent = "SHA-256 verified. "),
              n.append(s),
              s.click(),
              setTimeout(() => {
                URL.revokeObjectURL(s.href), s.remove();
              }, 18e4);
          } catch (a) {
            n.textContent = a.message;
          } finally {
            e.disabled = !1;
          }
        });
  }
  const bt = {
      parts: [
        "0339fac890b3390156039a5c24b619f52c2b7945b1b150658b62bfc905c7186ei0",
      ],
      size: 73667,
      sha256:
        "74f35d249fd5881f8dafb0e6c87dd0d13a2ea3133552347b9a3d1bd72709a0d4",
    },
    jt = "565540ab03121f831848633ba5ee49603bf5e0625c6feec0b9f65d2e8157c4ebi0",
    Dt = `<!doctype html>
<html data-embedded="yes" data-parent="565540ab03121f831848633ba5ee49603bf5e0625c6feec0b9f65d2e8157c4ebi0" data-map="0339fac890b3390156039a5c24b619f52c2b7945b1b150658b62bfc905c7186ei0" data-digest="74f35d249fd5881f8dafb0e6c87dd0d13a2ea3133552347b9a3d1bd72709a0d4" lang="en" data-type="software">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="page-type" content="software">
<meta name="site-kind" content="software">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: blob:; font-src 'self' data:; script-src 'self' 'wasm-unsafe-eval' blob:; connect-src 'self' blob:; worker-src blob:; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>ChewMod · Herd</title>
<meta name="description" content="Explore 1,000 ChewMod giraffes, inspect their model fragments and chat with the herd.">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="ChewMod · Herd">
<link rel="icon" href="data:,">

<link rel="stylesheet" href="/content/bba5b7d02e090c06b689d36447ac6c5013d4e17750001ab529b5e90a9cdbbd18i0">
<style>.herd-logo.wordmark{display:block;width:auto;height:auto;font:800 24px/1 Arial,sans-serif;letter-spacing:-1.5px;color:inherit}.heading .herd-logo.wordmark{font-size:clamp(24px,7cqw,41px)}.trait{min-height:0!important;padding-block:clamp(6px,1.3vh,13px)!important}.trait b{line-height:1.2}.heading h1{flex-wrap:wrap}.trait .swatch{flex-shrink:0} @media(max-width:650px){.herd-logo{font-size:17px}}</style></head>
<body>
<main id="wall">
 <header>
  <div class="identity"><h1 aria-label="ChewMod"><span class="herd-logo wordmark">ChewMod</span></h1><span id="total" aria-live="polite">1,000 giraffes</span></div>
  <nav aria-label="Collection">
   <button data-home title="Home" aria-label="Home"><svg viewBox="0 0 24 24"><path d="m2 11 10-9 10 9M5 9v12h5v-7h4v7h5V9"/></svg><span>Home</span></button>
   <button data-random title="Random giraffe" aria-label="Random giraffe"><svg viewBox="0 0 24 24"><path d="M2 6h3q3 0 5 3m4 6q2 3 5 3h3m-3-3 3 3-3 3M2 18h3C11 18 13 6 19 6h3m-3-3 3 3-3 3"/></svg><span>Random</span></button>
   <button id="filter" aria-label="Find and filter giraffes" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M3 6h18M6 12h12M9 18h6"/></svg><span>Filter</span></button>
   <button id="zoom" aria-label="Larger giraffes" title="Larger giraffes"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path id="plus" d="M10 7v6"/></svg></button>
   <button id="expand" aria-label="Full screen" title="Full screen" hidden><svg viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg></button>
   <button id="guide" aria-label="About ChewMod" title="About ChewMod" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/></svg></button>
  </nav>
 </header>
 <div id="filterline" hidden><span></span><button id="clear">Show all \xD7</button></div>
 <section id="field" aria-label="Collection"><div id="mosaic"></div></section>
 <aside id="loupe" hidden aria-hidden="true"><canvas width="400" height="400"></canvas><div><b></b><span></span></div></aside>
</main>
<main id="detail" hidden>
 <header>
   <button id="back"><svg viewBox="0 0 24 24"><path d="m11 4-8 8 8 8M3 12h18"/></svg><span>All giraffes</span></button>
   <nav aria-label="Giraffe"><button data-home title="Home" aria-label="Home"><svg viewBox="0 0 24 24"><path d="m2 11 10-9 10 9M5 9v12h5v-7h4v7h5V9"/></svg><span>Home</span></button>
   <button data-random title="Random giraffe" aria-label="Random giraffe"><svg viewBox="0 0 24 24"><path d="M2 6h3q3 0 5 3m4 6q2 3 5 3h3m-3-3 3 3-3 3M2 18h3C11 18 13 6 19 6h3m-3-3 3 3-3 3"/></svg><span>Random</span></button>
   <button data-home class="noshi" aria-label="ChewMod home"><img src="/chewmod/logo.png" style="width:30px;height:30px;border-radius:7px" alt="ChewMod"></button></nav>
 </header>
 <div class="feature">
   <div id="studio">
    <canvas id="portrait" width="1024" height="1024" tabindex="0" role="img" aria-label="ChewMod portrait"></canvas>
    <div id="matrix" class="matrix" hidden></div>
   </div>
   <section id="info">
    <div class="caption"><span id="category"></span><button id="tier"></button></div>
    <div class="heading">
     <h1><span id="serial"></span></h1>
     <div class="pagers">
      <button id="prev" aria-label="Previous giraffe"><svg viewBox="0 0 24 24"><path d="m11 4-8 8 8 8M3 12h18"/></svg></button>
      <button id="next" aria-label="Next giraffe"><svg viewBox="0 0 24 24"><path d="m13 4 8 8-8 8M21 12H3"/></svg></button>
     </div>
    </div>
    <div id="traits"></div>
    <div class="actions">
     <button id="inspect" class="outline">View data</button>
     <button id="talk" class="action">Chat with ChewMod</button>
    </div>
   </section>
 </div>
</main>
<script id="renderer" src="/content/d0fd2953e8d15176d31cc7d756d06be8fc14f8b42925801efabc6ee17abb1851i0"><\/script>
<script defer src="/content/ddef4047179964ec113e99611fdb43d3b0b7525d1f6e6a59cb88ff083bbe1a31i0"><\/script>
</body></html>
`;
  let ce, ht;
  const Me = new Set();
  async function Kt(e) {
    if (!ce) {
      const a = await Ne(bt);
      if (
        a.sha256 !== p.sha256 ||
        a.ids.length !== 1e3 ||
        a.repairs.length !== 32 ||
        new Set([...a.ids, ...a.repairs]).size !== 1032
      )
        throw Error("Wrong model index.");
      (ht = await Bawk.getJSON(a.pin, a.digest)), (ce = a);
    }
    const n = await Bawk.readGroup(e, ht, ce.ids, ce.repairs);
    for (const a of n.repaired) Me.add(a);
    return new Blob(n.chunks);
  }
  async function Ot() {
    window.TerminalCore ||
      ((ce ??= await Ne(bt)),
      (window.TerminalCore = [await Ie(ce.runtime[0])]));
  }
  const ge = new URLSearchParams(location.search),
    pt = Bawk.collection().items;
  let wt, Re, Fe;
  const gt = document.createElement("span");
  document.getElementById("inscription").append(gt);
  function yt(e) {
    (wt = e),
      (Re = pt[e - 1]),
      (Fe = Bawk.title(e)),
      (gt.textContent = " \xB7 #" + Bawk.serial(e)),
      (document.title = e === 1 ? "ChewMod" : Fe + " · Local AI");
  }
  const vt = (e) => Number.isInteger(e) && e > 0 && e <= pt.length,
    ut = Number(ge.get("n"));
  yt(vt(ut) ? ut : 1);
  const ue = document.createElement("dialog"),
    le = document.createElement("iframe");
  ue.id = "flockPanel";
  le.title = "Herd";
  ue.append(le);
  document.body.append(ue);
  document.getElementById("flockBack").onclick = () => {
    if (
      ge.get("from") === "flock" &&
      history.length > 1 &&
      !location.hash &&
      document.getElementById("status").textContent === "Standby"
    ) {
      history.back();
      return;
    }
    ue.showModal(), le.srcdoc || (le.srcdoc = Dt);
  };
  addEventListener("message", (e) => {
    if (!ue.open || e.source !== le.contentWindow) return;
    if (e.data?.bawk === "parent") {
      (le.src = Bawk.endpoint(jt) + "?picker"), le.removeAttribute("srcdoc");
      return;
    }
    if (e.data?.bawk !== "terminal") return;
    const n = e.data.id;
    if (
      !(n !== 0 && !vt(n)) &&
      (ue.close(), document.getElementById("chatTab").click(), n)
    ) {
      yt(n), BawkVoice.dress(Re), ge.set("n", n), ge.delete("from");
      try {
        history.replaceState(null, "", "?" + ge + "#terminal");
      } catch {}
    }
  });
  window.TerminalModel = {
    repo: "p-e-w/Qwen3-0.6B-heretic",
    revision: "c3d06ae7c45a3af564174fbde6aa64d039235419",
    base: "p-e-w/Qwen3-0.6B-heretic",
    file: "p-e-w-Qwen3-0.6B-heretic.Q4_K_M.gguf",
    size: 396704640,
    sha256: "d0fa030c5a40e70304429e14e5bf8f7a5980f26663afd87bae451fa5afa0a5c4",
    conversion: "local llama.cpp b13171 BF16 -> Q4_K_M",
    blockSize: 12694560,
    blocks: [
      "2826b42ae62d69057e6072becbe8345537ce070479a378518be930160ed9e44c",
      "e1e38d5b07e4a2b92a8b58373484ae11a33f82b40b68c58d1ae2c3691bae2ecd",
      "d44329ccfcb237c68be33c1bb9c056accbca6a531db242a7de9566976db77487",
      "e223b0c4723d1e429ffcdf84035d23379f7429e8d6aecdcc1682e795e9cc214d",
      "fce7e748d02ccf378575da93923d1261c24252107be3651bea301f11ea260e1a",
      "6760b70714eb6c5a701da4a79a9a2485fcbe9897453d7400c972d3451732652b",
      "8c47a4ad30658163744466d9e0c77e144c02184d6eac30c00a6fd8db099bc521",
      "346f20df3a3400f621a546662c1fb6a552bbbdfe059fa196553dedc4775666ef",
      "747ee4201eddde2d88f6cbea8dd9401399df5aa9f7e94b56e2ccf73ceff91fe9",
      "ef30be81a0f866951edb338765a6dafa107930fb2765750a8ee27303ef8823fa",
      "19e7bb71c36b01e3f38c402f3564d2f88a20148cda33ebce078f023fca821776",
      "865478a99858816ff78c819ab83a5f1999661ca5475890386d6ed36934a61bb5",
      "78cd0fcbd48b34965342ebe0ca8da21e8f427005b5892a38b2b985f93706e2b5",
      "2d56ed0e31e6ac8a05c7ac2de450475d19273230310e4b46d8acfc69ccc2342f",
      "5bebea0ea6f8b2a5938d2281c90621abb70ee09e9347fad1ace525a6190dae3a",
      "35064daa171d05aa35406931d60f08fa094a9a6b5fbc38bb70ce4efee62db945",
      "0d6024fedb92d2215bab29c081b7172d9da4c797c85ff5e9c6472e3ec9798154",
      "d2f3ef2e39a181e207e59d5fd4348f44e1ba70e918f386dc47ad9ec106ceca06",
      "cd97f688519eb342b9101ddbbc8f3d8ab78c073f2eb7beebb4fc60d6a12869c9",
      "e3d87fa8a88a7e2fb7f7362814e019998e3ce988ddaab52fa38b60f198e99f76",
      "127aeca5355b2781d92d41b67e3c9bb7c854ce95a2693567ebc3fb455a02a84b",
      "d32f21f5f15c4615eee4a9d29ce576122e3eace87bbd726a12ff05426038473a",
      "f369d4e5dd91fd5d1fb0ebe9feeeb5b8938fb4cf9de5d1b0a40d93de7915b1aa",
      "377e39e9f975dd8f069365ac6c1f9edd73c447890c7988301c8ff0b6621e736e",
      "d79cd984624e9a864b37e3ae67af52202d6d5e241dcdb7f9e16865e2b444990d",
      "2810e3ce7a9f8af5415755081a26625a9d3b55a91cc773c3ace03c71a1d965a1",
      "9d2b23f259ce31bda8d77e8ded4fd0ab4f662a0b1434628f0e8bfc3f8c5657fe",
      "7a9a878b95852bdb6fdd49c94dfebaa132b5c244d67510390646a694303251ed",
      "5f90b5b23fb12822c969665327bfea524c38f4766dd49de3965b52ec179472a3",
      "c8e93bae7bcb21a99d55fde65e5ee08b74904dee35c59f435a9aeb29946aebf0",
      "26cb4514417f974bbd86278af544c2a789d9c35cbe98016ad624867c8ade65c9",
      "ee55c14e0322e6841fc16e4cd8296669a582db462bf56f48b2bda636a3042a9a",
    ],
    litecoin: {
      root: "0339fac890b3390156039a5c24b619f52c2b7945b1b150658b62bfc905c7186ei0",
      sha256:
        "d0fa030c5a40e70304429e14e5bf8f7a5980f26663afd87bae451fa5afa0a5c4",
    },
  };
  window.TerminalArchive = [
    {
      title: "Who was p-e-w?",
      keywords:
        "pew p-e-w philipp emanuel weidmann developer author biography mathematics engineer",
      text: "Philipp Emanuel Weidmann was a software engineer with a degree in mathematics. He published Heretic under the name p-e-w. His interests included metaphysics, aesthetics and poetry.",
      path: "history.html",
      source: "The Heretic Archive \xB7 Biography",
    },
    {
      title: "What is Heretic?",
      keywords:
        "heretic software tool project creator purpose refusal suppression retraining",
      text: "Weidmann built Heretic to change how a language model responds without retraining it. The first release tested ways to reduce refusals while measuring how much other answers changed.",
      path: "history.html#heretic",
      source: "History \xB7 November 2025",
    },
    {
      title: "How was this model made?",
      keywords:
        "trial 81 qwen qwen3 qwen3-0.6b 0.6b heretic 1.4.0 model origin modified release",
      text: "Weidmann modified Qwen3-0.6B with Heretic 1.4.0. He published the complete model and a separate file containing just the changes. Both releases trace back to trial 81.",
      path: "history.html#trial",
      source: "Trial 81 \xB7 14 June 2026",
    },
    {
      title: "What is abliteration?",
      keywords:
        "abliteration abliterated ablation directional decensored uncensored refusals",
      text: "Abliteration is a nickname for directional ablation. In Heretic, it means reducing the influence of a pattern associated with refusals in a model\u2019s responses.",
      path: "files.html#source",
      source: "Heretic source \xB7 README",
    },
    {
      title: "What did Weidmann write about AI?",
      keywords:
        "farewell quote quotes quotation letter freedom thought lens ai words 601",
      text: "\u201CAI will be the lens through which you see the world, not just a tool for getting things done.\u201D \u2014 Philipp Emanuel Weidmann",
      path: "farewell.html",
      source: "Farewell \xB7 28 November 2026",
    },
    {
      title: "What was Final Term?",
      keywords:
        "final term terminal emulator command shell history 2013 menus completion",
      text: "Weidmann\u2019s terminal emulator recognized filenames and process IDs in command output. You could open a menu of actions for each item, collapse output or recall a command as you typed.",
      path: "blog/final-term-a-modern-terminal-emulator.html",
      source: "Final Term \xB7 16 April 2013",
    },
    {
      title: "What is in the trial 81 download?",
      keywords:
        "lora adapter download trial 81 zip reproduce reproduction weights changes size journal",
      text: "The ZIP includes Weidmann\u2019s LoRA adapter, its configuration, his study journal and reproduction records. The adapter contains changes to the model. It needs the original Qwen3-0.6B weights to work.",
      path: "files.html#trial",
      source: "Preserved files \xB7 Trial 81",
    },
    {
      title: "How can I verify the archive?",
      keywords:
        "checksum checksums sha256 sha-256 hash hashes verify integrity download source files recovery",
      text: "Open Preserved files and choose Verify and download. The browser checks the file against its recorded SHA-256 hash before saving. The page also includes instructions for offline recovery.",
      path: "files.html",
      source: "Preserved files \xB7 Verification",
    },
    {
      title: "What changed in Heretic 2.0?",
      keywords: "heretic 2.0 plugins update sycophancy agreement version",
      text: "Heretic 2.0 added a plugin system. The project expanded to address other habits in model responses, including excessive agreement with the user.",
      path: "history.html#two",
      source: "Heretic 2.0 \xB7 1 November 2026",
    },
    {
      title: "Where can I read his blog?",
      keywords:
        "blog site website essays writing world wide mann worldwidemann krill sequencer calendar",
      text: "Weidmann called his blog World Wide Mann. The archive preserves fourteen posts from 2012 to 2015, including his designs for a calendar, a number sequence solver and a terminal news reader.",
      path: "writing.html",
      source: "World Wide Mann \xB7 Writing index",
    },
  ];
  (() => {
    "use strict";
    let n, a, o, s;
    function i(d) {
      return a || s
        ? Promise.reject(Error("The model is busy."))
        : ((a = Promise.resolve()
            .then(d)
            .finally(() => {
              a = null;
            })),
          a);
    }
    function l(d, g) {
      return URL.createObjectURL(d.slice(0, d.size, g));
    }
    function c(d) {
      return i(async () => {
        if (n) throw Error("Unload the current model first.");
        const [g] = window.TerminalCore,
          T = await l(g, "application/javascript");
        let w, B;
        try {
          const { Wllama: F, needsCompat: f } = await import(T),
            U = f(),
            P = await Ie(ce.runtime[U ? 2 : 1]);
          (w = await l(P, "application/wasm")),
            (B = new F(
              { default: w },
              {
                logger: {
                  debug() {},
                  log() {},
                  warn() {},
                  error: console.error,
                },
              },
            )),
            U && B.setCompat({ wasm: w }),
            await B.loadModel([d], {
              n_ctx: 1024,
              n_threads: 1,
              n_parallel: 1,
              n_gpu_layers: 0,
              rpc_workers: 0,
            }),
            (n = B);
        } catch (F) {
          throw (await B?.exit().catch(() => {}), F);
        } finally {
          URL.revokeObjectURL(T), w && URL.revokeObjectURL(w);
        }
      });
    }
    function h({ role: d, content: g }) {
      if (!["system", "user", "assistant"].includes(d) || typeof g != "string")
        throw Error("Invalid message.");
      const T = g.replace(/<(?=\||\/?think>)/gi, "\uFF1C");
      return (
        "<|im_start|>" +
        d +
        `
` +
        T +
        `<|im_end|>
`
      );
    }
    async function q(d, g, T) {
      if (!Array.isArray(d) || d.at(-1)?.role !== "user")
        throw Error("A user message is required.");
      const w = d[0].role === "system" ? 1 : 0,
        B = w ? h(d[0]) : "";
      let f =
          h(d.at(-1)) +
          `<|im_start|>assistant
<think>

</think>

`,
        U = 0;
      for (
        let m = d.length - 2;
        m > w &&
        U < 8 &&
        !(d[m].role !== "assistant" || d[m - 1].role !== "user");
        m -= 2
      ) {
        const y = h(d[m - 1]) + h(d[m]);
        if (y.length + f.length > 16384) break;
        (f = y + f), U++;
      }
      let P = d.length - 1 - 2 * U;
      for (;;) {
        T.throwIfAborted();
        const m = B + f,
          y = await n.tokenize(m, { addSpecial: !0, parseSpecial: !0 });
        if (y.length + g <= 1024)
          return { prompt: m, promptTokens: y.length, dropped: P - w };
        if (P === d.length - 1)
          throw Error(
            "This prompt exceeds the 1,024-token context. Shorten it or reduce the reply limit.",
          );
        (f = f.slice(h(d[P]).length + h(d[P + 1]).length)), (P += 2);
      }
    }
    function L(d) {
      if (!n) return Promise.reject(Error("Load the local model first."));
      if (a || s) return Promise.reject(Error("The model is busy."));
      o = new AbortController();
      const { signal: g } = o;
      return i(async () => {
        const {
          messages: T,
          temperature: w = 0.7,
          topP: B = 0.8,
          maxTokens: F = 128,
          seed: f = 42,
          onToken: U,
          onUsage: P,
        } = d;
        let m = "",
          y,
          ee = 0,
          me;
        try {
          const ie = Math.max(1, Math.min(768, Math.trunc(Number(F)) || 128)),
            be = await q(T, ie, g);
          (ee = be.promptTokens),
            P?.({ promptTokens: ee, dropped: be.dropped }),
            g.throwIfAborted(),
            await n.createCompletion({
              prompt: be.prompt,
              max_tokens: ie,
              temperature: Math.max(0, Math.min(2, Number(w))),
              top_p: Math.max(0.01, Math.min(1, Number(B))),
              top_k: 20,
              min_p: 0,
              seed: Number(f) >>> 0,
              stop: ["<|im_end|>", "<|im_start|>", "<think>", "</think>"],
              stream: !0,
              stream_options: { include_usage: !0 },
              abortSignal: g,
              onData(z) {
                if (g.aborted) return;
                z.usage?.completion_tokens != null &&
                  (y = z.usage.completion_tokens),
                  z.usage?.prompt_tokens && (ee = z.usage.prompt_tokens);
                const M = z.choices?.[0];
                M?.finish_reason && (me = M.finish_reason);
                const N = M?.text ?? M?.delta?.content;
                N && ((m += N), U?.(N));
              },
            });
        } catch (ie) {
          if (!g.aborted) throw ie;
        } finally {
          o = null;
        }
        return (
          y == null &&
            (y = m ? (await n.tokenize(m, { parseSpecial: !1 })).length : 0),
          {
            text: m,
            tokens: y,
            promptTokens: ee,
            reason: g.aborted ? "cancelled" : me || "stop",
          }
        );
      });
    }
    function O() {
      o?.abort();
    }
    function I() {
      return (
        s ||
          (O(),
          (s = Promise.resolve(a)
            .catch(() => {})
            .then(async () => {
              const d = n;
              (n = null), await d?.exit();
            })
            .finally(() => {
              s = null;
            }))),
        s
      );
    }
    window.TerminalEngine = { load: c, generate: L, stop: O, unload: I };
  })();
  (() => {
    const e = document.querySelector("#bird"),
      n = e.firstChild,
      a = n.getContext("2d"),
      { sin: o, cos: s, max: i, min: l, PI: c } = Math;
    let h = Bawk.bird(Re, !0);
    function q(r, S, v, H, k) {
      const b = n.width;
      a.putImageData(new ImageData(h(b, r, k, S, v, H), b, b), 0, 0);
    }
    const L = matchMedia("(prefers-reduced-motion: reduce)"),
      O = document.getElementById("status");
    let I = -0.29,
      d = -1e3,
      g,
      T = 0,
      w = I,
      B = 0,
      F = 0;
    function f() {
      if ((clearTimeout(g), e.offsetWidth === 0 || document.hidden)) return;
      const r = performance.now(),
        S = (r - d) / 1e3,
        v = /Verifying|Loading/.test(O.textContent),
        H = L.matches ? 0 : i(0, 1 - S / 0.55),
        k = L.matches ? 0 : i(0, 1 - Math.abs((r % 5100) - 3600) / 105),
        b = l(820, Math.ceil(e.offsetWidth * 2.4));
      n.width !== b && (n.width = n.height = b);
      const W = l(80, r - F);
      (F = r),
        (B = L.matches ? 0 : v ? l(1, B + W / 1350) : i(0, B - W / 620)),
        (T = L.matches
          ? 0
          : v
            ? ((T + (W * c) / 1650 + 3 * c) % (2 * c)) - c
            : T * 0.82),
        !v && Math.abs(T) < 0.005 && (T = 0);
      const x = rt();
      for (; G.length && G[0].t + G[0].len <= x; ) G.shift();
      const j = G[0],
        Z =
          !L.matches && j && j.t <= x
            ? j.a * o(c * Math.sqrt((x - j.t) / j.len))
            : 0;
      q(I + T + H * H * (w - I), 0.115 + o(H * c) * 0.105 + Z * 0.04, k, Z, B),
        L.matches ||
          (g = setTimeout(
            f,
            G.length
              ? 28
              : v || B || T || H || k
                ? 34
                : i(32, 3500 - (r % 5100) + (r % 5100 > 3705 ? 5100 : 0)),
          ));
    }
    function U(r, S, v, H) {
      const k = z === "chip",
        b = N.createOscillator(),
        W = N.createGain(),
        x = N.createBiquadFilter();
      (b.type = k ? "triangle" : "sawtooth"),
        (x.type = "bandpass"),
        (x.Q.value = k ? 1.2 : 3.1),
        x.frequency.setValueAtTime(k ? 1300 : 850, r),
        x.frequency.exponentialRampToValueAtTime(k ? 920 : 1600, r + 0.022),
        x.frequency.exponentialRampToValueAtTime(k ? 740 : 580, r + S),
        b.frequency.setValueAtTime(v * 0.78, r),
        b.frequency.exponentialRampToValueAtTime(v * 1.23, r + 0.017),
        b.frequency.exponentialRampToValueAtTime(v * 0.69, r + S),
        W.gain.setValueAtTime(0, r),
        W.gain.linearRampToValueAtTime((k ? 0.23 : 0.48) * H, r + 0.009),
        W.gain.exponentialRampToValueAtTime(0.001, r + S),
        b.connect(x).connect(W).connect(_),
        b.start(r),
        b.stop(r + S);
    }
    function P(r, S, v, H, k, b, W, x) {
      const Z = N.createBuffer(1, Math.ceil(S * 24e3), 24e3),
        ne = Z.getChannelData(0),
        Y = (se, Q, ae) => 1 / (1 + ((se - Q) / ae) ** 2);
      let J = 0;
      const Le = Array.from({ length: 12 }, (se, Q) => {
        const ae = (Q + 1) * v;
        return (
          0.54 * Y(ae, b[0], 155) +
          0.25 * Y(ae, b[1], 215) +
          0.07 * Y(ae, 3100, 290)
        );
      });
      let De = W + 1;
      for (let se = 0; se < S * 24e3; se++) {
        const Q = se / (S * 24e3);
        J +=
          ((2 * c * v) / 24e3) *
          (0.89 + 0.18 * o(c * Q) + Q * (k - 0.9) + 0.013 * o(17 * Q + W));
        const ae = o(c * Q) ** 0.8;
        let Se = (0.41 - 0.23 * ae) * o(J);
        for (let Te = 0; Te < Le.length; Te++)
          Se += ae * Le[Te] * o((Te + 1) * J);
        De = (De * 16807) % 2147483647;
        const Pt = De / 1073741824 - 1;
        (Se += Pt * (0.014 + x * Math.exp(-Q * 12))),
          x && (Se *= l(1, Q * 6) + 0.025),
          (ne[se] += H * 0.38 * l(1, Q * 12, (1 - Q) * 6) * Se);
      }
      const Ke = N.createBufferSource();
      (Ke.buffer = Z), Ke.connect(_), Ke.start(r);
    }
    const m = document.getElementById("mute"),
      y = document.getElementById("stageMute"),
      ee = [...document.querySelectorAll("#voices button")],
      me = ee.map((r) => r.cloneNode(!0));
    y.before(...me);
    const ie = ee.concat(me),
      be = {
        a: [865, 1460],
        e: [570, 2050],
        i: [420, 2320],
        o: [620, 1050],
        u: [420, 950],
        y: [500, 1880],
      };
    let z = "chew",
      M = !1,
      N,
      _,
      te = 0,
      re = 0,
      je = "",
      pe = 0;
    const G = [],
      de = [];
    let we;
    const rt = () => performance.now() / 1e3;
    function Ce() {
      _?.disconnect(),
        (_ = null),
        clearTimeout(we),
        (we = 0),
        (G.length = de.length = te = re = 0),
        (pe = 0),
        (je = ""),
        document.hidden || f();
    }
    function Ae() {
      if (!(M || document.hidden))
        try {
          (N ??= new AudioContext()),
            N.state !== "running" && N.resume().catch(Ce),
            _ || ((_ = N.createGain()), _.connect(N.destination));
        } catch {
          _ = null;
        }
    }
    function st(r) {
      if (
        pe >= 2.2 ||
        document.hidden ||
        document.getElementById("terminal").hidden
      )
        return;
      const S = (je + r).split(/\s+/);
      je = S.pop();
      for (const v of S) {
        if (!/[\p{L}\p{N}]/u.test(v)) continue;
        const H = v.toLowerCase().normalize("NFD").replace(/\p{M}/gu, ""),
          k = H.match(/[^aeiouy]*[aeiouy]+/g) || [H],
          b = /[.!?…]["')]*$/.test(H);
        if (pe >= 2.2) break;
        for (const [W, x] of k.entries()) {
          if (pe >= 2.6) break;
          const j = W === k.length - 1,
            Z = j ? (b ? 0.125 : /[,;:]$/.test(H) ? 0.075 : 0.024) : 0,
            ne = x.codePointAt(0),
            Y = 0.095 + 0.009 * (ne % 5) + (j && b ? 0.072 : 0),
            J = Y + Z + (z === "mumble" ? -0.01 : 0.01);
          de.push({
            part: x,
            i: W,
            c: ne,
            len: Y,
            duration: J,
            end: j && b,
            ask: H.includes("?"),
          }),
            (pe += J);
        }
      }
      !we && de.length && ct();
    }
    function ct() {
      we = 0;
      const r = rt(),
        S = !G.length;
      for (te = i(te, r + 0.015); de.length && te < r + 0.16; ) {
        const {
            part: v,
            i: H,
            c: k,
            len: b,
            duration: W,
            end: x,
            ask: j,
          } = de.shift(),
          Z = v.match(/[aeiouy]/)?.[0] || "u",
          ne = (H ? 0.73 : 0.93) + 0.06 * s(re);
        if ((L.matches || G.push({ t: te, len: b, a: ne }), _ && !M))
          try {
            const Y = N.currentTime + te - r,
              J = 254 + 31 * o(re * 2.6) + 19 * s(k) - l(re, 8) * 3;
            if (z === "mumble") {
              const Le = /^[sfzh]/.test(v)
                ? 0.53
                : /^[ptkbdg]/.test(v)
                  ? 0.26
                  : 0;
              P(
                Y,
                b,
                J,
                ne,
                x ? (j ? 1.45 : 0.76) : 1 + 0.12 * o(k + re),
                be[Z],
                k,
                Le,
              );
            } else
              U(
                Y,
                b,
                J * (z === "chip" ? 2.3 : 1.24) * (x ? (j ? 1.38 : 0.76) : 1),
                ne,
              );
          } catch {
            _.disconnect(), (_ = null);
          }
        (te += W), (re = x ? 0 : re + 1);
      }
      S && G.length && f(),
        de.length && (we = setTimeout(ct, i(10, (te - r - 0.09) * 1e3)));
    }
    function lt() {
      for (const r of ie)
        r.setAttribute("aria-pressed", r.textContent.toLowerCase() === z);
      m.setAttribute("aria-pressed", M),
        y.setAttribute("aria-pressed", M),
        (y.title = M ? "Unmute" : "Mute"),
        y.querySelector("use").setAttribute("href", M ? "#silent" : "#speaker");
    }
    function dt() {
      lt();
      try {
        localStorage.setItem(
          "chewmod.voice",
          JSON.stringify({ voice: z, muted: M }),
        );
      } catch {}
    }
    try {
      const r = JSON.parse(localStorage.getItem("chewmod.voice"));
      ee.some((S) => S.textContent.toLowerCase() === r?.voice) &&
        ((z = r.voice), (M = r.muted === !0));
    } catch {}
    lt();
    for (const r of ie)
      r.onclick = () => {
        O.textContent !== "Generating" && Ce(),
          (z = r.textContent.toLowerCase()),
          dt(),
          Ae(),
          !M && O.textContent !== "Generating" && st("Hello there? ");
      };
    (y.onclick = m.onclick =
      () => {
        _?.disconnect(), (_ = null), (M = !M), dt(), M || Ae();
      }),
      (window.BawkVoice = {
        dress(r) {
          (h = Bawk.bird(r, !0)), f();
        },
        prepare: Ae,
        say: st,
        stop: Ce,
      }),
      e.addEventListener("click", () => {
        (w = I), (I = I < 0 ? 0.32 : -0.27), (d = performance.now()), f();
      }),
      new ResizeObserver(f).observe(e),
      new MutationObserver(f).observe(O, { childList: !0 }),
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) return Ce();
        O.textContent === "Generating" && Ae(), f();
      }),
      (L.onchange = f),
      f();
  })();
  const Ft = {
    parts: [
      "b613965cb0df5ff3a4f43328f90e60db74678d6a050fd35e70d3e58202c88231i0",
    ],
    size: 272293,
    sha256: "f2494185ec67847ae0fc24f80f10327107f76e0dc228e2bcc995a3dc70370ace",
    zip: !0,
  };
  let Oe;
  function kt() {
    if (Oe) return;
    const e = document.getElementById("reader"),
      n = e.querySelector("[role=status]");
    Oe = Ne(Ft)
      .then((a) => {
        for (const o of e.querySelectorAll("article")) {
          const s = o.id.slice(8) + ".html",
            i = new DOMParser()
              .parseFromString(a[s], "text/html")
              .querySelector("main");
          if (!i) throw Error("Missing " + s);
          i.querySelector(".directory")?.remove();
          for (const l of i.querySelectorAll("[id]")) l.id = o.id + "-" + l.id;
          for (const l of i.querySelectorAll("a[href]")) {
            const c = l.getAttribute("href");
            if (c.startsWith("#") && !c.startsWith("#blog/")) {
              const [, h, q] = c.split("#");
              l.href = "#archive-" + h.slice(0, -5) + (q ? "-" + q : "");
              continue;
            }
            c.startsWith("#blog/") &&
              (l.href = document.getElementById("fullArchive").pathname + c),
              (l.target = "_blank"),
              (l.rel = "noopener");
          }
          o.replaceChildren(...i.childNodes);
        }
        _t(),
          (n.hidden = !0),
          location.hash.startsWith("#archive-") &&
            document
              .getElementById(location.hash.slice(1))
              ?.closest("section[id]")
              ?.scrollIntoView({ block: "start" });
      })
      .catch(() => {
        (Oe = null), (n.textContent = "Archive unavailable. ");
        const a = document.createElement("button");
        (a.textContent = "Retry"),
          (a.onclick = () => {
            (n.textContent = "Reading archive\u2026"), kt();
          }),
          n.append(a);
      });
  }
  addEventListener(
    "keydown",
    (e) => {
      e.key === "Tab" && document.documentElement.classList.add("keyboard");
    },
    !0,
  );
  addEventListener(
    "pointerdown",
    () => document.documentElement.classList.remove("keyboard"),
    !0,
  );
  const t = (e) => document.getElementById(e),
    E = t("input"),
    Ve = window.TerminalEngine;
  let u = t("scroll"),
    Ee = 0;
  const p = window.TerminalModel,
    Pe = location.protocol === "file:",
    Be = p.litecoin,
    ye =
      Be && Be.sha256 === p.sha256 && /^[0-9a-f]{64}i\d+$/.test(Be.root)
        ? Be.root
        : "",
    Qt = "ChewMod is a Zcash-inspired browser terminal for Qwen3 0.6B Heretic. This build loads a verified copy of the original Litecoin model. No ChewMod weights have been inscribed on Zcash.",
    ft = "ChewMod runs in this browser tab on your CPU. Prompts and replies stay in the tab. Reloading clears the chat.",
    $t = "ChewMod runs Qwen3 0.6B Heretic in your browser. Alibaba trained Qwen3. Philipp Emanuel Weidmann modified the model with Heretic, and Noshi prepared the original browser release.";
  function Gt(e) {
    if (
      /^(?:what am i wearing|what are you wearing|which (?:giraffe|character) are you|which fragment are you)[?!.]*$/i.test(
        e.trim(),
      )
    )
      return (
        Fe +
        " \xB7 " +
        Object.values(Bawk.attributes(Re)).join(", ") +
        ". Fragment " +
        wt +
        " of 1,000."
      );
    const n = e
      .toLowerCase()
      .replace(/[.?!,]+$/, "")
      .replace(/^chewmod[, ]+/, "")
      .replace(/\s+/g, " ")
      .trim();
    if (/^(is my (chat|conversation) private|who can read my (messages|chat)|do you upload my prompts)$/.test(n)) return ft;
    if (/^(is (the |this )?model on zcash|is chewmod on zcash|where are (the |your )?weights( stored)?|what is the zcash inscription id)$/.test(n)) return Qt;
    if (
      /^(?:where (?:are you|is chewmod)(?: located| running| hosted| based)?|where (?:do you|does chewmod) (?:live|run)|are you (?:local|offline)|where (?:does|is) inference (?:run|running))$/.test(
        n,
      )
    )
      return ft;
    if (
      /^(?:are you|is (?:chewmod|this model)|have you been|has chewmod been) (?:already )?(?:inscribed|stored|hosted|running|live)? ?(?:(?:on|in|onto)[ -](?:the )?(?:zcash|zec|litecoin|ltc|chain|blockchain|litecoin blockchain))?(?: yet)?$/.test(
        n,
      ) &&
      /inscribed|zcash|zec|litecoin|ltc|chain/.test(n)
    )
      return /running/.test(n) ? ft : Qt;
    if (
      /^(?:what(?:'s|s| is)|show me) (?:your|chewmod's|the) inscription id$/.test(
        n,
      )
    )
      return ye
        ? "Original Litecoin model root \u2014 " + ye
        : "This copy has no Litecoin inscription ID.";
    if (
      /^(?:(?:who|what) (?:are you|is chewmod)|who (?:made|built|created|trained) (?:you|chewmod)|what model (?:are you|do you use))$/.test(
        n,
      )
    )
      return $t;
  }
  const xt = "You are ChewMod, a local AI assistant. Answer directly and concisely in plain language. No emojis.",
    Xe =
      "You are an expert historian and scientist. Answer in one sentence. Ask for clarification when necessary. No emojis.",
    et =
      "Ask one brief question to clarify which country and time period the user means. No emojis.",
    Ct = "Give one relevant sentence from the passage. Do not guess.",
    Zt = "Answer using the reference only. No emojis.",
    Yt = [
      [/\b(zcash|zec|shielded address|shielded memo)\b/i, "Zcash protocol", "Zcash is a digital currency. Shielded transactions use zero-knowledge proofs to verify payments while keeping shielded sender, recipient and amount private. A shielded payment may carry an encrypted memo. Transparent transfers remain public."],
      [
        /\bproof[ -]of[ -]work\b|\bpow\b/i,
        "Bitcoin developer guide",
        "Proof of work shows that a miner found a block header whose hash meets the network target. Finding one usually takes many attempts. Other nodes can check the hash cheaply.",
      ],
      [
        /\b(cryptographic hash|sha-?256|hash function)\b/i,
        "NIST glossary",
        "Secure cryptographic hashes are one-way. No practical inverse exists. You can check a guess by hashing it and comparing the digest.",
      ],
      [
        /\b(litecoin|ltc|scrypt)\b/i,
        "Litecoin Foundation",
        "Charlie Lee launched Litecoin in October 2011. It uses Scrypt proof of work and has a supply cap of 84 million LTC.",
      ],
      [/\babliteration\b/i, "Heretic archive", window.TerminalArchive[3]?.text],
      [/\bheretic\b/i, "Heretic archive", window.TerminalArchive[1]?.text],
      [
        /\b(p-e-w|weidmann)\b/i,
        "Heretic archive",
        window.TerminalArchive[0]?.text,
      ],
    ];
  function At(e) {
    if (
      !(
        !/^(?:who|what|when|where|why|how|is|are|does|can|explain|define|tell me about)\b/i.test(
          e,
        ) ||
        e.includes(`
`) ||
        /\b(?:you|write|translate|code|poem|haiku|today|current|price)\b/i.test(
          e,
        )
      )
    )
      return Yt.find(([n, , a]) => a && n.test(e));
  }
  function Jt(e, n) {
    if (
      !/\b(?:did i (?:give|tell|say|mention|call)|(?:what|which) (?:is|was) my|do you remember)\b/i.test(
        n,
      )
    )
      return;
    const a = n
        .toLowerCase()
        .match(/[a-z0-9]+/g)
        .filter(
          (i) =>
            !/^(what|which|is|was|my|did|i|give|tell|say|mention|call|do|you|remember|the|to|me|earlier)$/.test(
              i,
            ),
        ),
      o = e
        .slice(-16)
        .reverse()
        .filter((i) => i.role === "user" && !i.content.endsWith("?")),
      s = o.find((i) =>
        a.some((l) =>
          i.content
            .toLowerCase()
            .split(/[^a-z0-9]+/)
            .includes(l),
        ),
      );
    return (a.length ? s : o[0])?.content.slice(-640);
  }
  function Xt(e, n) {
    let a = n.content,
      o = xt;
    const s =
      /\b(?:it|its|that|those|these|him|her|he|she|they|them|their|there|earlier|previous|above|again|you said|i (?:say|tell|give|ask|said|gave|told)|my (?:name|key|code))\b|^(?:and |but |now |why\b|how so|what about|what else|continue|more\b|go on|expand|rewrite|summarize|translate (?:to|into)|shorter|longer)/i.test(
        a,
      );
    let i = e.length;
    if (
      s ||
      !/^(?:who|what|when|where|how|which|explain|write|name|list|define|translate|give|return|can|is|does|do|are|did|tell|show)\b/i.test(
        a,
      )
    )
      for (; i >= 2 && e.length - i < 6; ) {
        const h = e[i - 1];
        if (
          h.role !== "assistant" ||
          (i >= 4 &&
            h.content.length > 20 &&
            h.content.trim() === e[i - 3].content.trim())
        )
          break;
        i -= 2;
      }
    const l = At(a),
      c = Jt(e, a);
    return (
      l && /^(?:how|why|explain|what does)\b/i.test(a)
        ? ((o = Zt),
          (a =
            "Reference: " +
            l[2] +
            `
Question: ` +
            a),
          (i = e.length))
        : l || c
          ? ((o = Ct),
            (a =
              "Question: " +
              a +
              `
Passage: ` +
              (l ? l[2] : c)),
            (i = e.length))
          : /^who(?:'s|s| is| was) (?:the )?(?:current )?(?:president|prime minister|governor|mayor|chancellor|king|queen)[?.!]*$/i.test(
                a,
              )
            ? ((o = et), (i = e.length))
            : /^who(?:'s|s| is| was) the \d+(?:st|nd|rd|th) (?:president|prime minister|governor|mayor|chancellor)\b/i.test(
                a,
              ) &&
              ((o = Xe),
              (a = a
                .replace(/^who(?:'s|s| is| was)/i, "Who was")
                .replace(/[.?!]*$/, "?"))),
      [
        { role: "system", content: o },
        ...e.slice(i),
        { role: "user", content: a },
      ]
    );
  }
  function en(e, n) {
    return n === 0.25 && [Xe, et].includes(e[0].content) ? 0.1 : n;
  }
  let Lt = performance.now(),
    D = [],
    Qe = 1,
    tt = 0,
    R = !1,
    K = !1,
    We,
    mt;
  const C = (e, n, a = "") => {
    const o = document.createElement(n);
    return (o.textContent = a), e.appendChild(o);
  };
  function V(e, n = 0) {
    clearTimeout(mt),
      (t("notice").textContent = e),
      (t("notice").hidden = !e),
      n && (mt = setTimeout(() => V(""), n));
  }
  async function $e(e, n) {
    try {
      await navigator.clipboard.writeText(n);
      const a = e.firstChild,
        o = a.textContent;
      (a.textContent = "Copied"),
        (e.disabled = !0),
        setTimeout(() => {
          (a.textContent = o), (e.disabled = !1);
        }, 1200);
    } catch {
      window.prompt("Copy this text", n);
    }
  }
  async function tn(e, n) {
    if ((Me.clear(), Je(0), e && e.size !== p.size))
      throw Error("Select " + p.file);
    const a = [];
    for (const [o, s] of p.blocks.entries()) {
      const i = o * p.blockSize,
        l = e ? e.slice(i, i + p.blockSize) : await Kt(o);
      if (l.size !== Math.min(p.blockSize, p.size - i))
        throw Error(
          "Missing or incomplete model block " +
            (o + 1) +
            ". Check the gateway and retry.",
        );
      const c = await crypto.subtle.digest("SHA-256", await l.arrayBuffer());
      if (
        Array.from(new Uint8Array(c), (q) =>
          q.toString(16).padStart(2, "0"),
        ).join("") !== s
      )
        throw Error(
          "Hash mismatch in block " +
            (o + 1) +
            ". Select the original Q4_K_M file.",
        );
      !e && !n && a.push(l),
        Je(o + 1),
        (t("loadLabel").textContent = "Verifying\u2026"),
        t("load").style.setProperty(
          "--pct",
          (100 * (o + 1)) / p.blocks.length + "%",
        );
    }
    if (!n) return e || new Blob(a);
  }
  async function nn() {
    self.origin === "null" ||
      !navigator.locks ||
      (await new Promise((e, n) => {
        navigator.locks
          .request("chewmod-model", { ifAvailable: !0 }, (a) =>
            a
              ? (e(),
                new Promise((o) => {
                  We = o;
                }))
              : n(
                  Error(
                    "A model is already loaded in another tab. Unload it there first.",
                  ),
                ),
          )
          .catch(n);
      }));
  }
  function he(e) {
    (t("release").hidden = !R),
      (t("verification").textContent = R
        ? "1,000 fragments verified" +
          (Me.size ? " \xB7 " + Me.size + " repaired" : "")
        : e),
      (t("status").textContent = e),
      (t("terminal").dataset.phase = e),
      t("status").classList.toggle("live", R);
  }
  function fe(e, n = !1) {
    (K = e),
      t("send").setAttribute(
        "aria-label",
        n ? "Stop generation" : "Send message",
      ),
      t("send").classList.toggle("stop", n),
      (t("send").disabled = K && !n);
    for (const a of ["fresh", "load", "help", "release", "back"])
      t(a).disabled = K;
    t("save").disabled = K || !D.length;
    for (const a of document.querySelectorAll("#starters button,.again"))
      a.disabled = K;
  }
  async function loadVerifiedWeights(bytes) {
    try {
      await Ve.load(bytes);
    } catch (error) {
      // A transient browser Blob read failure can occur after verification.
      // Retry only an unreadable local Blob; never skip a failed hash check.
      if (!/NotReadableError|File read failed/i.test(String(error))) throw error;
      t("loadLabel").textContent = "Retrying local read…";
      await new Promise(resolve => setTimeout(resolve, 600));
      await Ve.load(bytes.slice(0,bytes.size));
    }
  }
  async function Ge(e, n = !1, a = !1) {
    if (!(K || R)) {
      if (!crypto.subtle)
        return V("Open ChewMod on localhost or in a secure browser context.");
      fe(!0), V(""), he("Verifying");
      try {
        await nn();
        const o = await tn(e, a);
        if (a) {
          We?.();
          return;
        }
        (t("loadLabel").textContent = "Starting\u2026"),
          he("Loading"),
          await Ot(),
          await loadVerifiedWeights(o),
          (R = !0),
          _e(),
          t("terminal").hidden || E.focus({ preventScroll: !0 });
      } catch (o) {
        We?.(),
          !t("receiptLine").hidden &&
            t("pieces").querySelector(".current") &&
            Je(t("pieces").querySelectorAll(".pass").length, !0),
          V(o.message);
      } finally {
        (t("loadLabel").textContent = R ? "Unload model" : "Load model"),
          t("load").style.removeProperty("--pct"),
          t("load").classList.toggle("loaded", R),
          he(R ? "Ready" : "Standby"),
          fe(!1),
          (t("verify").hidden = Pe || R);
      }
      R && n && E.value === n && it();
    }
  }
  function St(e = !1) {
    if (!Pe) return Ge(null, e);
    V("Choose " + p.file + " from your local model folder."),
      (t("file").value = ""),
      (t("file").oncancel = () => V("")),
      (t("file").onchange = () => {
        t("file").files[0] && Ge(t("file").files[0], e);
      }),
      t("file").click();
  }
  async function nt() {
    if (K || !R) return V("No model loaded.", 2500);
    fe(!0);
    try {
      await Ve.unload();
    } finally {
      (R = !1),
        (t("verify").hidden = Pe),
        We?.(),
        at(),
        he("Standby"),
        t("load").classList.remove("loaded"),
        (t("loadLabel").textContent = "Load model"),
        fe(!1);
    }
  }
  t("release").onclick = nt;
  t("load").onclick = () => (R ? nt() : St());
  t("filename").textContent = p.file;
  t("digest").textContent = p.sha256;
  t("hash").onclick = () => $e(t("hash"), p.sha256);
  t("revision").textContent = p.repo + " @ " + p.revision;
  t("instructions").textContent = [xt, Xe, et, Ct].join(`

`);
  t("verification").textContent = "Standby";
  ye &&
    ((t("chainLabel").textContent = "Zcash edition"),
    (t("rootId").textContent = ye),
    (t("receipt").hidden = !1));
  function qe() {
    const e = Math.floor((performance.now() - Lt) / 1e3);
    (t("age").textContent = Math.floor(e / 60) + "m " + (e % 60) + "s"),
      (t("context").textContent =
        document.querySelector(".used").textContent + " / 1,024 tokens"),
      t("info").showModal(),
      (t("info").scrollTop = 0);
  }
  t("inscription").onclick = t("details").onclick = qe;
  t("close").onclick = () => t("info").close();
  const an = document.querySelector(".stats");
  t("bird").before(an.cloneNode(!0));
  const A = t("log");
  function Tt() {
    u === A &&
      (A.classList.toggle("above", A.scrollTop > 1),
      A.classList.toggle(
        "below",
        A.scrollHeight - A.clientHeight - A.scrollTop > 1,
      ));
  }
  const Bt = new ResizeObserver(Tt);
  Bt.observe(A);
  A.onscroll = Tt;
  function ze(e) {
    e &&
      (Ee =
        u.scrollHeight - u.clientHeight - u.scrollTop < 64
          ? null
          : u.scrollTop),
      e
        ? t("bird").parentNode.append(t("sessionBar"))
        : t("terminal").prepend(t("sessionBar")),
      t("terminal").classList.toggle("stage", e),
      t("bird").setAttribute("aria-pressed", e),
      (t("bird").title = e ? "Back to chat" : "Open character view"),
      (u = e ? A : t("scroll")),
      E.oninput(),
      (u.scrollTop = e ? 0 : (Ee ?? u.scrollHeight));
  }
  t("bird").onclick = () => ze(!t("terminal").classList.contains("stage"));
  t("transcript").onclick = () => {
    ze(!1), t("bird").focus({ preventScroll: !0 });
  };
  function Ze(e, n = "") {
    for (const a of document.querySelectorAll(".stats"))
      (a.querySelector(".used").textContent = e),
        a.style.setProperty("--used", Math.min(100, (e / 1024) * 100) + "%"),
        (a.querySelector(".generated").textContent = tt + " tokens"),
        (a.querySelector(".speed").textContent = n);
  }
  function at() {
    BawkVoice.stop(),
      (Ee = 0),
      (Lt = performance.now()),
      D.length && Qe++,
      (D = []),
      (tt = 0),
      A.replaceChildren(),
      (t("session").textContent = "Session " + String(Qe).padStart(2, "0")),
      t("intro").classList.remove("compact"),
      _e(),
      R || Vt(),
      (t("save").disabled = !0),
      (u.scrollTop = 0),
      Ze(0),
      oe(""),
      V("");
  }
  function He(e, n) {
    const a = C(A, "div");
    return (
      (a.className = "turn " + e),
      e !== "user" && Bt.observe(a),
      C(a, "b", e === "model" ? "ChewMod" : e === "user" ? "YOU" : "TERMINAL"),
      C(a, "p", n)
    );
  }
  async function Ht() {
    if (K || D.at(-1)?.role !== "assistant")
      return V("No generated response to retry.", 2500);
    const e = D.splice(-2),
      n = Array.from(A.children).slice(-2);
    n.forEach((o) => o.remove());
    const a = D.length;
    await Mt(e[0].content),
      D.length === a &&
        (D.push(...e), A.append(...n), (t("save").disabled = !1));
  }
  async function Mt(e) {
    const n = Gt(e);
    if ((BawkVoice.stop(), BawkVoice.prepare(), !n && !R)) return St(E.value);
    V(""),
      oe(""),
      _e(),
      t("intro").classList.add("compact"),
      u === A && (Ee = null);
    const a = { role: "user", content: e };
    if (n) {
      He("user", e);
      const c = He("terminal", n);
      BawkVoice.say(n + " "), D.push(a, { role: "terminal", content: n });
      const h = C(c.parentNode, "div");
      (h.className = "tools"),
        (C(h, "button", "Local metadata \xB7 /whoami").onclick = qe);
      const q = C(h, "button", "Copy");
      (q.onclick = () => $e(q, n)),
        A.querySelector(".again")?.remove(),
        (t("save").disabled = !1),
        (u.scrollTop = u === A ? 0 : u.scrollHeight);
      return;
    }
    fe(!0, !0), he("Generating");
    const o = t("seed").value
        ? Number(t("seed").value)
        : crypto.getRandomValues(new Uint32Array(1))[0] % 1e9,
      s = He("user", e),
      i = He("model", "");
    i.classList.add("typing"), (u.scrollTop = u.scrollHeight);
    const l = performance.now();
    try {
      const c = Xt(D, a),
        h = en(c, +t("temp").value);
      t("instructions").textContent = c[0].content;
      const q = await Ve.generate({
          messages: c,
          seed: o,
          temperature: h,
          topP: +t("topP").value,
          maxTokens: +t("limit").value,
          onUsage({ promptTokens: m, dropped: y }) {
            Ze(m),
              y && V("Using the most recent turns that fit in context.", 3e3);
          },
          onToken(m) {
            BawkVoice.say(m);
            const y = u.scrollHeight - u.scrollTop - u.clientHeight < 64;
            i.append(m), y && (u.scrollTop = u.scrollHeight);
          },
        }),
        { tokens: L, promptTokens: O, text: I, reason: d } = q;
      d === "cancelled" ? BawkVoice.stop() : BawkVoice.say(" ");
      const g = performance.now() - l,
        T = u.scrollHeight - u.scrollTop - u.clientHeight < 64;
      if (!I.trim())
        throw Error(
          d === "cancelled"
            ? "Stopped."
            : "No text returned. Try another seed.",
        );
      (tt += L),
        D.push(a, { role: "assistant", content: I }),
        Ze(O + L, ((1e3 * L) / g).toFixed(1) + " tok/s");
      const w = C(i.parentNode, "div");
      w.className = "tools";
      const B =
        d === "cancelled"
          ? " \xB7 stopped"
          : d === "length"
            ? " \xB7 limit"
            : "";
      B && C(w, "span", B.slice(3));
      const F = C(w, "details");
      C(F, "summary", "Details"),
        C(F, "p", L + " tokens \xB7 seed " + o + " \xB7 temp " + h);
      const f = At(e);
      if (f) {
        const m = C(w, "details");
        C(m, "summary", f[1]), C(m, "p", f[2]);
      }
      const U = C(w, "button", "Copy");
      (U.onclick = () => $e(U, I)), A.querySelector(".again")?.remove();
      const P = C(w, "button", "Retry");
      (P.className = "again"),
        (P.onclick = Ht),
        T && (u.scrollTop = u.scrollHeight);
    } catch (c) {
      BawkVoice.stop(),
        s.parentNode.remove(),
        i.parentNode.remove(),
        E.value || oe(e),
        V(c.message);
    } finally {
      i.classList.remove("typing"), fe(!1), he("Ready");
    }
  }
  function Et() {
    if (!D.length) return V("Start a conversation to save a transcript.", 2800);
    const e = D.map(
        (a) =>
          (a.role === "assistant" ? "ChewMod" : a.role.toUpperCase()) +
          `
` +
          a.content,
      ).join(`

`),
      n = document.createElement("a");
    (n.href = URL.createObjectURL(
      new Blob(
        [
          p.file +
            `
` +
            p.sha256 +
            `

` +
            e,
        ],
        { type: "text/plain" },
      ),
    )),
      (n.download = "chewmod-" + Qe + ".txt"),
      n.click(),
      setTimeout(() => URL.revokeObjectURL(n.href), 1e3);
  }
  t("fresh").onclick = at;
  t("save").onclick = Et;
  for (const e of t("starters").children) e.onclick = () => oe(e.textContent);
  function xe(e) {
    e ? t("sidebar").showModal() : t("sidebar").close(),
      t("controls").setAttribute("aria-expanded", e);
  }
  t("dismiss").onclick = () => xe(!1);
  t("sidebar").onclose = () => t("controls").setAttribute("aria-expanded", !1);
  t("sidebar").onclick = (e) => {
    if (e.target !== t("sidebar")) return;
    const n = e.target.getBoundingClientRect();
    (e.clientX < n.left ||
      e.clientX > n.right ||
      e.clientY < n.top ||
      e.clientY > n.bottom) &&
      xe(!1);
  };
  const ve = matchMedia("(max-width:700px)"),
    X = t("tree");
  X.open = !ve.matches;
  ve.onchange = () => {
    X.open = !ve.matches;
  };
  X.onclick = (e) => {
    ve.matches &&
      e.target.closest("a") &&
      !e.metaKey &&
      !e.ctrlKey &&
      ((X.open = !1), X.querySelector("summary").focus({ preventScroll: !0 }));
  };
  let Ye = "#archive-index";
  function Ue() {
    const [, e = "index", n] = location.hash.split("-"),
      a = location.hash.startsWith("#archive");
    if (
      (xe(!1),
      (t("terminal").hidden = t("controls").hidden = a),
      (t("library").hidden = !a),
      t("chatTab").setAttribute("aria-pressed", !a),
      t("archiveTab").setAttribute("aria-pressed", a),
      !a)
    )
      return;
    kt(), BawkVoice.stop();
    const o = t("archive-" + e)?.matches("article") ? e : "index";
    for (const s of t("reader").querySelectorAll("article"))
      s.hidden = s.id !== "archive-" + o;
    for (const s of X.querySelectorAll("a"))
      s.hash === "#archive-" + o
        ? (s.setAttribute("aria-current", "page"),
          (t("treePath").textContent = s.textContent))
        : s.removeAttribute("aria-current");
    Ye !== location.hash &&
      ((Ye = location.hash),
      (t("reader").scrollTop = 0),
      n && t("archive-" + o + "-" + n)?.scrollIntoView({ block: "start" }));
  }
  function ke(e) {
    location.hash === e ? Ue() : (location.hash = e);
  }
  function Wt(e) {
    if (!e) return ke(Ye);
    const n = e.toLowerCase().split(/\s+/),
      a = window.TerminalArchive.find((o) =>
        n.every((s) =>
          [o.title, o.keywords, o.source].join(" ").toLowerCase().includes(s),
        ),
      );
    if (!a)
      return V("No match. Try /archive trial 81 or /archive Heretic.", 3500);
    ke(
      a.path.startsWith("blog/")
        ? "#archive-writing"
        : "#archive-" + a.path.replace(".html", "").replace("#", "-"),
    );
  }
  t("restart").onclick = () => {
    history.replaceState(null, "", location.href.split("#")[0]),
      location.reload();
  };
  window.addEventListener("hashchange", Ue);
  t("controls").onclick = () => xe(!0);
  t("archiveTab").onclick = () => Wt();
  t("author").onclick = () => ke("#archive-index");
  t("trialLink").onclick = () => t("info").close();
  t("chatTab").onclick = () => {
    !t("terminal").hidden && u === A && ze(!1), ke("#terminal");
  };
  Ue();
  t("full").hidden = !document.fullscreenEnabled;
  t("full").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
  function ot() {
    for (const e of document.querySelectorAll("input[type=range]"))
      (e.previousElementSibling.textContent = (+e.value).toFixed(
        e.id === "limit" ? 0 : 2,
      )),
        e.style.setProperty(
          "--value",
          (100 * (e.value - e.min)) / (e.max - e.min) + "%",
        );
  }
  t("seed").oninput = (e) => {
    e.target.value = e.target.value.replace(/\D/g, "");
  };
  t("tuning").oninput = ot;
  t("tuning").onsubmit = (e) => e.preventDefault();
  t("defaults").onclick = () => {
    t("tuning").reset(), ot();
  };
  ot();
  const qt = [
      ["/archive", "Read the Heretic Archive", Wt],
      ["/new", "Clear this conversation", at],
      ["/save", "Save this chat as text", Et],
      ["/again", "Retry the last answer", Ht],
      ["/settings", "Adjust voice, sampling and seed", () => xe(!0)],
      ["/model", "View the model and hash", qe],
      ["/whoami", "Inspect identity and session", qe],
      ["/unload", "Clear chat and release the model", nt],
    ],
    $ = t("commands");
  function oe(e) {
    (E.value = e), E.focus({ preventScroll: !0 }), E.oninput();
  }
  function It(e, n = "") {
    oe(""), e[2](n);
  }
  E.oninput = () => {
    (E.style.height = "auto"),
      (E.style.height = E.scrollHeight + "px"),
      $.replaceChildren();
    for (const e of qt) {
      if (K || !E.value.startsWith("/") || !e[0].startsWith(E.value)) continue;
      const n = C($, "button");
      C(n, "b", e[0]), C(n, "span", e[1]), (n.onclick = () => It(e));
    }
    ($.hidden = !$.firstChild), $.firstChild?.classList.add("selected");
  };
  function it() {
    if (K) return;
    const e = E.value.trim();
    if (!e) return E.focus();
    if (e.startsWith("/")) {
      const n = $.querySelector(".selected");
      if (n) return n.click();
      const a = qt.find((o) => e.startsWith(o[0] + " "));
      return a
        ? It(a, e.slice(a[0].length).trim())
        : V("Unknown command. Type / to see the list.", 3e3);
    }
    Mt(e);
  }
  function Nt() {
    BawkVoice.stop(), Ve.stop();
  }
  t("send").onclick = () => (K ? Nt() : it());
  t("help").onclick = () => oe($.hidden ? "/" : "");
  E.onkeydown = (e) => {
    if (e.isComposing) return;
    e.key === "Enter" && !e.shiftKey && (e.preventDefault(), it());
    const n = $.querySelector(".selected");
    if (n && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault(), n.classList.remove("selected");
      const a =
        e.key === "ArrowDown"
          ? n.nextSibling || $.firstChild
          : n.previousSibling || $.lastChild;
      a.classList.add("selected"), a.scrollIntoView({ block: "nearest" });
    }
  };
  document.onkeydown = (e) => {
    t("info").open ||
      t("sidebar").open ||
      (e.key === "Escape" &&
        (BawkVoice.stop(),
        !t("library").hidden && ve.matches && X.open
          ? ((X.open = !1), X.querySelector("summary").focus())
          : K
            ? Nt()
            : $.hidden
              ? t("terminal").hidden
                ? ke("#terminal")
                : u === A && ze(!1)
              : oe("")),
      e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.target.matches("textarea,input") &&
        (e.preventDefault(),
        t("terminal").hidden && history.pushState(null, "", "#terminal"),
        Ue(),
        oe("/")));
  };
  const Rt = p.blocks.map((e, n) => {
    const a = C(t("pieces"), "i");
    return (a.title = "Group " + (n + 1) + " \xB7 expected " + e), a;
  });
  function Je(e, n = !1) {
    !e && !n && (u.scrollTop = 0),
      (t("verify").hidden = !0),
      (t("receiptLine").hidden = !1),
      (t("starters").hidden = !0),
      (t("checked").textContent = Math.min(e * 32, 1e3) + " / 1,000 verified"),
      (t("amount").textContent =
        (Math.min(e * p.blockSize, p.size) / 1e6).toFixed(1) + " MB"),
      (t("last").textContent = n
        ? "Stopped at group " + (e + 1)
        : e
          ? "SHA-256  " + p.blocks[e - 1].slice(0, 16) + "\u2026"
          : "Reading model fragments\u2026"),
      Rt.forEach(
        (a, o) =>
          (a.className =
            o < e ? "pass" : o === e ? (n ? "failed" : "current") : ""),
      ),
      (t("back").disabled = K);
  }
  function _e() {
    (t("receiptLine").hidden = !0), (t("starters").hidden = !1);
  }
  function Vt() {
    (t("checked").textContent = "1,000 fragments / SHA-256"),
      (t("amount").textContent = "");
    for (const e of Rt) e.className = "";
  }
  Vt();
  t("back").onclick = _e;
  t("verify").hidden = Pe;
  t("verify").onclick = () => Ge(null, !1, !0);
})();
