(() => {
  var n = (e) => document.getElementById(e),
    N = (e, o, t) => Math.min(t, Math.max(o, e)),
    re = (e) => Number(e).toLocaleString("en-US");
  var We = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
  function f(e, o = "", t = "") {
    let l = document.createElement(e);
    return o && (l.className = o), t !== "" && (l.textContent = t), l;
  }
  function O(e, o, t = "outline") {
    let l = f("button", t, e);
    return (l.type = "button"), (l.onclick = o), l;
  }
  function ie(...e) {
    let o = f("div", "row wrap");
    return o.append(...e), o;
  }
  function _(e, o = "") {
    let t = f("dialog", o),
      l = f("div", "dialogHead"),
      i = f("div", "stack dialogBody"),
      u = O("\xD7", () => t.close(), "close");
    return (
      (u.ariaLabel = "Close"),
      (t.ariaLabel = e),
      l.append(f("h2", "", e), u),
      t.append(l, i),
      document.body.append(t),
      t.addEventListener("click", (h) => {
        if (h.target !== t) return;
        let d = t.getBoundingClientRect();
        (h.clientX < d.left ||
          h.clientX > d.right ||
          h.clientY < d.top ||
          h.clientY > d.bottom) &&
          t.close();
      }),
      t.addEventListener("close", () => t.remove(), { once: !0 }),
      t.showModal(),
      { box: t, body: i, close: u }
    );
  }
  function ae(e, o) {
    let t = f("label", "", e);
    return t.append(o), t;
  }
  var { bird: X, palette: xe, title: le, serial: ke, rarity: ce } = window.Bawk,
    R = n("field"),
    y = n("mosaic"),
    M = n("loupe"),
    Y = (e, o, t) => {
      (e.width = e.height = t),
        e.getContext("2d").putImageData(new ImageData(o, t, t), 0, 0);
    };
  // Decode one atlas for the small tiles. The full 3D renderer still drives
  // animation, magnification, exports and the fallback when the atlas is unavailable.
  function ve(tiles, items) {
    const fallback = workerTiles(tiles,items);
    const atlas = new Image();
    let ids = [], failed = false, ready = false;
    function fill(){
      if(failed) return fallback(ids);
      if(!ready) return;
      for(const id of ids){
        const canvas=tiles[id].firstChild;
        if(canvas.width) continue;
        const serial=id-1;
        canvas.width=canvas.height=88;
        canvas.getContext('2d').drawImage(atlas,serial%40*88,Math.floor(serial/40)*88,88,88,0,0,88,88);
      }
      y.ariaBusy='false';
    }
    atlas.onload=()=>{ready=true;fill()};
    atlas.onerror=()=>{failed=true;fill()};
    atlas.src='/chewmod/herd.webp';
    return visible=>{ids=visible;y.ariaBusy='true';fill()};
  }
  function workerTiles(e, o) {
    let l = [],
      i = [],
      u = 0,
      h = !1,
      d;
    function C(w, E) {
      let g = e[w].firstChild;
      g.width || Y(g, E, 88), --u || (y.ariaBusy = "false");
    }
    function p() {
      let w = performance.now();
      for (; i.length && performance.now() - w < 10; ) {
        let E = i.shift();
        C(E, X(o[E - 1])(88));
      }
      i.length && (d = setTimeout(p, 0));
    }
    function v(w) {
      i.length ? w.postMessage(o[(w.n = i.shift()) - 1]) : (w.n = null);
    }
    function b() {
      if (!h) {
        h = !0;
        for (let w of l) w.n != null && i.unshift(w.n), w.terminate();
        (l.length = 0), p();
      }
    }
    function q() {
      let w = n("renderer").src,
        E =
          "importScripts(" +
          JSON.stringify(w) +
          ");onmessage=e=>{const p=Bawk.bird(e.data)(88);postMessage(p,[p.buffer])}",
        g = URL.createObjectURL(new Blob([E], { type: "text/javascript" }));
      try {
        for (
          let r = 0;
          r <
          Math.min(3, Math.max(1, (navigator.hardwareConcurrency || 2) - 1));
          r++
        ) {
          let a = new Worker(g);
          (a.onmessage = (c) => {
            h || (C(a.n, c.data), v(a));
          }),
            (a.onerror = (c) => {
              c.preventDefault(), b();
            }),
            l.push(a);
        }
      } catch {
        b();
      } finally {
        URL.revokeObjectURL(g);
      }
    }
    return (w) => {
      clearTimeout(d);
      let E = l.filter((g) => g.n != null).map((g) => g.n);
      if (
        ((i = w.filter((g) => !e[g].firstChild.width && !E.includes(g))),
        (u = i.length + E.length),
        (y.ariaBusy = String(u > 0)),
        !!u)
      ) {
        if (h) {
          d = setTimeout(p, 0);
          return;
        }
        l.length || q();
        for (let g of l) g.n == null && v(g);
      }
    };
  }
  function se(e, o) {
    let t = [
        null,
        ...e.map((r, a) => {
          let c = f("button", "tile"),
            s = f("canvas");
          return (
            (s.width = s.height = 0),
            (s.ariaHidden = "true"),
            c.append(s),
            (c.tabIndex = -1),
            (c.ariaLabel = le(a + 1) + " \xB7 " + ce(r)),
            (c.dataset.label = "#" + ke(a + 1)),
            (c.value = a + 1),
            (c.style.background = xe[r[0]]),
            c
          );
        }),
      ],
      l = ve(t, e),
      i = [],
      u = 1,
      h = "",
      d = !1,
      C,
      p = new IntersectionObserver(
        (r) => {
          for (let { target: a, isIntersecting: c } of r) {
            let s = a.firstChild,
              S = d ? 240 : Math.min(640, 2 * a.offsetWidth);
            if (c && s.width < S) Y(s, X(e[a.value - 1])(S), S);
            else if (!c && s.width > 88) {
              let W = f("canvas");
              (W.width = W.height = 88),
                W.getContext("2d").drawImage(s, 0, 0, 88, 88),
                a.replaceChildren(W);
            }
          }
        },
        { root: R },
      );
    function v() {
      if (!n("wall").offsetWidth || !i.length) return;
      let r = R.clientWidth,
        a = R.clientHeight,
        c = i.length,
        s = N(Math.round(Math.sqrt((c * a) / r)), 1, c),
        S = d ? "zoom" : s + ":" + r + ":" + a;
      if (S === h) return;
      if ((b(), (h = S), p.disconnect(), y.replaceChildren(), d)) {
        y.append(...i.map((A) => t[A]));
        for (let A of i) p.observe(t[A]);
        return;
      }
      let W = Math.min(360, (a + 1) / s, (r + 1) / Math.ceil(c / s)),
        Q = c >= 100;
      y.style.gridTemplateRows =
        "repeat(" + s + "," + (Q ? "minmax(0,1fr)" : W - 1 + "px") + ")";
      for (let A = 0; A < s; A++) {
        let K = f("div", "band"),
          $ = i.slice(Math.round((A * c) / s), Math.round(((A + 1) * c) / s));
        if (
          (Q ||
            ((K.style.width = W * $.length - 1 + "px"),
            (K.style.justifySelf = "center")),
          K.append(...$.map((J) => t[J])),
          y.append(K),
          !Q)
        )
          for (let J of $) p.observe(t[J]);
      }
    }
    function b() {
      cancelAnimationFrame(C), (M.hidden = !0);
    }
    function q(r) {
      b(),
        !(d || R.clientHeight < 270) &&
          (C = requestAnimationFrame(() => {
            let a = +r.value,
              c = e[a - 1],
              s = r.getBoundingClientRect();
            if (s.width > 150 || !s.width) return;
            Y(M.querySelector("canvas"), X(c)(400), 400),
              (M.querySelector("b").textContent = le(a)),
              (M.querySelector("span").textContent = ce(c)),
              (M.hidden = !1);
            let S = M.offsetWidth;
            (M.style.left =
              N(
                s.right + S + 12 < innerWidth ? s.right + 9 : s.left - S - 9,
                4,
                innerWidth - S - 4,
              ) + "px"),
              (M.style.top =
                N(
                  s.top + (s.height - M.offsetHeight) / 2,
                  4,
                  innerHeight - M.offsetHeight - 4,
                ) + "px");
          }));
    }
    function w(r) {
      (t[u].tabIndex = -1), (u = r), (t[r].tabIndex = 0);
    }
    (y.onclick = (r) => {
      let a = r.target.closest("button");
      a && (b(), w(+a.value), o(u));
    }),
      (y.onpointerover = (r) => {
        let a = r.target.closest("button");
        a && r.pointerType === "mouse" && q(a);
      }),
      (y.onpointerleave = y.onfocusout = b),
      (y.onfocusin = (r) => {
        r.target.matches(":focus-visible") && q(r.target);
      }),
      (y.onkeydown = (r) => {
        let a = r.target.closest("button");
        if (!a) return;
        let c = i.indexOf(+a.value),
          s = d
            ? Math.round(y.clientWidth / a.offsetWidth)
            : a.parentElement.childElementCount,
          S = {
            ArrowLeft: c - 1,
            ArrowRight: c + 1,
            ArrowUp: c - s,
            ArrowDown: c + s,
            Home: 0,
            End: i.length - 1,
          }[r.key];
        S !== void 0 &&
          (r.preventDefault(), w(i[N(S, 0, i.length - 1)]), t[u].focus());
      });
    function E(r) {
      d !== r &&
        ((d = r),
        R.classList.toggle("large", d),
        (y.style.gridTemplateRows = ""),
        (n("plus").style.display = d ? "none" : ""),
        (n("zoom").ariaLabel = n("zoom").title =
          d ? "Fit all giraffes" : "Larger giraffes"),
        v(),
        d && t[u].scrollIntoView({ block: "center" }));
    }
    n("zoom").onclick = () => E(!d);
    let g = n("expand");
    return (
      (g.hidden = !document.fullscreenEnabled),
      (g.onclick = async () => {
        try {
          await (document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen());
        } catch {
          g.hidden = !0;
        }
      }),
      (document.onfullscreenchange = () =>
        (g.ariaLabel = g.title =
          document.fullscreenElement ? "Exit full screen" : "Full screen")),
      new ResizeObserver(v).observe(R),
      {
        reset() {
          b(),
            E(!1),
            (R.scrollTop = 0),
            document.fullscreenElement &&
              document.exitFullscreen().catch(() => {});
        },
        show(r, a, c) {
          let s = i !== r;
          (i = r),
            w(r.includes(a) ? a : r[0]),
            s && (h = ""),
            v(),
            s && (R.scrollTop = 0),
            c &&
              (t[u].focus({ preventScroll: !0 }),
              d && t[u].scrollIntoView({ block: "nearest" })),
            l(r);
        },
        hide: b,
      }
    );
  }
  var {
      collection: Se,
      names: pe,
      labels: V,
      palette: Le,
      attributes: Ce,
      title: G,
      size: Ee,
      serial: Z,
      encode: de,
      decode: Me,
      rarity: ee,
      viewer: Ae,
      readSlot: Re,
      getJSON: ue,
      endpoint: he,
      modelHash: me,
    } = window.Bawk,
    x = document.documentElement.dataset,
    U = x.embedded === "yes" && parent !== window,
    { items: F, counts: fe } = Se(),
    T = F.map((e, o) => o + 1),
    H = new Map();
  for (let e of ["Classic", "Rare", "Legendary"])
    H.set(
      e,
      T.filter((o) => ee(F[o - 1]) === e),
    );
  pe.forEach((e, o) =>
    e.forEach((t, l) =>
      H.set(
        V[o] + " \xB7 " + t,
        T.filter((i) => F[i - 1][o] === l),
      ),
    ),
  );
  var ge = n("portrait"),
    D,
    P,
    m = 0,
    k = T,
    L = "",
    te = !1,
    I = se(F, oe),
    we = Ae(n("studio"), ge, n("matrix"), Be, {
      onView(e) {
        (n("inspect").textContent = e ? "View giraffe" : "View data"),
          m &&
            !U &&
            history.replaceState(
              history.state,
              "",
              "#n=" + m + (e ? "&view=data" : ""),
            );
      },
    });
  document
    .querySelector(".heading h1")
    .prepend(document.querySelector(".wordmark").cloneNode(!0));
  for (let e of document.querySelectorAll(".wordmark")) {
    let o = O(
      "",
      () => {
        (m = 0),
          I.reset(),
          B(""),
          document.querySelector("#wall .home").focus({ preventScroll: !0 });
      },
      "home",
    );
    (o.ariaLabel = o.title = "ChewMod \xB7 Show all 1,000 giraffes"),
      e.replaceWith(o),
      o.append(e);
  }
  async function Be(e) {
    if (
      (x.map
        ? ((P ??= await ue(x.map, x.digest)), (D ??= await ue(P.pin, P.digest)))
        : (D ??= await (await fetch(x.pins)).json()),
      D.model !== me)
    )
      throw Error("Wrong model.");
    return Re(e, D, P?.ids);
  }
  function ne(e = "", o = 0) {
    (L = H.has(e) ? e : ""),
      (k = H.get(L) || T),
      (n("detail").hidden = !0),
      (n("wall").hidden = !1),
      (n("filterline").hidden = !L),
      (n("filterline").firstElementChild.textContent = L),
      n("filter").setAttribute("aria-pressed", String(!!L)),
      (n("total").textContent = re(k.length) + " giraffes"),
      (document.title = "ChewMod \xB7 " + (L || "1,000 giraffes")),
      I.show(k, o || m, !!o);
  }
  function B(e) {
    U ||
      history.replaceState(
        null,
        "",
        location.pathname +
          location.search +
          (e ? "#" + new URLSearchParams({ filter: e }) : ""),
      ),
      ne(e);
  }
  function oe(e) {
    U || history.pushState({ collection: !0, filter: L }, "", "#n=" + e),
      j(e),
      n("back").focus({ preventScroll: !0 });
  }
  function j(e, o = !1, t) {
    m = e;
    let l = t || F[m - 1];
    I.hide(),
      (n("wall").hidden = !0),
      (n("detail").hidden = !1),
      window.scrollTo(0, 0),
      (document.title = G(m) + " · Herd"),
      (n("back").lastElementChild.textContent = L
        ? "Back to results"
        : "All giraffes"),
      (n("category").textContent = m
        ? "Fragment " + Z(m) + " / 1,000"
        : "Custom preview"),
      (n("serial").textContent = m ? "#" + Z(m) : "Custom"),
      (n("talk").textContent = "Chat with #" + Z(m)),
      (n("serial").closest("h1").ariaLabel = G(m)),
      (n("tier").textContent = ee(l)),
      (n("tier").hidden = !m),
      (n("tier").onclick = () => B(ee(l))),
      (document.querySelector("#detail [data-random]").disabled = k.length < 2),
      (document.querySelector(".pagers").hidden = !m || k.length < 2),
      (document.querySelector(".actions").hidden = !m),
      (ge.ariaLabel =
        G(m) +
        ". " +
        Object.values(Ce(l)).join(", ") +
        ". Drag or use the arrow keys to turn."),
      n("traits").replaceChildren(),
      l.forEach((i, u) => {
        let h = pe[u][i],
          d = V[u] + " \xB7 " + h,
          C = O("", () => B(d), "trait"),
          p = f("b", "", h);
        if (u === 0) {
          let v = f("i", "swatch");
          (v.style.background = Le[i]), p.prepend(v);
        }
        (C.title = "Show " + fe[u][i] + " giraffes with " + d),
          C.append(
            f("span", "dim", V[u]),
            p,
            f("span", "pct", ((fe[u][i] * 100) / Ee).toFixed(1) + "%"),
          ),
          n("traits").append(C);
      }),
      we.set(l, m, o && !!m);
  }
  function z(e) {
    !m ||
      k.length < 2 ||
      j(k[(k.indexOf(m) + e + k.length) % k.length], !n("matrix").hidden);
  }
  function be() {
    let e = new URLSearchParams(location.hash.slice(1)),
      o = Number(e.get("n")),
      t = Me(e.get("outfit"));
    if (T.includes(o) || t)
      if (((L = history.state?.filter || ""), (k = H.get(L) || T), t)) {
        let l = F.findIndex((i) => de(i) === de(t));
        j(l + 1, !1, t);
      } else j(o, e.get("view") === "data");
    else ne(e.get("filter"), te ? m : 0);
    te = !1;
  }
  n("back").onclick = () => {
    U
      ? ne(L, m)
      : history.state?.collection
        ? ((te = !0), history.back())
        : B("");
  };
  function ye(e) {
    if (U) return parent.postMessage({ bawk: "terminal", id: e }, "*");
    let o = x.chat ? he(x.chat) : x.preview;
    location.assign(e ? o + "?n=" + e + "&from=flock" : o);
  }
  for (let e of document.querySelectorAll("[data-home]"))
    e.onclick = () => ye(0);
  for (let e of document.querySelectorAll("[data-random]"))
    e.onclick = () => {
      let o = k.filter((l) => l !== m),
        t = o[Math.floor(Math.random() * o.length)] || k[0];
      n("detail").hidden ? oe(t) : j(t, !n("matrix").hidden);
    };
  n("inspect").onclick = () => we.view(n("matrix").hidden);
  n("talk").onclick = () => ye(m);
  n("prev").onclick = () => z(-1);
  n("next").onclick = () => z(1);
  n("clear").onclick = () => B("");
  n("filter").onclick = () => {
    I.hide();
    let { box: e, body: o } = _("Find a giraffe"),
      t = f("input"),
      l = O("Open", i, "action");
    (t.type = "search"),
      (t.inputMode = "numeric"),
      (t.maxLength = 5),
      (t.placeholder = "Number 1\u20131,000"),
      (t.ariaLabel = "Giraffe number");
    function i() {
      let p = Number(t.value.trim().replace(/^#/, ""));
      if (!T.includes(p)) {
        t.setCustomValidity("Enter a giraffe number from 1 to 1,000."),
          t.reportValidity();
        return;
      }
      e.close(), k.includes(p) || B(""), oe(p);
    }
    (t.oninput = () => t.setCustomValidity("")),
      (t.onkeydown = (p) => {
        p.key === "Enter" && (p.preventDefault(), i());
      });
    let u = f("div"),
      h = f("select");
    u.id = "presets";
    let d = (p) => {
      e.close(), B(p);
    };
    for (let p of [
      "Rare",
      "Legendary",
      "Eyes \xB7 Laser",
      "Headwear \xB7 Zcash cap",
      "Neck \xB7 Zcash pendant",
      "Pattern \xB7 Spiral",
      "Mouth \xB7 Wheat",
      "Earrings \xB7 Gold hoops",
    ])
      u.append(O(p.split(" \xB7 ").pop(), () => d(p)));
    (h.id = "trait"), h.add(new Option("All 1,000 giraffes", ""));
    for (let p of ["Edition", ...V]) {
      let v = f("optgroup");
      v.label = p;
      for (let [b, q] of H)
        ((p === "Edition" && !b.includes(" \xB7 ")) ||
          b.startsWith(p + " \xB7 ")) &&
          v.append(
            new Option(b.split(" \xB7 ").pop() + " (" + q.length + ")", b),
          );
      h.append(v);
    }
    (h.value = L), (h.onchange = () => d(h.value));
    let C = ie(t, l);
    (C.className = "search"),
      o.append(C, f("hr"), ae("Filter by trait", h), u),
      matchMedia("(pointer:fine)").matches && t.focus();
  };
  n("guide").onclick = () => {
    I.hide();
    let { body: e } = _("About ChewMod");
    e.append(
      f(
        "p",
        "",
        "Each of the 1,000 giraffes represents one verified fragment of the ChewMod language model. Its number, coat, accessories and model bytes stay together. Chat assembles all 1,000 fragments in your browser.",
      ),
      f(
        "p",
        "",
        "Drag a giraffe to turn it or tap to spin. Open the three dots to inspect its bytes or save a PNG. Choose Hide background for a transparent export. Select any trait to find matching giraffes. Click ChewMod to see all 1,000.",
      ),
      f("b", "", "396,704,640 bytes \xB7 Q4_K_M \xB7 SHA-256"),
      f("code", "dim", me),
      f(
        "p",
        "",
        "Open Archive in the terminal for the model specification, third-party credits and a downloadable offline edition of the Herd.",
      ),
    ),
      (x.parent || x.preview) &&
        e.append(
          O("Giraffe viewer", () => {
            if (U) return parent.postMessage({ bawk: "parent" }, "*");
            location.assign(
              x.parent
                ? he(x.parent) + "?home=" + x.chat
                : new URL("/parent", x.preview),
            );
          }),
        );
  };
  addEventListener("keydown", (e) => {
    if (
      !(
        document.querySelector("dialog[open]") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
    ) {
      if (!n("wall").hidden) {
        e.key === "/" && (e.preventDefault(), n("filter").click()),
          e.key === "Escape" && (I.hide(), L && B(""));
        return;
      }
      e.key === "Escape" && n("back").click(),
        e.key === "ArrowRight" && z(1),
        e.key === "ArrowLeft" && z(-1);
    }
  });
  addEventListener("popstate", be);
  be();
})();
