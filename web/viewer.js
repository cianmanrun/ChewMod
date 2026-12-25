(() => {
  const { collection: g, bird: y, palette: M, title: k, size: a } = Bawk,
    c = document.querySelector("canvas"),
    x = c.getContext("2d"),
    q = g().items;
  let t = Number(location.hash.slice(1)),
    r;
  (!Number.isInteger(t) || t < 1 || t > a) && (t = 1);
  function f() {
    cancelAnimationFrame(r);
    const e = q[t - 1];
    (document.body.style.background = M[e[0]]),
      (document.querySelector("b").textContent =
        document.title =
        c.ariaLabel =
          k(t));
    const m = y(e);
    function n(u = -0.22, i = 0, o = 960) {
      c.width !== o && (c.width = c.height = o),
        x.putImageData(new ImageData(m(o, u, i), o, o), 0, 0);
    }
    n(),
      (c.onclick = () => {
        if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
        cancelAnimationFrame(r);
        const u = performance.now();
        function i(o) {
          const d = Math.max(0, (o - u) / 1450);
          if (d >= 1) {
            n();
            return;
          }
          n(
            -0.22 + Math.PI * (1 - Math.cos(d * Math.PI)),
            Math.sin(d * Math.PI),
            420,
          ),
            (r = requestAnimationFrame(i));
        }
        r = requestAnimationFrame(i);
      });
  }
  const s = document.querySelector("nav");
  function l(e) {
    t !== e && ((t = e), history.replaceState(null, "", "#" + t), f());
  }
  const [I, v] = s.querySelectorAll("button");
  I.onclick = () => l(((t + a - 2) % a) + 1);
  v.onclick = () => l((t % a) + 1);
  function h(e, m) {
    const n = document.createElement("button");
    return (
      (n.textContent = e),
      (n.style.cssText = "width:auto;font-size:12px;padding:0 10px"),
      (n.onclick = m),
      n
    );
  }
  const b = new URLSearchParams(location.search),
    p = b.get("home");
  b.has("picker") && self !== parent
    ? s.prepend(
        h("Home", () => parent.postMessage({ bawk: "terminal", id: 0 }, "*")),
      )
    : /^[a-f0-9]{64}i(0|[1-9]\d{0,8})$/.test(p) &&
      s.prepend(h("Home", () => location.assign(Bawk.endpoint(p))));
  s.append(
    h("Random", () => l(((t + Math.floor(Math.random() * (a - 1))) % a) + 1)),
  );
  addEventListener("hashchange", () => {
    const e = Number(location.hash.slice(1));
    Number.isInteger(e) && e >= 1 && e <= a && l(e);
  });
  f();
})();
