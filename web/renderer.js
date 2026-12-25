var Bawk = (() => {
  var U0 = Object.defineProperty;
  var ct = Object.getOwnPropertyDescriptor;
  var st = Object.getOwnPropertyNames;
  var lt = Object.prototype.hasOwnProperty;
  var dt = (t, e) => {
      for (var o in e) U0(t, o, { get: e[o], enumerable: !0 });
    },
    ft = (t, e, o, i) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let s of st(e))
          !lt.call(t, s) &&
            s !== o &&
            U0(t, s, {
              get: () => e[s],
              enumerable: !(i = ct(e, s)) || i.enumerable,
            });
      return t;
    };
  var pt = (t) => ft(U0({}, "__esModule", { value: !0 }), t);
  var kt = {};
  dt(kt, {
    attributes: () => ut,
    bird: () => o0,
    capture: () => M0,
    check: () => y0,
    collection: () => mt,
    decode: () => q0,
    encode: () => B0,
    endpoint: () => w0,
    feathers: () => C0,
    getBytes: () => h0,
    getJSON: () => wt,
    labels: () => E0,
    lengthOf: () => c0,
    metadata: () => ht,
    modelHash: () => P0,
    modelSize: () => $0,
    names: () => p0,
    palette: () => f0,
    rarity: () => bt,
    readGroup: () => xt,
    readSlot: () => V0,
    serial: () => n0,
    size: () => vt,
    title: () => F0,
    unpack: () => j0,
    viewer: () => Z0,
    width: () => r0,
  });
  var vt = 1e3,
    E0 = ["Backdrop", "Coat", "Headwear", "Eyes", "Pattern", "Neck", "Mouth", "Earrings"],
    f0 = [
      "#faf9f5",
      "#d4d5da",
      "#f6c95d",
      "#e9a094",
      "#a8d2bf",
      "#a4addc",
      "#e3dbca",
      "#33343a",
      "#e47856",
      "#416599",
      "#2752b6",
      "#879271",
      "#d8c8b9",
      "#186759",
      "#9daebc",
      "#554999",
    ],
    C0 = [
      [271, 184, 30],
      [255, 219, 121],
      [178, 190, 203],
      [178, 110, 73],
      [76, 76, 88],
      [186, 208, 149],
      [238, 143, 145],
      [224, 230, 255],
      [101, 192, 208],
      [99, 137, 208],
    ],
    p0 = [
      [
        "Paper",
        "Fog",
        "Honey",
        "Coral",
        "Celadon",
        "Lilac",
        "Sand",
        "Night",
        "Paprika",
        "Marine",
        "Cobalt",
        "Olive",
        "Linen",
        "Pine",
        "Steel",
        "Iris",
      ],
      [
        "Marigold",
        "Sandstone",
        "Silver",
        "Cinnamon",
        "Charcoal",
        "Pistachio",
        "Flamingo",
        "Pearl",
        "Lagoon",
        "Denim",
      ],
      [
        "Bare",
        "Ball cap",
        "Beanie",
        "Bucket hat",
        "Top hat",
        "Crown",
        "Cowboy",
        "Halo",
        "Sailor",
        "Party cone",
        "Headphones",
        "Zcash cap",
      ],
      [
        "Sleepy",
        "Blackout",
        "Readers",
        "3D",
        "Cyclops",
        "Eye patch",
        "Pixel",
        "Rose",
        "Monocle",
        "Swim goggles",
        "Laser",
      ],
      [
        "Solid",
        "Contour",
        "Seigaiha",
        "Ribbon",
        "Guilloch\xE9",
        "Sunburst",
        "Spiral",
        "Checker",
        "Halftone",
        "Blocks",
        "Satin",
      ],
      [
        "Bare",
        "Gold chain",
        "Silver chain",
        "Pearls",
        "Bow tie",
        ,
        "Amber pendant",
        ,
        "Zcash pendant",
      ],
      ["Wheat", "Bare", "Clover", "Bubblegum", "Wildflower", "Lollipop", "Twig", "Straw"],
      ["Bare", "Gold hoops", "Pearl studs", "Jade drops", "Star", "Silver cuffs", "Twin hoops", "Amber studs"],
    ],
    n0 = (t) => String(t).padStart(4, "0"),
    F0 = (t) => (t ? "ChewMod #" + n0(t) : "ChewMod Custom"),
    B0 = (t) => t.map((e) => e.toString(16)).join("");
  function q0(t = "") {
    if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/.test(t)) return;
    if(t.length===6)t+="00";
    let e = [...t].map((o) => parseInt(o, 16));
    if (e.every((o, i) => p0[i][o])) return e;
  }
  var ut = (t) => Object.fromEntries(t.map((e, o) => [E0[o], p0[o][e]]));
  function ht(t, e) {
    return {
      name: F0(t),
      description: t
        ? "ChewMod giraffe, edition of 1,000."
        : "An independent ChewMod wardrobe study.",
      attributes: e.map((o, i) => ({ trait_type: E0[i], value: p0[i][o] })),
    };
  }
  var bt = (t) =>
    [4, 10].includes(t[4])
      ? "Legendary"
      : t[4] > 0 && t[4] < 4
        ? "Rare"
        : "Classic";
  function mt() {
    // Each serial has a stable, reproducible mouth and earring combination.
    function trait(index, salt) {
      let seed=Math.imul(index+salt,0x9e3779b1);
      seed=Math.imul(seed^(seed>>>16),0x7feb352d);
      seed=Math.imul(seed^(seed>>>15),0x846ca68b);
      return (seed^(seed>>>16))&7;
    }
    let t = gt.match(/.{6}/g).map((code,index)=>{
      const parts=q0(code);
      if(index){parts[6]=trait(index,71);parts[7]=trait(index,3017);}
      return parts;
    }),
      e = p0.map((o) => o.map(() => 0));
    for (let o of t) o.forEach((i, s) => e[s][i]++);
    return { items: t, counts: e };
  }
  var gt =
    "000000109100081700506001f3a10355101052200305528040800320450354950142297820b982c00204135163c4035140b110712104932700454002602100221903d00701707a31836100301704b31203739aa3a38003786001e9037440a101e0230220a103810a30600506009002c12700712a40208493001901b0a001234206b04093907653904a30904800013506604006711a40954600456103401300212052d02192826301348a32a7b00184b37020b970206070f0280108225290027040610220b77002a202118a30c4009010278863210418a502600102203358702100203600244893b18004926500b03263101101d3a30280260010b162757473269970a40101428a24904002108a2650229060b07010a803100771514550b5a00350b194212104d20168508383548a20842802628004b4986023320010b374004758410503529100806292209090734a20723470919104b08600000100202902a06003d02474811901006083571904853a2164a702b0a900d3b351d28683135078502371c80406f2000041619002a678c2322070606471806410250370910222100013210206925021b204716901e61206035920a0410340a100508001a2a10040378013a100a4956410a388c0a001445900f1a320500903149383a40600200201953001128058f0400361a10175005170500041a026213301d1a00371950254319032170362920441a00123b901855000e0220050a724952800204050914501222501d28004504168112082d0200040110071a200d0b22370a10220285362b854730091706600d38301f5230000776484330310b301711126b18873b0b670153001a11600e0180111470325b10112b37363070099110000342441909010b104d7708092010240a106606200d01902c0b001700504782100f03022543152a0a080983402e1270402207034926092b50090b20492530600b70289222083a501d08104f0040030368181079270610310530071690493870465050321a02054a250b2a550f30200d34900349202020881103801a0410000310009b790830624a0207252b053a1b100412001428190000002e2510370a088106902f5b563001021333100459571903151846001887662b06706e0a003250150904103213302430023110204000300130070e2290451400060227272820395810125a063006281e52028d12970101601197600206662f00401035002896093e0970343060041538804682213b100d0b18320528213650091260480220101399340a28645265010a182b3902173310107a70206b10104a504943704080003606100299163d1300043a078019520c03401104100f06052006703516890f4a000004191101404849161958902200123202006f09604b00101b00203200004611203c4070050b97002805880b000104420f73668048104610100b00002b2a604602796107880d07802802200131500702a40918404814001f3600040a70440a260d45003503a12c6910057980000150073aaa3a0a30027010020a001700002208300b12073000a1262b960830100527901702aa3219100311500e52200d0b172d41000203703c03a1870170090286280a001203203b2a501371300c0310380879420810011020163aa11200860904001833102523100709301932702012101441200014003950196d2ba13a08704c00004f2359370310415228424a300202103a8150405380010b002103a30b3a900b38100a0297160078325190321010362a902b9608049a100904758410a3080a101f1470342000230730290038300b281503400609101202403906800e78a3421a10429357210265211869400a003765773903090c86574906560223006408a36f10360910200902101501401508602d34801d02102203062c2a90223b980400a30d1b390c00970042350a29200723102008000842252908700118080e09502c31933900002b25473806000d2950422b990142204752003819102682103e17100d38038713700d06060133203127090b1b066338090f10963000762a34003472503892036205074d05001b3b45420190170080201a364c39103e2298820b59353a203f3873440310202080691a000878902143300140784623160108101206901922300933932910100c58602788701f22100903050712181b3b90092627354a202e0a28480b93010100041088181a30220610381060158036821950264a103a0b900002191421232100998a02401406604e36302244304f1b780982103d00200502104408001a00031970903680091005601f3956132300079b302003101707700a0465192210281b33410600489080347160640230020a902701000a35703101800922654d0b580530032b0095210400022a103504293f3249862906229010218100142306814200355973462810306a504190550e04903338402233283d60004410103a1390050b90223b031100976e00301d8220212b883901502c76404a10602638002d2320273607269b63360b79111305002650400029220200187a06051170150a57300610081610101003263a401b02158216802218800900502d02200d08502504088603102c10498056534c07304409201903402243068d25800e3210151b794273100c14902508063d46130b0000061390260190351310061a70380040020a202802701432600243401d06832044200c0030440b80293110020218160500025075322679860007089270220b03083450094180231a15040570420220494a37221b951711304750890402001508034b0440444090350480043350382b784032183503104b0310372b162d45503905133e5060490270268098010b901512104e1390310750043820120500240575274aaa0643003208163a29701450400651901a00901e23a21006090524701307702701aa0c2a403c4a502d23201300458b0200625370270aa21209202706702002578741a4310367223b082a0210050018383289681090312ba2110906163160010300171000000229450958091a102702791d04060910000911a22f00193308990135301618892500702483701568700d10901092584d02800f0ba2001b600422003e2900010b300039600d0b000b09803626100722251826962503a16248753403070520100e0b200402003421700d0460181820052a301994300008a10452093900700425591d0b802c43000d23380a0a702002064200092d27060c64a1261860673aa4160b662a00003516854810393239300112670b04254b20800908a13208184400003961803606101242700c05051518202c02900d20293b22002708a13908082994003439003a30900e0650202910202290087820211805870300404a012608498e0b000210760673902713153792406901900f0906020098823010331751171940060a16470000320a60352b180133201702000252868a1800201600440a012405800906803106700e01803803702406193e2088320897463395070b008852714613801999700013456093502600983880902800303119200950168903003f9b013486500120503150000a11002402103809700c3a102900801675301200600830011d96900d3a152b2a102c2a050170700200863048100431304504066b32201c2101328a900701002900580602101a29658203250408200030102400100e0810240401060950111a97095280250705240898050060390a80405b460a4a574243298219614041203043600e00074c08502727300734700002600112172c58501218700192110a20504122802729001601003c8629310110283688240367813a200106374502011816074906574240082603373c5b001201104501100116970502350b8600350321894340083465435269620b980a1a16016715050b002150300007701d6600140301190b101290261f00000150204b06980143200633901610403259900401506a4b01020650124a003121200902304330062d9a07021a304435304643002a14200165810010801518200d2430060b653b3b550228004610506641201110362626503a28314c47604a34068246870482003e5560020600450296480a00219890255a203190013580804f54702d17703a3a700b44900d0a70123150162a290b0120070800070a714654203102253108902c12003923503";
  var L0 = new TextEncoder(),
    x0 = (t) =>
      Array.from(new Uint8Array(t), (e) =>
        e.toString(16).padStart(2, "0"),
      ).join("");
  var I0 = async (t) =>
      x0(
        await crypto.subtle.digest(
          "SHA-256",
          typeof t == "string" ? L0.encode(t) : t,
        ),
      ),
    O0 = /^[0-9a-f]{64}i(?:0|[1-9]\d{0,8})$/;
  function u0(t) {
    let e = new Uint8Array(t.reduce((i, s) => i + s.length, 0)),
      o = 0;
    for (let i of t) e.set(i, o), (o += i.length);
    return e;
  }
  var N0 = new Uint32Array(256);
  for (let t = 0; t < 256; t++) {
    let e = t;
    for (let o = 0; o < 8; o++) e = (e >>> 1) ^ (e & 1 ? 3988292384 : 0);
    N0[t] = e;
  }
  function W0(t) {
    let e = -1;
    for (let o = 0; o < t.length; o++) e = (e >>> 8) ^ N0[(e ^ t[o]) & 255];
    return (e ^ -1) >>> 0;
  }
  var P0 = "d0fa030c5a40e70304429e14e5bf8f7a5980f26663afd87bae451fa5afa0a5c4",
    $0 = 396704640,
    r0 = 396705,
    c0 = (t) => Math.min(r0, $0 - t * r0),
    w0 = (t, e = !1) => {
      if (!O0.test(t)) throw Error("Invalid inscription ID.");
      return (e ? "/r/undelegated-content/" : "/content/") + t;
    };
  async function h0(t, e = 397e3, o) {
    let i = await fetch(t, {
      headers: o,
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(25e3),
    });
    if (!i.ok || (o && i.status !== 206))
      throw Error("Unavailable fragment (" + i.status + ").");
    return K0(i.body, e);
  }
  async function K0(t, e) {
    let o = [],
      i = 0,
      s = t.getReader();
    try {
      for (;;) {
        let { done: d, value: m } = await s.read();
        if (d) break;
        if ((i += m.length) > e)
          throw (
            (await s.cancel().catch(() => {}),
            Error("Unexpected fragment length."))
          );
        o.push(m);
      }
    } finally {
      s.releaseLock();
    }
    if (!i) throw Error("Empty fragment.");
    let p = new Uint8Array(i),
      b = 0;
    for (let d of o) p.set(d, b), (b += d.length);
    return p;
  }
  async function y0(t, e, o) {
    if (t.length !== o || (await I0(t)) !== e)
      throw Error("Fragment integrity check failed.");
    return t;
  }
  async function j0(t, e, o, i = !1) {
    let s = new DataView(t.buffer, t.byteOffset, t.length).getUint32(36),
      p = (i ? e.repair : e.pieces)[s];
    if (
      !p ||
      (o !== void 0 && o !== s) ||
      e.model !== P0 ||
      String.fromCharCode(...t.subarray(0, 4)) !== (i ? "PAR1" : "HAT2") ||
      x0(t.slice(4, 36)) !== P0 ||
      x0(t.slice(40, 72)) !== p ||
      (!i && e.sizes[s] !== t.length)
    )
      throw Error("Unexpected model or fragment.");
    let b = i
      ? t.subarray(72)
      : await K0(
          new Blob([t.subarray(72)])
            .stream()
            .pipeThrough(new DecompressionStream("deflate")),
          c0(s),
        );
    return (
      await y0(b, p, i ? r0 : c0(s)),
      { i: s, raw: b, hash: p, packed: t.length }
    );
  }
  async function V0(t, e, o) {
    if (!Number.isInteger(t) || t < 0 || t >= 1e3) throw Error("Unknown giraffe.");
    if (o) return j0(await h0(w0(o[t], !0)), e, t);
    let i = t * r0,
      s = c0(t),
      p = document.documentElement.dataset.weights;
    if (!p) throw Error("Missing fragment manifest.");
    let b = await h0(p, s, { Range: "bytes=" + i + "-" + (i + s - 1) });
    return {
      i: t,
      raw: await y0(b, e.pieces[t], s),
      hash: e.pieces[t],
      packed: e.sizes[t],
    };
  }
  async function xt(t, e, o, i) {
    if (!Number.isInteger(t) || t < 0 || t >= 32)
      throw Error("Unknown recovery group.");
    let s = t * 32,
      p = Math.min(32, 1e3 - s),
      b = [],
      d = [];
    for (let m = 0; m < p; m += 4)
      (
        await Promise.allSettled(
          Array.from({ length: Math.min(4, p - m) }, (w, u) =>
            V0(s + m + u, e, o),
          ),
        )
      ).forEach((w, u) => {
        w.status === "fulfilled" ? (b[m + u] = w.value.raw) : d.push(m + u);
      });
    if (d.length > 1)
      throw Error(
        "Cannot repair group " +
          (t + 1) +
          ". Missing giraffes " +
          d.map((m) => "#" + n0(s + m + 1)).join(", ") +
          ".",
      );
    if (d.length) {
      let A = (await j0(await h0(w0(i[t])), e, t, !0)).raw,
        w = s + d[0];
      for (let u of b) if (u) for (let C = 0; C < u.length; C++) A[C] ^= u[C];
      b[d[0]] = await y0(A.slice(0, c0(w)), e.pieces[w], c0(w));
    }
    return { chunks: b, repaired: d.map((m) => s + m) };
  }
  async function wt(t, e) {
    let o = await h0(w0(t));
    if ((await I0(o)) !== e) throw Error("Wrong manifest.");
    return JSON.parse(new TextDecoder().decode(o));
  }
  function X0(
    [t, e, o, i, , s],
    { form: p, add: b, face: d, unit: m, diff: A },
  ) {
    let { cos: w, sin: u, sqrt: C, PI: E } = Math,
      q = E * 2,
      D = [27, 26, 34],
      B = [250, 50, 29],
      x = [255, 251, 232],
      y = [283, 195, 45],
      T = [196, 211, 226],
      I = [34, 51, 90],
      S = [277, 123, 169],
      O = [55, 128, 257],
      R = [51, 156, 99],
      r = [119, 235, 239],
      P = [185, 112, 32],
      c = [15, 15, 19],
      U = [-1, 1],
      g = ([n, a, k], [l, h, v]) => [
        a * v - k * h,
        k * l - n * v,
        n * h - a * l,
      ],
      M = (n, a, k) => n.map((l, h) => l + a[h] * k),
      L = (n, a) => Array.from({ length: n }, (k, l) => a((q * l) / n, l));
    function f(n, a, k, l, h, v = h, H = h, j = 10) {
      p(
        n,
        j,
        [-0.999, -0.78, -0.42, 0, 0.42, 0.78, 0.999].map(($) => [
          k + $ * v,
          h * C(1 - $ * $),
          H * C(1 - $ * $),
          a,
          l,
        ]),
        0.34,
      );
    }
    function F(n, a, k, l = 0.032, h = 0) {
      let v = [-1, 1].map((N) =>
          a.map(([K, e0]) => b([K, e0, k + N * l + K * h])),
        ),
        [H, j] = v,
        $ = a.length;
      for (let N = 0; N < $; N++) {
        let K = (N + 1) % $;
        d(H[N], H[K], j[N], n, 1),
          d(H[K], j[K], j[N], n, 1),
          N > 0 &&
            N < $ - 1 &&
            (d(j[0], j[N], j[K], n, 1), d(H[0], H[K], H[N], n, 1));
      }
    }
    function Y(n, a, k, l, h, v, H = 0.03, j = 0) {
      F(
        n,
        [
          [a - h, k - v],
          [a + h, k - v],
          [a + h, k + v],
          [a - h, k + v],
        ],
        l,
        H,
        j,
      );
    }
    function V(n, a, k, l, h = 7, v = l) {
      let H = m(A(k, a)),
        j = m(g(H, Math.abs(H[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0])),
        $ = g(H, j),
        N = (z, t0) => L(h, (m0) => b(M(M(z, j, t0 * w(m0)), $, t0 * u(m0)))),
        K = N(a, l),
        e0 = N(k, v),
        v0 = b(a),
        b0 = b(k);
      for (let z = 0; z < h; z++) {
        let t0 = (z + 1) % h;
        d(K[z], K[t0], e0[z], n, 0.6),
          d(K[t0], e0[t0], e0[z], n, 0.6),
          d(v0, K[t0], K[z], n, 1),
          d(b0, e0[z], e0[t0], n, 1);
      }
    }
    function X(n, a, k, l = !1, h = 7) {
      for (let v = 0; v < a.length - (l ? 0 : 1); v++)
        V(n, a[v], a[(v + 1) % a.length], k, h);
    }
    function Z(n, a, k, l, h, v, H, j = 0, $ = 18) {
      X(
        n,
        L($, (N) => [a + w(N) * h, k + u(N) * v, l + w(N) * j]),
        H,
        !0,
        6,
      );
    }
    let Q = (n, a, k, l, h, v, H = 0.015) =>
        F(
          n,
          L(22, (j) => [a + h * w(j), k + v * u(j)]),
          l,
          H,
        ),
      J = (n, a, k, l, h) =>
        p(
          n,
          28,
          [
            [a - h, 0.01, 0.01],
            [a - h, k, l],
            [a + h, k, l],
            [a + h, 0.01, 0.01],
          ],
          0.65,
        );
    function W(n, a, k, l) {
      const arc=Array.from({length:11},(_,j)=>{
        const angle=.24*E+j*.152*E;
        return [n+.09*w(angle),a+.09*u(angle),k+.018];
      });
      X(l,arc,.022);
    }
    function _(n,a,k,l) {
      const bar=(u,v)=>V(D,[n+u[0]*l,a+u[1]*l,k],[n+v[0]*l,a+v[1]*l,k],l*.129,7);
      bar([-.74,.61],[.74,.61]);bar([.74,.61],[-.74,-.61]);bar([-.74,-.61],[.74,-.61]);
      bar([0,.61],[0,1]);bar([0,-.61],[0,-1]);
    }
    switch (o) {
      case 1:
      case 11: {
        let n = o === 11;
        p(
          n ? [253, 176, 32] : B,
          20,
          [
            [0.738, 0.665, 0.65],
            [0.94, 0.65, 0.61],
            [1.09, 0.58, 0.56],
            [1.225, 0.406, 0.41],
            [1.29, 0.204, 0.24],
            [1.3, 0.01, 0.01],
          ],
          0.43,
        ),
          p(
            n ? [34, 26, 20] : [214, 36, 23],
            24,
            [
              [0.692, 0.01, 0.01, 0, 0.663],
              [0.714, 0.728, 0.492, 0, 0.633],
              [0.774, 0.736, 0.485, 0, 0.607],
              [0.79, 0.001, 0.001, 0, 0.635],
            ],
            0.6,
          ),
          f(n ? O : [216, 39, 21], 0, 1.31, 0, 0.077, 0.055, 0.077),
          n ? _(0.01, 1.015, 0.635, 0.136) : W(0, 1.015, 0.607, x);
        for (let a of U) f(D, 0.43 * a, 0.953, 0.46, 0.036);
        break;
      }
      case 2:
        p(
          I,
          16,
          [
            [0.737, 0.694, 0.657],
            [0.999, 0.64, 0.614],
            [1.188, 0.503, 0.48],
            [1.324, 0.26, 0.275],
            [1.34, 0.004, 0.004],
          ],
          0.4,
        ),
          J(O, 0.83, 0.723, 0.677, 0.109),
          J(x, 0.857, 0.736, 0.69, 0.027),
          f(B, -0.045, 1.405, 0, 0.174, 0.15, 0.17);
        break;
      case 3:
        p(
          R,
          24,
          [
            [0.695, 0.018, 0.014],
            [0.676, 0.911, 0.876],
            [0.74, 0.919, 0.877],
            [0.9, 0.623, 0.594],
            [1.23, 0.574, 0.538],
            [1.249, 0.022, 0.02],
          ],
          0.7,
        ),
          J([18, 83, 61], 0.942, 0.637, 0.61, 0.051),
          Q(x, 0, 1.109, 0.6, 0.069, 0.068);
        break;
      case 4:
        J(D, 0.872, 0.803, 0.76, 0.05),
          p(
            c,
            16,
            [
              [0.84, 0.51, 0.501],
              [1.399, 0.585, 0.578],
              [1.43, 0.557, 0.556],
              [1.43, 0.01, 0.01],
            ],
            0.58,
          ),
          J([159, 33, 44], 1.005, 0.548, 0.534, 0.081);
        break;
      case 5: {
        p(
          y,
          14,
          [
            [0.824, 0.569, 0.556],
            [1.03, 0.628, 0.611],
          ],
          0.8,
        ),
          J(P, 0.846, 0.602, 0.582, 0.028);
        for (let n = 0; n < 7; n++) {
          let a = (n * q) / 7,
            k = ($) => [0.637 * u($), 1, 0.63 * w($)],
            l = 0.69 * u(a),
            h = 0.69 * w(a),
            v = b(k(a - E / 7)),
            H = b(k(a + E / 7)),
            j = b([l, 1.386, h]);
          d(v, H, j, y, 1), d(H, v, j, P, 1);
          for (let $ of [-1, 1])
            V(y, k(a + ($ * E) / 7), [l, 1.386, h], 0.016, 5);
          f(y, l, 1.38, h, 0.056),
            f(n % 2 ? r : B, l * 0.888, 0.946, h * 0.888, 0.066, 0.088, 0.066);
        }
        break;
      }
      case 6:
        p(
          [172, 94, 44],
          16,
          [
            [0.735, 0.637, 0.594],
            [0.98, 0.591, 0.55],
            [1.198, 0.585, 0.532],
            [1.289, 0.465, 0.427],
            [1.222, 0.19, 0.176],
            [1.197, 0.01, 0.01],
          ],
          0.64,
        ),
          J([93, 55, 26], 0.921, 0.632, 0.599, 0.06);
        for (let n of U)
          f([169, 92, 42], n * 0.743, 0.882, 0, 0.303, 0.099, 0.771);
        p(
          [190, 110, 53],
          18,
          [
            [0.697, 0.005, 0.005],
            [0.724, 1.02, 0.886],
            [0.799, 1.051, 0.901],
            [0.845, 0.717, 0.59],
          ],
          0.6,
        ),
          f(y, 0, 0.93, 0.603, 0.122, 0.087, 0.03);
        break;
      case 7:
        X(
          y,
          L(28, (n) => [
            0.67 * w(n),
            1.449 + 0.091 * w(n) + 0.061 * u(n),
            0.61 * u(n),
          ]),
          0.049,
          !0,
        );
        break;
      case 8:
        p(
          x,
          14,
          [
            [0.784, 0.652, 0.608],
            [1.078, 0.564, 0.535],
            [1.232, 0.365, 0.325],
            [1.271, 0.01, 0.008],
          ],
          0.63,
        ),
          p(
            x,
            20,
            [
              [0.755, 0.637, 0.633],
              [0.998, 0.741, 0.712],
              [1.008, 0.678, 0.629],
            ],
            0.49,
          ),
          J(I, 0.829, 0.692, 0.656, 0.038),
          f(O, 0, 1.256, 0, 0.096, 0.066, 0.096);
        break;
      case 9:
        p(
          S,
          11,
          [
            [0.849, 0.466, 0.447],
            [1.48, 0.01, 0.01, -0.112, 0],
          ],
          0.8,
        ),
          p(
            x,
            11,
            [
              [1.086, 0.315, 0.309, -0.041],
              [1.183, 0.241, 0.238, -0.061],
            ],
            0.67,
          ),
          f(y, -0.11, 1.493, 0, 0.106),
          J(B, 0.877, 0.493, 0.463, 0.055);
        break;
      case 10:
        X(
          D,
          Array.from({ length: 19 }, (n, a) => [
            0.928 * w((a * E) / 18),
            0.302 + 0.883 * u((a * E) / 18),
            -0.3,
          ]),
          0.076,
        );
        for (let n of U)
          f(c, 0.936 * n, 0.325, -0.097, 0.203, 0.349, 0.353),
            f(y, 1.042 * n, 0.325, -0.097, 0.168, 0.293, 0.291),
            f(D, 1.158 * n, 0.325, -0.097, 0.072, 0.176, 0.173);
    }
    if (i && i !== 10 && i !== 8 && i !== 5) {
      let n = [0, 0.696, 0.725, 0.704, 0.767, 0, 0.766, 0.73, 0, 0.738][i],
        a = [0, 0.72, 0.651, 0.735, 1, 0, 0.978, 0.868, 0, 0.84][i],
        k = i === 7 ? 0.196 : 0.246;
      X(
        i === 3 ? x : D,
        [
          [-k, 0.424, 0.915],
          [0, 0.463, 0.951],
          [k, 0.424, 0.915],
        ],
        0.032,
      );
      for (let l of U)
        X(
          i === 3 ? x : D,
          [
            [l * n, 0.399, a],
            [l * 0.936, 0.369, 0.225],
            [l * 0.89, 0.286, -0.12],
          ],
          0.029,
        );
    }
    for (let n of U) {
      let a = n * 0.469,
        k = -n * 0.143;
      switch (i) {
        case 1: {
          let h = [
            [0.18, 0.337],
            [0.287, 0.19],
            [0.622, 0.175],
            [0.762, 0.274],
            [0.821, 0.496],
            [0.745, 0.542],
            [0.227, 0.542],
            [0.149, 0.492],
          ].map(([v, H]) => [v * n, H]);
          n < 0 && h.reverse(), F(c, h, 1.053, 0.035, -n * 0.458);
          for (let v of [0, 0.072])
            V(
              [85, 92, 111],
              [a - 0.106 + v, 0.403, 1.097 - (a - 0.106 + v) * n * 0.458],
              [a - 0.043 + v, 0.493, 1.097 - (a - 0.043 + v) * n * 0.458],
              0.014,
              4,
            );
          break;
        }
        case 2:
          Z(D, a, 0.356, 0.805, 0.298, 0.254, 0.037, k);
          break;
        case 3:
          Y(x, a, 0.365, 1.062, 0.339, 0.224, 0.047, -n * 0.463),
            Y(n < 0 ? B : O, a, 0.365, 1.116, 0.27, 0.163, 0.017, -n * 0.463);
          break;
        case 4:
          n < 0 &&
            (Y(D, 0, 0.383, 0.997, 0.81, 0.154, 0.071),
            Y(r, 0, 0.39, 1.074, 0.74, 0.076, 0.014),
            Y(x, -0.349, 0.418, 1.091, 0.263, 0.012, 0.013));
          break;
        case 5:
          n < 0 &&
            (Q(D, a, 0.34, 0.818, 0.275, 0.236, 0.079),
            X(
              D,
              [
                [-0.888, 0.5, 0.419],
                [-0.505, 0.5, 0.803],
                [-0.194, 0.606, 0.791],
                [0.52, 0.816, 0.483],
              ],
              0.043,
            ));
          break;
        case 6:
          Y(c, a, 0.429, 0.993, 0.37, 0.106, 0.039),
            Y(c, a, 0.285, 0.993, 0.271, 0.067, 0.039);
          for (let l of [0, 1, 2])
            Y(
              x,
              a - 0.181 + l * 0.081,
              0.466 - l * 0.081,
              1.036,
              0.039,
              0.039,
              0.01,
            );
          break;
        case 7:
          Q([191, 33, 88], a, 0.359, 0.891, 0.297, 0.237, 0.046),
            Z(y, a, 0.359, 0.951, 0.304, 0.24, 0.021),
            V(S, [a - 0.181, 0.38, 0.947], [a - 0.119, 0.456, 0.947], 0.025);
          break;
        case 8:
          if (n > 0) {
            Z(y, a, 0.348, 0.823, 0.291, 0.268, 0.029, k);
            for (let l = 0; l < 10; l++)
              f(
                y,
                0.766 + 0.027 * u(l * 0.39),
                0.277 - l * 0.075,
                0.651 - 0.071 * u(l * 0.66),
                0.032,
              );
          }
          break;
        case 9:
          Q(O, a, 0.363, 0.837, 0.322, 0.257, 0.091),
            Q(r, a, 0.363, 0.932, 0.258, 0.198, 0.035),
            Z(x, a, 0.363, 0.957, 0.288, 0.234, 0.024),
            f(x, a - 0.071, 0.413, 0.97, 0.055, 0.038, 0.011);
      }
    }
    const collar = b([0,0,0],"collarStart");
    let G = (n) => [n, -0.466 + 0.506 * n * n, 0.984 * C(1 - n * n)];
    switch (s) {
      case 1:
      case 2:
      case 3:
      case 6:
      case 8:
        for (let n = -8; n <= 8; n++) {
          let a = u(n * 0.143),
            [k, l, h] = G(a);
          if (s === 3) {
            f(x, k, l, h, 0.083, 0.083, 0.083, 8);
            continue;
          }
          let v = s === 2 || s === 8 ? T : y,
            H = L(10, (j) => [
              k + 0.114 * w(j) * h,
              l + 0.102 * w(j) * a + (n % 2 ? 0.038 : 0.072) * u(j),
              h - 0.114 * w(j) * a + (n % 2 ? 0.061 : 0) * u(j),
            ]);
          X(v, H, 0.028, !0, 5);
        }
        s === 8 &&
          (Q(T, 0, -0.635, 1.015, 0.2, 0.2, 0.04),
          Q([255, 169, 27], 0, -0.635, 1.06, 0.17, 0.17),
          _(0.01, -0.634, 1.085, 0.122)),
          s === 6 &&
            (f(y, 0, -0.643, 1, 0.169, 0.219, 0.069),
            f(x, 0, -0.629, 1.052, 0.136, 0.179, 0.038),
            f([272, 157, 21], 0, -0.657, 1.09, 0.072, 0.085, 0.016));
        break;
      case 4:
        for (let n of U) {
          let a = [
            [n * 0.036, -0.362],
            [n * 0.326, -0.535],
            [n * 0.365, -0.469],
            [n * 0.348, -0.138],
          ];
          n < 0 && a.reverse(), F(B, a, 0.942, 0.075);
        }
        f([200, 34, 21], 0, -0.339, 1.026, 0.116, 0.113, 0.082);
        break;
    }
  }
  function _0(t, e, o, i = 0) {
    let s = new Uint32Array(t * t);
    if (!o) return s.fill(e);
    let p = e & 255,
      b = (e >> 8) & 255,
      d = (e >> 16) & 255,
      {
        sin: m,
        cos: A,
        abs: w,
        sqrt: u,
        atan2: C,
        min: E,
        max: q,
        PI: D,
      } = Math,
      B = (S) => E(1, q(0, S)),
      x = (i * 0.61803398875) % 1,
      y = p + b + d < 475 ? 1 : -1;
    function T(S) {
      let O = S < 0 ? 0 : S * 255,
        R = 1 - w(S);
      return (
        4278190080 |
        ((d * R + O) << 16) |
        ((b * R + O) << 8) |
        ((p * R + O) | 0)
      );
    }
    let I = (S, O, R) => {
      let r = w(S - Math.round(S)),
        P = t / R;
      return P < 1.7 ? O : B((O * 0.5 - r) * P + 0.5);
    };
    for (let S = 0; S < t; S++)
      for (let O = 0; O < t; O++) {
        let R = (O + 0.5) / t,
          r = (S + 0.5) / t,
          P = R - 0.5,
          c = r - 0.5,
          U = 0;
        if (o === 1) {
          let g = 5 * R + 2 * A(4 * r),
            M = 6 * r + 1.7 * m(5 * R),
            L = 10 * R + 8 * r,
            f = 5 * m(g) + 4 * A(M) + 1.5 * m(L),
            F = 25 * A(g) - 34 * m(M) * A(5 * R) + 15 * A(L),
            Y = -40 * A(g) * m(4 * r) - 24 * m(M) + 12 * A(L),
            V = q(1, u(F * F + Y * Y));
          U =
            y *
            (0.005 * f +
              0.26 * I(f, V * 0.002, V) +
              0.18 * I(f / 5, V * 7e-4, V / 5));
        } else if (o === 2) {
          let g = R * 5,
            M = r * 12,
            L = Math.floor(M),
            f = g - L * 0.5 - Math.round(g - L * 0.5),
            F = u(f * f + (((M - L - 2) * 5) / 12) ** 2);
          F > 5 / 6 &&
            (F = u((0.5 - w(f)) ** 2 + (((M - L - 1) * 5) / 12) ** 2)),
            (U = y * (0.29 * I(6 * F, 0.2, 30) + 0.045 * (1 - F)));
        } else if (o === 3) {
          let g = 2 * D * (0.72 * R + 0.34 * r),
            M = 9 * R - 3 * r,
            L = 18 * r + 4.9 * A(g) + 2.4 * m(M) + 2 * R,
            f = 2 - 22.17 * m(g) + 21.6 * A(M),
            F = 18 - 10.47 * m(g) - 7.2 * A(M);
          U =
            y *
            (0.28 *
              I(L, 0.38 + 0.28 * A(g * 2 + 4 * r), q(1, u(f * f + F * F))) -
              0.045);
        } else if (o === 4) {
          let g = C(c, P),
            M = u(P * P + c * c),
            L = M * 44 + 2.1 * A(14 * g + 9 * M) + 0.85 * m(22 * g - 7 * M),
            f = 0.5 + 0.5 * A(4 * g + 18 * M);
          U = -0.64 + 0.08 * f + (0.5 + 0.6 * f) * I(L, 0.18, 76);
        } else if (o === 5 || o === 6) {
          let g = C(c, P),
            M = u(P * P + c * c),
            f =
              (o === 5 ? 20 : 8) *
                (g / (2 * D) + (o === 6 ? M * (0.52 + x * 0.4) : 0)) +
              x;
          U =
            o === 5 ? 0.34 * I(f, 0.5, 8) : y * (0.31 * I(f, 0.47, 9) - 0.045);
        } else if (o === 7) {
          let g = 6 + 2 * Math.floor(x * 3);
          U = (((R * g) | 0) + ((r * g) | 0)) % 2 ? y * 0.18 : 0;
        } else if (o === 8) {
          let g = 14 + Math.floor(x * 8),
            M = 0.11 + 0.32 * r,
            L = u((((R * g) % 1) - 0.5) ** 2 + (((r * g) % 1) - 0.5) ** 2);
          U = y * 0.29 * B(((M - L) * t) / g + 0.5);
        } else if (o === 9) {
          let g = R * 5 + x,
            M = r * 4.33 + x,
            L = M + g * 0.5 - Math.floor(M + g * 0.5),
            f = M - g * 0.5 - Math.floor(M - g * 0.5);
          U = L + f < 1 ? 0.13 : L > f ? -0.15 : 0;
        } else {
          let g =
              R + 0.54 * r + 0.12 * m(6 * r + x * 5) + 0.06 * A(8 * R - 4 * r),
            M = 0.5 + 0.5 * A(11 * g + x * 6 + 1.8 * m(5 * r));
          U =
            -0.59 +
            0.53 * M +
            0.37 * M ** 5 +
            (0.08 + 0.28 * M) * I(78 * g, 0.34, 107);
        }
        s[S * t + O] = T(
          o === 4 ? -0.6 + 0.48 * (U + 0.6) : o <= 3 ? U * 0.48 : U,
        );
      }
    return s;
  }
  function G0(t, e, o, i, s, p, b, d) {
    if (!(o < 0 || b > 0.8))
      for (let m of [-1, 1]) {
        let A = Math.min(1, (0.8 * o - 0.48 * i * m) * 3) * (1 - b);
        if (A <= 0) continue;
        let w = o * 0.475 * m + i * 0.77,
          u = (0.5 + 0.305 * (s * w - p * 0.34)) * e,
          C = (0.589 - 0.022 * d - 0.305 * (p * w + s * 0.34)) * e,
          E = 0.125 * e;
        for (
          let q = Math.max(0, Math.floor(C - E));
          q < Math.min(e, C + E);
          q++
        )
          for (
            let D = Math.max(0, Math.floor(u - E));
            D < Math.min(e, u + E);
            D++
          ) {
            let B = (D + 0.5 - u) / E,
              x = (q + 0.5 - C) / E,
              y = B * B + x * x;
            if (y > 1) continue;
            let T =
                Math.max(0, 1 - Math.abs(x + B * 0.09) * 31) *
                (1 - Math.abs(B)),
              I =
                A *
                (Math.exp(-y * 6) * 0.84 + 1.6 * T + Math.exp(-y * 80) * 1.9),
              S = (q * e + D) * 4;
            if (!t[S + 3]) {
              (t[S + 3] = I * 255), t[S + 3] && (t[S] = 255);
              continue;
            }
            (t[S] += I * 336),
              (t[S + 1] =
                t[S + 1] * Math.max(0, 1 - I) + Math.max(0, I - 1.08) * 159),
              (t[S + 2] =
                t[S + 2] * Math.max(0, 1 - I) + Math.max(0, I - 1.15) * 133);
          }
      }
  }
  function o0(t, e = !1) {
    let { sin: o, cos: i, max: s, min: p, PI: b } = Math,
      d = [],
      m = [],
      A = C0[t[1]],
      w = A.map((c) => c * 0.945),
      u = [32, 29, 27],
      C = [244, 46, 27],
      E = [265, 162, 22],
      q = [232, 42, 24],
      D = (c, U) => d.push({ p: c, part: U, normal: [0, 0, 0] }) - 1,
      B = (c) => c.map((U) => U / (Math.hypot(...c) || 1)),
      x = (c, U) => c.map((g, M) => g - U[M]);
    function y(c, U, g, M, L) {
      let f = x(d[U].p, d[c].p),
        F = x(d[g].p, d[c].p),
        Y = B([
          f[1] * F[2] - f[2] * F[1],
          f[2] * F[0] - f[0] * F[2],
          f[0] * F[1] - f[1] * F[0],
        ]);
      for (let V of [c, U, g]) Y.forEach((X, Z) => (d[V].normal[Z] += X));
      m.push({ i: c, j: U, k: g, color: M, flat: L, n: Y });
    }
    function T(c, U, g, M = 0.3, L = "") {
      let f;
      g.forEach(([F, Y, V, X = 0, Z = 0], Q) => {
        let J = Array.from({ length: U }, (W, _) => {
          let G = ((_ + (Q % 2) * 0.37) * 2 * b) / U,
            n = Y * o(G);
          return D(
            [X + n, F, Z + V * i(G) - (L === "eye" ? 1.15 * X * n : 0)],
            L,
          );
        });
        f &&
          J.forEach((W, _) => {
            let G = (_ + 1) % U;
            Q % 2
              ? (y(f[_], f[G], W, c, M), y(W, f[G], J[G], c, M))
              : (y(f[_], f[G], J[G], c, M), y(f[_], J[G], W, c, M));
          }),
          (f = J);
      });
    }
    sculptGiraffe(t, {form:T, add:D, face:y, coat:A, ink:u, vertices:d});
    X0(t, { form:T, face:y, add:D, unit:B, diff:x });
    let neck=false;
    for(const v of d){
      if(v.part==="collarStart") neck=true;
      if(neck){
        const [x,y,z]=v.p;
        v.p=[.22+.525*x, -.87+.65*y, -.245+.57*z];
      }
    }
    for (let c of d) c.normal = B(c.normal);
    let I,
      S,
      O,
      R = parseInt(f0[t[0]].slice(1), 16),
      r = (255 << 24) | ((R & 255) << 16) | (R & 65280) | (R >>> 16);
    function P(c, U = -0.255, g = 0, M = 0.058, L = 0, f = 0) {
      let F = g * c,
        Y = s(0.6, c / 620);
      S?.length !== c * c &&
        ((I = new Uint8ClampedArray(c * c * 4)),
        (S = new Float32Array(c * c)),
        (O = _0(
          c,
          e ? 0 : r,
          e ? 0 : t[4],
          t.reduce((W, _) => W * 16 + _, 0),
        ))),
        S.fill(-5),
        new Uint32Array(I.buffer).set(O);
      let V = i(U),
        X = o(U),
        Z = i(M),
        Q = o(M),
        J = ([W, _, G]) =>
          0.27 * (V * W + X * G) + 0.55 * _ + 0.795 * (V * G - X * W);
      for (let W of d) {
        let [_, G, n] = W.p,
          a =
            W.part === "eye"
              ? 0.34 + (G - 0.34) * (1 - 0.91 * L)
              : G -
                f *
                  (W.part === "jaw" ? 0.066 : W.part === "wattle" ? 0.108 : 0);
        (W.x = c * (0.5 + 0.305 * (Z * (V * _ + X * n) - Q * a))),
          (W.y =
            c * (0.503 - 0.018 * f - 0.305 * (Q * (V * _ + X * n) + Z * a))),
          (W.z = V * n - X * _),
          (W.l = J(W.normal));
      }
      for (let { i: W, j: _, k: G, color: n, flat: a, n: k } of m) {
        let l = d[W],
          h = d[_],
          v = d[G],
          H = h.x - l.x,
          j = h.y - l.y,
          $ = v.x - l.x,
          N = v.y - l.y,
          K = H * N - $ * j;
        if (K >= 0) continue;
        let e0 = s(0, Math.ceil(p(l.x, h.x, v.x))),
          v0 = p(c - 1, s(l.x, h.x, v.x)),
          b0 = s(0, Math.ceil(p(l.y, h.y, v.y))),
          z = p(c - 1, s(l.y, h.y, v.y)),
          t0 = b0 < F,
          m0 = t0 ? -K / Math.hypot($, N) : 0,
          z0 = t0 ? -K / Math.hypot(H, j) : 0,
          tt = t0 ? -K / Math.hypot(H - $, j - N) : 0,
          et = a * J(k),
          [nt, ot, at] = n;
        for (let i0 = b0; i0 <= z; i0++)
          for (let s0 = e0; s0 <= v0; s0++) {
            let l0 = ((s0 - l.x) * N - (i0 - l.y) * $) / K,
              d0 = (H * (i0 - l.y) - j * (s0 - l.x)) / K,
              g0 = 1 - l0 - d0;
            if (p(l0, d0, g0) < -1e-7) continue;
            let D0 = l.z * g0 + h.z * l0 + v.z * d0,
              A0 = i0 * c + s0;
            if (S[A0] > D0) continue;
            S[A0] = D0;
            let T0 = et + (1 - a) * (l.l * g0 + h.l * l0 + v.l * d0),
              S0 = 0.62 + 0.39 * T0,
              a0 = A0 * 4;
            if (((I[a0 + 3] = 255), i0 < F)) {
              let rt = p(l0 * m0, d0 * z0, g0 * tt),
                it = n === u ? 0 : p(1, s(0, rt - Y + 0.5));
              I[a0] = I[a0 + 1] = I[a0 + 2] = 16 + it * (199 + 39 * T0);
              continue;
            }
            (I[a0] = nt * S0), (I[a0 + 1] = ot * S0), (I[a0 + 2] = at * S0);
          }
      }
      return t[3] === 10 && !g && G0(I, c, V, X, Z, Q, L, f), I;
    }
    return P;
  }
  var k0 = (t) => {
      let e = new DataView(new ArrayBuffer(4));
      return e.setUint32(0, t), new Uint8Array(e.buffer);
    },
    R0 = (t, e = new Uint8Array()) => {
      let o = u0([L0.encode(t), e]);
      return u0([k0(e.length), o, k0(W0(o))]);
    };
  async function Y0(t, e, o = !1) {
    if (!Number.isInteger(e) || e < 1 || e * e * 4 !== t.length)
      throw Error("Invalid portrait dimensions.");
    let i = new Uint8Array((e * (o ? 4 : 3) + 1) * e),
      s = 0,
      p = 0;
    for (let m = 0; m < e; m++) {
      i[p++] = 1;
      let A = 0,
        w = 0,
        u = 0,
        C = 0;
      for (let E = 0; E < e; E++)
        if (
          ((i[p++] = t[s] - A),
          (A = t[s++]),
          (i[p++] = t[s] - w),
          (w = t[s++]),
          (i[p++] = t[s] - u),
          (u = t[s++]),
          o)
        )
          (i[p++] = t[s] - C), (C = t[s++]);
        else if (t[s++] !== 255) throw Error("Portrait must be opaque.");
    }
    let b = new Blob([i])
        .stream()
        .pipeThrough(new CompressionStream("deflate")),
      d = new Uint8Array(await new Response(b).arrayBuffer());
    return u0([
      Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
      R0("IHDR", u0([k0(e), k0(e), Uint8Array.of(8, o ? 6 : 2, 0, 0, 0)])),
      R0("IDAT", d),
      R0("IEND"),
    ]);
  }
  function M0(t, e = !1) {
    if (!e) return Y0(o0(t)(1024), 1024);
    let i = o0(t, !0)(1024 * 2),
      s = new Uint8ClampedArray(1024 * 1024 * 4),
      p = 1024 * 8;
    for (let b = 0, d = 0; b < s.length; b += 4, d += 8) {
      b && b % (1024 * 4) === 0 && (d += p);
      let m = i[d + 3],
        A = i[d + 7],
        w = i[d + p + 3],
        u = i[d + p + 7],
        C = m + A + w + u;
      if (C) {
        s[b + 3] = C / 4;
        for (let E = 0; E < 3; E++) {
          let q = d + E;
          s[b + E] =
            (m * i[q] + A * i[q + 4] + w * i[q + p] + u * i[q + p + 4]) / C;
        }
      }
    }
    return Y0(s, 1024, !0);
  }
  function J0(t, { i: e, raw: o, hash: i, packed: s }) {
    let p = e * r0,
      b = 740,
      d = Math.ceil(o.length / b),
      m = (y) => y.toLocaleString("en-US");
    t.innerHTML = `<style>
 .matrix{box-sizing:border-box;position:absolute;inset:0;display:grid;grid-template-rows:max(44px,10%) minmax(0,1fr) auto;background:#111;color:#fff;container-type:inline-size;text-align:left}
 .matrix[hidden]{display:none}
 .matrix>*{min-width:0;margin:0;font:clamp(10px,2.45cqw,16px)/1.3 var(--mono,monospace)}
 .matrix .line{display:flex;align-items:center;justify-content:space-between;gap:6px}
 .matrix>.line{padding:0 3.8%;justify-content:start;gap:4%}
 .matrix span{color:#bcbcbc}
 .matrix .map{position:relative;min-height:0;cursor:crosshair;touch-action:none}
 .matrix canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
 .matrix canvas:focus-visible{outline:1px solid white;outline-offset:-1px}
 .matrix .readout{padding:3.1% 3.8%;display:grid;gap:1.6cqw}
 .matrix code{font:inherit;font-size:clamp(9px,2.23cqw,15px);color:#bbb;word-break:break-all;white-space:normal;user-select:all}
 .matrix i{position:absolute;transform:translate(-50%,-50%);width:14px;height:14px;border:2px solid #fff;box-shadow:0 0 0 1px #111,inset 0 0 0 1px #111;pointer-events:none}
 @container(max-width:260px){.matrix code,.matrix .count{display:none}}
 </style><div class="line">ChewMod #${n0(e + 1)} <span class="count">${m(o.length)} bytes</span></div>
 <div class="map"><canvas width="${b}" height="${d}" tabindex="0" aria-label="Model bytes. Tap or use the arrow keys to inspect a byte."></canvas><i hidden></i></div>
 <div class="readout"><div class="line"><output></output><span>SHA-256 verified</span></div><code title="${m(s)} bytes packed">${i}</code></div>`;
    let A = t.querySelector(".map"),
      w = A.firstChild,
      u = A.lastChild,
      C = w.getContext("2d"),
      E = C.createImageData(b, d),
      q = new Uint32Array(E.data.buffer);
    o.forEach((y, T) => (q[T] = 4278190080 + y * 65793)),
      C.putImageData(E, 0, 0);
    let D = t.querySelector("output"),
      B = 0;
    function x(y, T = !0) {
      (B = Math.max(0, Math.min(o.length - 1, y))),
        (u.hidden = !T),
        (u.style.left = (((B % b) + 0.5) * 100) / b + "%"),
        (u.style.top = ((Math.floor(B / b) + 0.5) * 100) / d + "%"),
        (D.textContent =
          "Byte " +
          m(p + B) +
          " \xB7 0x" +
          o[B].toString(16).padStart(2, "0").toUpperCase());
    }
    (A.onpointerdown = A.onpointermove =
      (y) => {
        let T = w.getBoundingClientRect(),
          I = Math.floor(((y.clientX - T.left) * b) / T.width),
          S = Math.floor(((y.clientY - T.top) * d) / T.height);
        x(Math.min(b - 1, Math.max(0, I)) + S * b);
      }),
      (w.onkeydown = (y) => {
        let T = {
          ArrowLeft: -1,
          ArrowRight: 1,
          ArrowUp: -b,
          ArrowDown: b,
          Home: -B,
          End: o.length,
        }[y.key];
        T !== void 0 && (y.preventDefault(), y.stopPropagation(), x(B + T));
      }),
      x(0, !1);
  }
  var Q0 = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
  function yt(t, e = "", o = "") {
    let i = document.createElement(t);
    return e && (i.className = e), o !== "" && (i.textContent = o), i;
  }
  function H0(t, e, o = "application/octet-stream") {
    let i = URL.createObjectURL(
        t instanceof Blob ? t : new Blob([t], { type: o }),
      ),
      s = yt("a");
    (s.href = i),
      (s.download = e),
      s.click(),
      setTimeout(() => URL.revokeObjectURL(i), 3e4);
  }
  function Z0(t, e, o, i, s = {}) {
    let p = e.getContext("2d"),
      b,
      d,
      m,
      A = !1,
      w = !1,
      u = -0.22,
      C,
      E,
      q = 0,
      D,
      B = document.createElement("button"),
      x = document.createElement("div");
    t.classList.add("artwork"),
      (B.id = "more"),
      (B.ariaLabel = "Artwork options"),
      (B.ariaExpanded = "false"),
      B.setAttribute("aria-controls", "options"),
      (x.id = "options"),
      (x.hidden = !0),
      t.insertAdjacentHTML(
        "beforeend",
        `<style>
 .artwork #more{position:absolute;right:1.6%;top:1.6%;width:44px;height:44px;min-height:0;display:grid;place-content:center;background:none;color:#111;border:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;transition:opacity .16s}
 .artwork #more:before{content:'';display:block;width:4px;height:4px;background:currentColor;border-radius:50%;box-shadow:-8px 0,8px 0}
 .artwork #more.light{color:#fff}
 .artwork .cutout{background:repeating-conic-gradient(#f2f2f2 0 25%,white 0 50%) 0/24px 24px}
 #options{position:absolute;top:calc(1.6% + 46px);right:2.5%;max-height:calc(96% - 46px);max-width:95%;overflow:auto;overscroll-behavior:contain;min-width:min(188px,94%);padding:5px;border:1px solid #0002;border-radius:12px;background:white;box-shadow:0 5px 22px #0002;text-align:left}
 #options button{display:flex;width:100%;justify-content:flex-start;align-items:center;gap:12px;min-height:39px;padding:0 12px;white-space:nowrap;background:none;border:none;border-radius:7px;color:#111;font:13px var(--mono,monospace);cursor:pointer}
 #options svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
 #options button:hover,#options button:focus-visible{background:#eee;outline:none}
 #options button:disabled{opacity:.45;cursor:wait}
 @media(pointer:coarse){#options button{min-height:44px}}
 </style>`,
      ),
      t.append(B, x);
    function y(r = !1) {
      (x.hidden = !0),
        (B.ariaExpanded = "false"),
        r && B.focus({ preventScroll: !0 });
    }
    function T() {
      x.replaceChildren();
      let r = (c, U, g, M) => {
          let L = document.createElement("button");
          (L.id = c),
            (L.disabled = !M),
            (L.innerHTML =
              '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
              g +
              '"/></svg>' +
              U),
            (L.onclick = () => {
              y(!0), M();
            }),
            x.append(L);
        },
        P = "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5";
      o.hidden
        ? (m &&
            r(
              "data",
              "View data",
              "M3 9h18M3 15h18M9 3v18M15 3v18M3 3h18v18H3z",
              () => R(!0),
            ),
          r("spin", "Spin", "M5 5 3 10l5-1M3 10C6 4 22 5 22 12s-17 8-20 2", O),
          r(
            "wire",
            A ? "Solid view" : "Wireframe",
            "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",
            () => {
              (A = !A), S();
            },
          ),
          r(
            "background",
            w ? "Show background" : "Hide background",
            "M3 3h18v18H3zM3 12h18M12 3v18M3 7l4-4m-4 9 9-9m0 18 9-9m-4 9 4-4",
            () => {
              (w = !w), (b = o0(d, w)), R(!1);
            },
          ),
          r("png", w ? "Save transparent PNG" : "Save PNG", P, async () => {
            let c =
              "chewmod-" +
              (m ? n0(m) : B0(d)) +
              (w ? "-transparent" : "") +
              ".png";
            H0(await M0(d, w), c, "image/png");
          }))
        : (r(
            "art",
            "View giraffe",
            "M4 4h16v16H4zM4 17l6-6 5 5 2-2 3 3M15 8h1",
            () => R(!1),
          ),
          r(
            "bytes",
            "Save bytes",
            P,
            D && (() => H0(D.raw, "chewmod-" + n0(m) + ".gguf.part")),
          )),
        (x.hidden = !1),
        (B.ariaExpanded = "true"),
        (x.scrollTop = 0);
    }
    B.onclick = () => (x.hidden ? T() : y());
    let I = (r) => {
      !x.hidden && r.target !== B && !x.contains(r.target) && y();
    };
    document.addEventListener("pointerdown", I),
      document.addEventListener("focusin", I),
      t.addEventListener("keydown", (r) => {
        if (
          !x.hidden &&
          (r.key === "Escape" && (r.stopPropagation(), y(!0)),
          r.key === "ArrowDown" || r.key === "ArrowUp")
        ) {
          r.preventDefault();
          let P = [...x.querySelectorAll("button:enabled")],
            c = P.indexOf(r.target);
          P[
            (c + (r.key === "ArrowDown" ? 1 : c < 0 ? 0 : -1) + P.length) %
              P.length
          ].focus();
        }
      });
    function S(r = 1e3, P = 0) {
      e.width !== r && (e.width = e.height = r),
        p.putImageData(new ImageData(b(r, u, A ? 1 : P), r, r), 0, 0);
    }
    function O() {
      if ((cancelAnimationFrame(E), Q0.matches)) {
        (u += Math.PI / 4), S();
        return;
      }
      let r = performance.now(),
        P = u;
      function c(U) {
        let g = Math.max(0, (U - r) / 1400);
        if (g >= 1) {
          (u = P), S();
          return;
        }
        (u = P + Math.PI * (1 - Math.cos(Math.PI * g))),
          S(402, Math.sin(g * Math.PI)),
          (E = requestAnimationFrame(c));
      }
      E = requestAnimationFrame(c);
    }
    (e.onpointerdown = (r) => {
      r.button !== 0 ||
        !r.isPrimary ||
        (cancelAnimationFrame(E),
        (C = [r.clientX, u, r.pointerId]),
        e.setPointerCapture(r.pointerId));
    }),
      (e.onpointermove = (r) => {
        !C ||
          C[2] !== r.pointerId ||
          ((u = C[1] + ((r.clientX - C[0]) * 5) / e.clientWidth),
          cancelAnimationFrame(E),
          (E = requestAnimationFrame(() => S(504))));
      }),
      (e.onpointerup = (r) => {
        if (C?.[2] !== r.pointerId) return;
        let P = Math.abs(r.clientX - C[0]) < 4;
        (C = null), cancelAnimationFrame(E), P ? O() : S();
      }),
      (e.onpointercancel = () => {
        (C = null), cancelAnimationFrame(E), S();
      }),
      (e.onkeydown = (r) => {
        r.key === "Enter" || r.key === " "
          ? (r.preventDefault(), O())
          : ["ArrowLeft", "ArrowRight"].includes(r.key) &&
            (r.preventDefault(),
            r.stopPropagation(),
            cancelAnimationFrame(E),
            (u += ((r.key === "ArrowRight" ? 1 : -1) * Math.PI) / 10),
            S());
      });
    async function R(r) {
      y();
      let P = ++q;
      if (
        (cancelAnimationFrame(E),
        (o.hidden = !r),
        (e.hidden = r),
        e.classList.toggle("cutout", w),
        B.classList.toggle(
          "light",
          r || (!w && [7, 9, 10, 13, 15].includes(d[0])),
        ),
        s.onView?.(r),
        o.replaceChildren(),
        !r)
      ) {
        S();
        return;
      }
      o.textContent = "Checking fragment\u2026";
      try {
        let c = D || (await i(m - 1));
        if (P !== q) return;
        (D = c), J0(o, D), x.hidden || T();
      } catch (c) {
        P === q &&
          (o.textContent = "Cannot verify this fragment. " + c.message);
      }
    }
    return {
      view: R,
      set(r, P, c = !1) {
        (m = P),
          (d = r),
          (b = o0(r)),
          (D = C = null),
          (u = -0.22),
          (A = w = !1),
          (t.style.background = f0[r[0]]),
          R(c);
      },
    };
  }
  return pt(kt);
})();
