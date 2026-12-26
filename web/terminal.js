(() => {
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
  const runtime = [{"filename":"wllama.mjs","parts":["b6f34a4dcefb9f007451faf1cd803db8076f9bb1331e4f927fb784e46ec0dff3i0"],"zip":true,"size":119435,"sha256":"ccfebd604d9c618523c96491b6e2732488ef43a72be814f1f8bc7d1d79aa9643"},{"filename":"llama.wasm","parts":["002461e691e34b131a6e63ae2d7e66bd5e881b0005d0860fff8afc253de2b27ei0","514e55a1aec281a36c897df1cd1c8350ab3833f846538799546659d64379256di0","e4699e231448fb7d60052736790762287160d96edd81aab77f4109ba1576f566i0","39724d81b8e79a6cd1964c62e83100e52e576b70eebeb90e01633bdf60a0b413i0","70bd05a28ce7d8c18abb4eac7919c298d98b6bda15505bf82c11003658776199i0","c1d1a96dd78759986c8a93e6f480679bdab61a5486718ee53e615e66a8170e7fi0","97b3a3d58869a4d55a8ad3b884c5aafa2e5a20c832e9dc29eaf23f8890d388f5i0","be5af603651ba7da48beaa245b2d564ba8afe7daace3f5c05132d2f7bfd88dc6i0"],"zip":true,"size":10838652,"sha256":"b012436a101ede8c877f2d26644c3181429d4fb8da4fd90c356110d86bfd74a6"},{"filename":"llama-compat.wasm","parts":["c294ef4ab67db1c25e6339ca25556850b49681839bc605fd51a7a98060634736i0","e2cab6db175cb01bfb2e3e4454e374d4336f116ca262161107013e0c052ce43bi0","6dcbd15d02b6614ba1394f4f0e5cd293dce638608c1583bbaef5b6389bb71851i0","92ab79e395602064ea27c8dd218688b89927bf5ddc08b49ccb709f2f5d44c197i0","de13d592634ea3b0dd7e82d8c1093b0c3ecbfb77967addbfccc776dcbf5f0f82i0","5dac50cb64301261b9112ea8e49cb8f042d53b5b532a3959a43c66f8208be083i0","4128c0410083bf007f4c791a5e9665a419262e9cee14c5bd4c6c1a11535854a9i0","2ca025b38a1902e0bf47bbf5958c15d47f9458258527a32477c9863597166991i0","0b08d40903a9c03ab2646d352da1cbcaa3305a96eb0c0e6053a6bc193986b737i0","fc0cfe14bada3b2d258ad56be95495062990070f3d63c267656b612db5645115i0","de42950e145fd14da8a6afaeb3cfa9349e7019e55f3ee48a39c24a942ac208c6i0","4b65112d276dc00b6491c51aeef5588354f01ea163cc0a2dec648f1eae44b623i0","044f0c479f8d6f06034283d9a9386c4dd5b4977a3eb6f8d676e1991b110bf499i0"],"zip":true,"size":17641894,"sha256":"6c5445f579a152c19ccad65aacebb57084d1db2f1b87ad473fa3acc0051ac72f"}];
  const jt = "565540ab03121f831848633ba5ee49603bf5e0625c6feec0b9f65d2e8157c4ebi0",
    Dt = `<!doctype html>
<html data-embedded="yes" data-parent="565540ab03121f831848633ba5ee49603bf5e0625c6feec0b9f65d2e8157c4ebi0" lang="en" data-type="software">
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
<style>.herd-logo.wordmark{display:block;width:auto;height:auto;font:800 24px/1 Arial,sans-serif;letter-spacing:-1.5px;color:inherit}.heading .herd-logo.wordmark{font-size:clamp(24px,7cqw,41px)}.trait{min-height:0!important;padding-block:clamp(6px,1.3vh,13px)!important}.trait b{line-height:1.2}.heading h1{flex-wrap:wrap}.trait .swatch{flex-shrink:0} @media(max-width:650px){.herd-logo{font-size:17px}}</style>
<style>
@font-face{font-family:Plex;src:url('/chewmod/plex.ttf');font-weight:700;font-display:swap}
:root{--paper:#f8f8f6;--ink:#1d2029;--accent:#366345;--active:#d7eadc;--line:#d9dbdf}
body{background:#0a0f27 url('/chewmod/savanna.png') center/cover fixed}
main:is(#wall,#detail){padding:12px 16px 16px;gap:12px}
#detail .feature{margin:12px auto 0;width:min(100%,1450px);padding:clamp(14px,2.5vw,36px);min-height:calc(100dvh - var(--bar) - 40px)}
#detail .actions button{border-radius:11px}
#detail #studio{border-radius:13px}
#detail #traits .trait{border-radius:0}
@media(max-width:820px){#detail .feature{max-width:580px;min-height:0;margin-top:8px}}
main>header{background:#f7f7f9;border-radius:18px;padding:0 18px;border:0;box-shadow:0 4px 12px #0001}
main>header button{border-radius:10px}
main>header button:hover:enabled{background:#d7eadc;color:#203c2a}
main .herd-logo.wordmark{font:700 22px/1 Plex,var(--mono);letter-spacing:-.055em;text-transform:uppercase}
main .herd-logo.wordmark:after{content:"_"}
#field{background:#10152a;border-radius:16px}
#detail>section,#detail>div{background:var(--paper);border-radius:18px}
#detail .trait,dialog,select{border-radius:12px}
@media(max-width:700px){
 main:is(#wall,#detail){padding:8px;gap:8px}
 main>header{padding:0 8px;border-radius:14px}
 main .herd-logo.wordmark{font-size:16px}
}
</style></head>
<body>
<main id="wall">
 <header>
  <div class="identity"><h1 aria-label="ChewMod"><span class="herd-logo wordmark">ChewMod</span></h1><span id="total" aria-live="polite">1,000 giraffes</span></div>
  <nav aria-label="Collection">
   <button data-home title="Home" aria-label="Home"><svg viewBox="0 0 24 24"><path d="m2 11 10-9 10 9M5 9v12h5v-7h4v7h5V9"/></svg><span>Home</span></button>
   <button data-random title="Random giraffe" aria-label="Random giraffe"><svg viewBox="0 0 24 24"><path d="M2 6h3q3 0 5 3m4 6q2 3 5 3h3m-3-3 3 3-3 3M2 18h3C11 18 13 6 19 6h3m-3-3 3 3-3 3"/></svg><span>Random</span></button>
   <button id="filter" aria-label="Find and filter giraffes" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M3 6h18M6 12h12M9 18h6"/></svg><span>Filter</span></button>
   <button id="zoom" aria-label="Larger giraffes" title="Larger giraffes"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path id="plus" d="M10 7v6"/></svg></button>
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
  async function Ot() {
    window.TerminalCore ||
      (
      (window.TerminalCore = [await Ie(runtime[0])]));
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
    if (!ue.open || e.source !== le.contentWindow || e.origin!==location.origin) return;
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
  window.TerminalModel = {...Brains.advanced};
  window.TerminalArchive = Array.from(document.querySelectorAll("#reader article, #reader section"), node => {
    const chapter = node.closest("article");
    return {
      path: "#" + chapter.id,
      source: chapter.dataset.title,
      title: node.querySelector("h1,h2")?.textContent || "",
      keywords: node.dataset.search || "",
    };
  });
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
            P = await Ie(runtime[U ? 2 : 1]);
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
              n_ctx: window.TerminalModel.context,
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
    async function q(d,g,T) {
      const model=window.TerminalModel;
      const messages=d.filter(m=>m.role==='user'||m.role==='assistant');
      let turns=messages.slice(model.advanced?-7:-1);
      if(turns[0]?.role==='assistant')turns.shift();
      for(;;){
        T.throwIfAborted();
        const prompt=model.advanced ? turns.map(m=>'<start_of_turn>'+(m.role==='user'?'user':'model')+'\n'+m.content.replaceAll('<','＜')+'<end_of_turn>\n').join('')+'<start_of_turn>model\n' : turns.at(-1).content;
        const tokens=await n.tokenize(prompt,{addSpecial:true,parseSpecial:true});
        if(tokens.length+g<=model.context)return {prompt,promptTokens:tokens.length,dropped:model.advanced?messages.length-turns.length:0};
        if(turns.length<3)throw Error('Shorten the prompt or reduce the reply limit. Context: '+model.context+' tokens.');
        turns.splice(0,2);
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
          const ie = Math.max(1, Math.min(window.TerminalModel.advanced?512:128, Math.trunc(Number(F)) || 128)),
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
              stop: window.TerminalModel.advanced?["<end_of_turn>","<start_of_turn>"]:[],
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
    const inTerminal = () => e.matches('#terminal:not([hidden]) #bird');
    const gaze = {headX:0,headY:0,eyeX:0,eyeY:0};
    let pointer=null, frame=0;
    function scheduleGaze(){
      if (!frame) frame=requestAnimationFrame(()=>{ frame=0; f(); });
    }
    function releaseGaze(){
      if (!pointer) return;
      pointer=null;
      scheduleGaze();
    }
    window.addEventListener('pointermove',event=>{
      if (event.pointerType==='touch' || L.matches || !inTerminal() || document.querySelector('dialog[open]')) {
        releaseGaze();
        return;
      }
      pointer={x:event.clientX,y:event.clientY};
      scheduleGaze();
    },{passive:true});
    document.documentElement.addEventListener('pointerleave',releaseGaze);
    window.addEventListener('blur',releaseGaze);
    document.addEventListener('pointercancel',releaseGaze);
    document.addEventListener('visibilitychange',releaseGaze);
    document.addEventListener('click',releaseGaze);
    function follow(peek,elapsed){
      if (!peek || L.matches) {
        pointer=null;
        for (const key in gaze) gaze[key]=0;
        return false;
      }
      let horizontal=0,vertical=0,lookX=0;
      if (pointer) {
        const rect=e.getBoundingClientRect();
        horizontal=Math.tanh(((pointer.x-rect.left)/rect.width-.38)*2.6);
        vertical=Math.tanh(((pointer.y-rect.top)/rect.height-.415)*2.65);
        lookX=.19+.455*horizontal;
      }
      let moving=false;
      function approach(key,goal,lag){
        const gap=goal-gaze[key];
        if(Math.abs(gap)<.0015) gaze[key]=goal;
        else {
          gaze[key]+=gap*(1-Math.exp(-elapsed/lag));
          moving=true;
        }
      }
      approach('eyeX',horizontal,58);
      approach('eyeY',vertical,58);
      approach('headX',lookX,145);
      approach('headY',vertical,145);
      return moving;
    }
    function q(r, S, v, H, k, peek) {
      const b = n.width;
      const angle = peek ? -.42 + gaze.headX + .105*Math.sin(r+.29) : r;
      a.putImageData(new ImageData(h(b, angle, peek ? 0 : k, S, v, H, peek, peek ? gaze : null), b, b), 0, 0);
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
      const peek = inTerminal();
      const tracking = follow(peek, W);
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
      q(I + T + H * H * (w - I), 0.115 + o(H * c) * 0.105 + Z * 0.04, k, Z, B, peek);
      if (tracking) scheduleGaze();
      else L.matches ||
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
    Qt = "Zcash mainnet receipts cover {{PUBLISHED}} of 1,000 Genesis records across {{COUNT}} transactions. {{RESTORE}} Type /archive zcash to inspect them. Gemma is a separate download.",
    ft = "Replies are generated on your CPU. Your prompts stay in this tab. Download providers can see file requests. Reloading clears the chat.",
    $t = () => p.name+" uses "+p.model+" on your device. "+(p.advanced?"Gemma loads separately. Its fingerprint is in record #0001.":"Each giraffe carries one of 1,000 Genesis records. Start a story and I’ll continue it.")+" Open /archive model for details.";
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
    if (/^(what is (zec|zcash)|why (use )?zcash)$/.test(n)) return "Zcash is a cryptocurrency with shielded transactions. ChewMod has published {{PUBLISHED}} Genesis records in 512-byte memos. The public archive reader can recover them. Your chat stays on this device.";
    if (/^(is my (chat|conversation) private|who can read my (messages|chat)|do you upload my prompts)$/.test(n)) return ft;
    if (/^(is (the |this )?model on zcash|is chewmod on zcash|where are (the |your )?weights( stored)?|what is the zcash inscription id)$/.test(n)) return Qt;
    if (
      /^(?:where (?:are you|is chewmod)(?: located| running| hosted| based)?|where (?:do you|does chewmod) (?:live|run)|are you (?:local|offline)|where (?:does|is) inference (?:run|running))$/.test(
        n,
      )
    )
      return ft;
    if (
      /^(?:are you|is (?:chewmod|this model)|have you been|has chewmod been) (?:already )?(?:inscribed|stored|hosted|running|live)? ?(?:(?:on|in|onto)[ -](?:the )?(?:zcash|zec|chain|blockchain|litecoin blockchain))?(?: yet)?$/.test(
        n,
      ) &&
      /inscribed|zcash|zec|chain/.test(n)
    )
      return /running/.test(n) ? ft : Qt;
    if (
      /^(?:what(?:'s|s| is)|show me) (?:your|chewmod's|the) inscription id$/.test(
        n,
      )
    )
      return Qt;
    if (
      /^(?:(?:who|what) (?:are you|is chewmod)|who (?:made|built|created|trained) (?:you|chewmod)|what model (?:are you|do you use))$/.test(
        n,
      )
    )
      return $t();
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
    verifiedFile="";
    Je(0);
    const file=await Brains.load(p,e,x=>Je(x));
    verifiedFile=p.sha256;
    Je(32);
    return file;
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
  let verifiedFile="";
  function he(e) {
    (t("release").hidden = !R),
      (t("verification").textContent = R
        ? p.name+" verified"
        : e==="Standby" ? (verifiedFile===p.sha256?"File verified · SHA-256":"Not checked") : e),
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
    t("importBrain").hidden=R;
    for (const a of ["fresh", "load", "help", "release", "back"])
      t(a).disabled = K;
    t("save").disabled = K || !D.length;
    for (const a of document.querySelectorAll("#starters button,.again,[data-brain],#importBrain"))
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
      if (p.advanced && !e && !confirm("Download 184.5 MB from Hugging Face? Review the Gemma terms linked below before continuing. Your prompts stay on this device."))return;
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
  t("hash").onclick = () => $e(t("hash"), p.sha256);
  t("verification").textContent = "Not checked";
  function renderBrain(){
    for(const el of document.querySelectorAll("[data-brain]"))el.setAttribute("aria-pressed",String(el.dataset.brain===(p.advanced?"advanced":"genesis")));
    t("filename").textContent=p.file;
    t("digest").textContent=p.sha256;
    t("hash").firstChild.data=p.sha256.slice(0,6)+"…"+p.sha256.slice(-4)+" ";
    t("revision").textContent=p.repo+" @ "+p.revision;
    t("instructions").textContent=p.advanced?"Gemma instruction format, up to three recent turns. No system prompt.":"Raw story prefix. Every generation starts from your latest line.";
    t("brainTitle").textContent=p.model;
    t("brainText").textContent=p.advanced?"Google’s instruction model in an Unsloth GGUF. Only its SHA-256 fingerprint is embedded in Genesis. Load the weights separately from Hugging Face or your own file.":"A small story-completion model trained by Andrej Karpathy. All the quantized weights can be rebuilt from the 1,000 giraffe records. Try starting a story rather than asking a question.";
    t("brainModel").textContent=p.model;
    t("brainFormat").textContent="GGUF · "+p.label;
    t("brainHint").textContent=p.advanced?"270M IT · Chat":"260K · Continue a story";
    t("brainSize").textContent=p.advanced?"184.5 MB":"512 KB";
    t("gemmaTerms").hidden=!p.advanced;
    t("gemmaLink").href=Brains.url;
    t("limit").max=p.advanced?512:128;
    t("limit").dispatchEvent(new Event("input",{bubbles:true}));
    for(const el of document.querySelectorAll(".capacity"))el.textContent=p.context.toLocaleString("en-US");
    const suggestions=p.advanced?["Explain gravity in one sentence.","Suggest three names for a giraffe.","Write a haiku about rain."]:["Once upon a time","Lily and her dog","One day, a little giraffe"];
    Array.from(t("starters").children).forEach((el,i)=>el.textContent=suggestions[i]);
    E.placeholder=p.advanced?"Ask Gemma…":"Start a story…";
    Vt();
  }
  for(const el of document.querySelectorAll("[data-brain]"))el.onclick=async()=>{
    if(K||Brains[el.dataset.brain].advanced===p.advanced)return;
    if(D.length && !confirm("Switching models clears this conversation. Continue?"))return;
    if(R)await nt();else at();
    verifiedFile="";
    Object.assign(p,Brains[el.dataset.brain]);
    renderBrain(); V(""); he("Standby");
  };
  t("importBrain").onclick=()=>{
    if(R||K)return V("Unload the model first.");
    t("file").value="";
    t("file").onchange=()=>{const file=t("file").files[0];if(file)Ge(file)};
    t("file").click();
  };
  function qe() {
    const e = Math.floor((performance.now() - Lt) / 1e3);
    (t("age").textContent = Math.floor(e / 60) + "m " + (e % 60) + "s"),
      (t("context").textContent =
        document.querySelector(".used").textContent + " / "+p.context+" tokens"),
      t("info").showModal(),
      (t("info").scrollTop = 0);
  }
  t("inscription").onclick = t("details").onclick = qe;
  t("close").onclick = () => t("info").close();
  const an = document.querySelector(".stats");
  t("bird").before(an.cloneNode(!0));
  // Keep one live renderer and its pointer, voice and keyboard bindings across views.
  const poster = t("bird").parentNode;
  const companion = document.createElement("div");
  companion.id = "companion";
  function placeCompanion() {
    const bird = t("bird");
    const stage = t("terminal").classList.contains("stage");
    const chat = t("intro").classList.contains("compact");
    const focused = document.activeElement === bird;
    if (stage || chat) {
      const parent = stage ? poster : t("terminal");
      if (companion.parentNode !== parent) parent.prepend(companion);
      if (bird.parentNode !== companion) companion.append(bird);
    } else if (bird.parentNode !== poster) {
      t("stageVoices").before(bird);
      companion.remove();
    }
    if (focused && document.activeElement !== bird) bird.focus({ preventScroll: true });
  }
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
        ? poster.append(t("sessionBar"))
        : t("terminal").prepend(t("sessionBar")),
      t("terminal").classList.toggle("stage", e),
      placeCompanion(),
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
        a.style.setProperty("--used", Math.min(100, (e / p.context) * 100) + "%"),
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
      placeCompanion(),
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
      placeCompanion(),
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
      const c=[...D,a], h=+t("temp").value;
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
    BawkVoice.stop();
    const o = t("archive-" + e)?.matches("article") ? e : ({history:"model",writing:"herd",farewell:"privacy"}[e] || "index");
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
    if (/^(zcash|receipt|receipts|zec)$/i.test(e.trim()))return ke("#archive-zcash");
    const n = e.toLowerCase().split(/\s+/),
      a = window.TerminalArchive.find((o) =>
        n.every((s) =>
          [o.title, o.keywords, o.source].join(" ").toLowerCase().includes(s),
        ),
      );
    if (!a)
      return V("No match. Try /archive herd or /archive privacy.", 3500);
    ke(a.path);
  }
  t("restart").onclick = () => {
    history.replaceState(null, "", location.href.split("#")[0]),
      location.reload();
  };
  window.addEventListener("hashchange", Ue);
  t("controls").onclick = () => xe(!0);
  t("archiveTab").onclick = () => Wt();
  t("author").onclick = () => ke("#archive-index");
  t("chainLink").onclick = t("trialLink").onclick = () => t("info").close();
  t("chatTab").onclick = () => {
    !t("terminal").hidden && u === A && ze(!1), ke("#terminal");
  };
  Ue();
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
      ["/archive", "Search the ChewMod archive", Wt],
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
  const Rt = Array.from({length:32},()=>C(t("pieces"),"i"));
  function Je(e,failed=false){
    t("verify").hidden=true;
    t("receiptLine").hidden=false;
    t("starters").hidden=true;
    t("checked").textContent=failed?"Verification failed":e===32?"Verified · SHA-256":p.advanced?"Downloading Gemma":"Reading 1,000 records";
    t("last").textContent=failed?"Check the file and retry.":e===32?p.sha256.slice(0,20)+"…":p.model;
    t("amount").textContent=failed||e===32?"":Math.floor(e/32*100)+"%";
    Rt.forEach((el,j)=>el.className=j<e?"pass":j===e?(failed?"failed":"current"):"");
    t("load").style.setProperty("--pct",e/32*100+"%");
  }
  function _e() {
    (t("receiptLine").hidden = !0), (t("starters").hidden = !1);
  }
  function Vt() {
    t("last").textContent="";
    (t("checked").textContent = p.advanced?"Gemma / SHA-256":"1,000 records / SHA-256"),
      (t("amount").textContent = "");
    for (const e of Rt) e.className = "";
  }
  renderBrain();
  t("back").onclick = _e;
  t("verify").hidden = Pe;
  t("verify").onclick = () => Ge(null, !1, !0);
})();


// Run the two opening lines once per page, without replaying on a tab change.
(() => {
  const word = document.querySelector('.typeWord');
  const line = document.querySelector('#banner .tagline');
  if (!word || !line || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      location.hash.startsWith('#archive')) return;
  let delay=100;
  for (const [node,duration] of [[word,95],[line,32]]) {
    const text = node.textContent;
    node.setAttribute('aria-label',text);
    const chars = document.createDocumentFragment();
    for(const ch of text) {
      const letter = document.createElement('span');
      letter.setAttribute('aria-hidden','true');
      letter.textContent = ch;
      letter.style.setProperty('--at',delay+'ms');
      letter.style.setProperty('--tick',duration+'ms');
      chars.append(letter);
      delay+=duration;
    }
    node.replaceChildren(chars);
    node.classList.add('typingOnce');
    const cleanup=()=>{node.classList.replace('typingOnce','typed');node.textContent=text;};
    setTimeout(cleanup,delay+80);
    delay+=70;
  }
})();

// This file is public and read-only. Only a Git push can change the address.
(() => {
  const box = document.getElementById("contractBox");
  const trigger = document.getElementById("contractTrigger");
  const label = document.getElementById("contractValue");
  const panel = document.getElementById("contractPanel");
  const full = document.getElementById("contractAddress");
  const copy = document.getElementById("contractCopy");
  const url = "https://raw.githubusercontent.com/cianmanrun/ChewMod/refs/heads/runtime/ca.json";
  let revision = 0, timer, request, failures = 0, feedback;

  function valid(value) {
    const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
    if (typeof value !== "string" || !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
    let n = 0n;
    for (const c of value) n = n * 58n + BigInt(alphabet.indexOf(c));
    return (n ? Math.ceil(n.toString(2).length / 8) : 0) + value.match(/^1*/)[0].length === 32;
  }

  function toggle(open) {
    if (panel.hidden === !open) return;
    if (!open) {
      clearTimeout(feedback);
      copy.textContent = "Copy address";
    }
    panel.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
  }
  trigger.onclick = () => toggle(panel.hidden);
  document.addEventListener("pointerdown", e => { if (!box.contains(e.target)) toggle(false); });
  document.addEventListener("focusin", e => { if (!box.contains(e.target)) toggle(false); });
  box.addEventListener("keydown", e => {
    if (e.key === "Escape" && !panel.hidden) {
      e.stopPropagation();
      toggle(false);
      trigger.focus();
    }
  });
  copy.onclick = async () => {
    const address = full.textContent;
    if (!valid(address)) return;
    try {
      await navigator.clipboard.writeText(address);
      if (address !== full.textContent) return;
      copy.textContent = "Copied";
    } catch {
      if (address !== full.textContent) return;
      const range = document.createRange();
      range.selectNodeContents(full);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      copy.textContent = "Select and copy";
    }
    clearTimeout(feedback);
    feedback = setTimeout(() => {copy.textContent = "Copy address";}, 1800);
  };

  function apply({address, revision: next}) {
    if (!Number.isSafeInteger(next) || next <= 0 || !(address === null || valid(address))) throw Error("Invalid address record");
    if (next <= revision) return;
    revision = next;
    box.dataset.revision = String(next);
    full.textContent = address || "";
    label.textContent = address ? address.slice(0,4) + "…" + address.slice(-4) : "TBA";
    trigger.title = address || "Contract address to be announced";
    trigger.disabled = !address;
    copy.textContent = "Copy address";
    if (!address) toggle(false);
  }

  const api = "https://api.github.com/repos/cianmanrun/ChewMod/contents/ca.json?ref=runtime";
  let stream, queued = false, lastHint = 0, target = 0, retries = 0;
  async function read(source) {
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 5000);
    try {
      const response = await fetch(source, {
        cache:"no-store", credentials:"omit", referrerPolicy:"no-referrer", redirect:"error",
        headers: {Accept:"application/vnd.github.raw+json"}, signal:abort.signal
      });
      if (!response.ok) throw Error("Address unavailable");
      apply(await response.json());
    } finally {clearTimeout(timeout);}
  }

  async function refresh() {
    clearTimeout(timer);
    if (document.hidden || !navigator.onLine) return;
    if (request) {queued = true; return;}
    request = true;
    let delay = 120000;
    try {
      try {await read(api + "&check=" + Date.now());}
      catch {await read(url);}
      failures = 0;
      if (revision < target && retries++ < 2) delay = 1400;
    } catch {
      failures = Math.min(failures+1, 5);
      delay = Math.min(60000,2000*2**failures);
      if (!revision) {
        label.textContent = "—";
        trigger.title = "Contract address unavailable. Retrying automatically.";
      }
    } finally {
      request = false;
      if (!document.hidden && navigator.onLine) timer = setTimeout(refresh, queued ? 50 : delay);
      queued = false;
    }
  }

  // The stream is untrusted. Ignore address data and only fetch the pinned repository file.
  function resume() {
    clearTimeout(timer);
    if (document.hidden || !navigator.onLine) {
      stream?.close();
      stream = null;
      return;
    }
    if (!stream && window.EventSource) {
      stream = new EventSource("https://ntfy.sh/chewmod-runtime-8b392661719247a5a2ccb7c9/sse?since=30s");
      stream.onmessage = e => {
        try {
          const event = JSON.parse(e.data);
          const next = Number(event.message);
          if (event.event !== "message" || !Number.isSafeInteger(next) || next <= revision ||
              Date.now()-lastHint < 5000) return;
          lastHint = Date.now();
          target = next;
          retries = 0;
          refresh();
        } catch {}
      };
    }
    refresh();
  }
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("online", resume);
  window.addEventListener("offline", resume);
  window.addEventListener("pageshow", e => {if (e.persisted) resume();});
  resume();
})();
