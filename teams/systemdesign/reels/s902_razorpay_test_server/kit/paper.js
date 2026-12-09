/* Paper kit runtime (seek-safe: one paused GSAP timeline, no tl.call, no Math.random, no real time). Every beat sits on a spoken word.
   const P = Paper({ handle: "@ai.learnvora" });  then build stops #p0..#pN, then P.finish().
   P.W(scene, "word", nth) = start time of a spoken caption word (Roman or Devanagari form; throws if missing).
   P.go(k, t) scrolls the sheet from the current stop to stop k.  P.stamp(host, text, x, y, rot, t, size, bg) is the one accent. */
window.Paper = function (opts) {
  opts = opts || {};
  const R = window.REEL.hi, CAPS = R.caps, ST = R.starts, TOT = R.total, ORDER = Object.keys(ST).filter((k) => k !== "end");
  const tl = gsap.timeline({ paused: true });
  const E = "power4.out", NS = "http://www.w3.org/2000/svg";
  const INK = "#1d1a16", INK2 = "#5b5247", VERM = "#c23b22", CARD = "#fbf8f2", HAIR = "rgba(29,26,22,0.12)";
  const clean = (s) => s.replace(/^[“"'(]+/, "").replace(/[,।?:!"“”.;)]+$/g, "").toLowerCase();
  const W = (sc, w, n) => { const m = CAPS.filter((c) => c.scene === sc && (clean(c.t) === w || (c.sp && clean(c.sp) === w)));
    if (!m.length) throw new Error(`word "${w}" not in scene ${sc}`); return (m[n || 0] || m[m.length - 1]).s; };
  const $ = (s) => document.querySelector(s);
  const mk = (cls, host, css, html) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css || {}); if (html !== undefined) d.innerHTML = html; host.appendChild(d); return d; };
  const px = (o) => { const r = {}; for (const k in o) r[k] = typeof o[k] === "number" && !["opacity", "zIndex", "fontWeight", "lineHeight"].includes(k) ? o[k] + "px" : o[k]; return r; };
  const svg = (host, x, y, w, h, inner) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("viewBox", `0 0 ${w} ${h}`);
    s.style.left = x + "px"; s.style.top = y + "px"; s.innerHTML = inner; host.appendChild(s); return s; };
  const hidden = (els) => { tl.set(els, { opacity: 0 }, 0); return els; };
  const show = (els, t, o = {}) => { hidden(els); tl.fromTo(els, { opacity: 0, y: o.y ?? 14 }, { opacity: 1, y: 0, duration: o.d ?? 0.6, ease: E, stagger: o.st ?? 0, immediateRender: false }, t); return els; };
  const hide = (els, t, d) => tl.to(els, { opacity: 0, duration: d ?? 0.35, ease: E, immediateRender: false }, t);
  const draw = (els, t, d) => { const list = els.length !== undefined ? [...els] : [els]; const ps = [...new Set(list.map((e) => e.ownerSVGElement).filter(Boolean))];
    if (ps.length) { tl.set(ps, { opacity: 0 }, 0); tl.set(ps, { opacity: 1 }, t); }
    tl.set(list, { strokeDashoffset: 1 }, 0); tl.fromTo(list, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d ?? 0.9, ease: E, immediateRender: false }, t); };
  const drawAll = (s, t, d) => draw(s.querySelectorAll(".dr"), t, d);
  const grow = (el, t, d) => { tl.set(el, { scaleX: 0 }, 0); tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: d ?? 0.8, ease: E, immediateRender: false }, t); };
  const stamp = (host, text, x, y, rot, t, size, bg) => { const s = mk("stamp", host, px({ left: x, top: y, fontSize: size || 54 }), text);
    if (bg) { s.style.background = "rgba(244,239,230,.94)"; s.style.mixBlendMode = "normal"; }
    gsap.set(s, { rotation: rot }); hidden(s); tl.fromTo(s, { opacity: 0, scale: 1.16 }, { opacity: 0.94, scale: 1, duration: 0.2, ease: E, immediateRender: false }, t); return s; };
  const lab = (host, text, x, y, cls, css) => mk("lab" + (cls ? " " + cls : ""), host, px(Object.assign({ left: x, top: y }, css || {})), text);
  const serif = (host, text, x, y, size, css) => mk("a serif", host, px(Object.assign({ left: x, top: y, fontSize: size }, css || {})), text);
  const mono = (host, text, x, y, size, css) => mk("a mono", host, px(Object.assign({ left: x, top: y, fontSize: size, color: INK }, css || {})), text);
  const S = (k) => document.getElementById("p" + k);
  const st = (w, c) => `fill="none" stroke="${c || INK}" stroke-width="${w || 4}" stroke-linecap="round" stroke-linejoin="round"`;
  const DR = `pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:0" class="dr"`;
  const padlock = (w, h, o = {}) => { const bw = w * 0.8, bx = (w - bw) / 2, by = h * 0.44, bh = h * 0.54, sr = w * 0.26, sx = w / 2, lift = o.open ? -h * 0.12 : 0;
    let s = `<path class="shk dr" pathLength="1" style="stroke-dasharray:1" d="M${sx - sr},${by} V${by - h * 0.14 + lift} A${sr},${sr} 0 0 1 ${sx + sr},${by - h * 0.14 + lift} V${by + (o.open ? -h * 0.1 : 0)}" ${st(o.sw, o.c)}/>`;
    s += `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${w * 0.07}" fill="${CARD}" stroke="${o.c || INK}" stroke-width="${o.sw || 4}"/>`;
    if (o.lattice) { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = bx + bw * 0.14 + i * bw * 0.18 + j * bw * 0.05, y = by + bh * 0.18 + j * bh * 0.21; if (x < bx + bw - 10) s += `<circle cx="${x}" cy="${y}" r="${Math.max(2.5, w * 0.014)}" fill="${o.c || INK}"/>`; } }
    else s += `<circle cx="${sx}" cy="${by + bh * 0.4}" r="${w * 0.05}" fill="${o.c || INK}"/><path d="M${sx},${by + bh * 0.42} V${by + bh * 0.68}" ${st(w * 0.035, o.c)}/>`;
    return s; };
  const envelope = (w, h) => `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="2" y="2" width="${w - 4}" height="${h - 4}" rx="8" fill="${CARD}" stroke="${INK}" stroke-width="4"/>
    <path class="flap dr" pathLength="1" style="stroke-dasharray:1" d="M4,6 L${w / 2},${h * 0.55} L${w - 4},6" ${st(4)}/>`;
  const key = (c) => `<circle cx="20" cy="22" r="15" ${st(4, c)}/><path d="M36,22 H94 M80,22 V36 M92,22 V34" ${st(4, c)}/>`;
  const server = (w, h, n) => { let s = ""; const rh = h / (n || 3); for (let i = 0; i < (n || 3); i++) s += `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="2" y="${2 + i * rh}" width="${w - 4}" height="${rh - 8}" rx="8" fill="${CARD}" stroke="${INK}" stroke-width="4"/><circle cx="${w - 30}" cy="${2 + i * rh + (rh - 8) / 2}" r="6" fill="${INK}"/><path d="M24,${2 + i * rh + (rh - 8) / 2} H${w * 0.45}" ${st(3, INK2)}/>`; return s; };
  const tick = (w) => `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M${w * 0.1},${w * 0.45} L${w * 0.38},${w * 0.72} L${w * 0.92},${w * 0.12}" ${st(Math.max(4, w * 0.1))}/>`;
  const cross = (w, c) => `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M${w * 0.15},${w * 0.15} L${w * 0.85},${w * 0.85} M${w * 0.85},${w * 0.15} L${w * 0.15},${w * 0.85}" ${st(Math.max(4, w * 0.1), c || VERM)}/>`;
  // a number that counts (seek-safe, text set from the tween's progress)
  const count = (el, from, to, t, d, fmt) => { const o = { v: from }; el.textContent = fmt(from); tl.fromTo(o, { v: from }, { v: to, duration: d, ease: E, immediateRender: false, onUpdate: () => { el.textContent = fmt(o.v); } }, t); };
  // many small elements moving between layouts ([x, y, opacity] per element), staggered in order
  const place = (spans, L) => spans.forEach((s, i) => { s.style.transform = `translate(${L[i][0]}px,${L[i][1]}px)`; s.style.opacity = L[i][2]; });
  const morph = (spans, A, B, t, dur, o = {}) => { const n = spans.length, spread = o.spread ?? 0.35, ez = o.ease || ((u) => 1 - Math.pow(1 - u, 5)), pr = { v: 0 };
    tl.fromTo(pr, { v: 0 }, { v: 1, duration: dur, ease: "none", immediateRender: false, onUpdate() {
      const v = pr.v; for (let i = 0; i < n; i++) { let u = (v - (i / Math.max(1, n - 1)) * spread) / (1 - spread); u = u < 0 ? 0 : u > 1 ? 1 : u; const e = ez(u), a = A[i], b = B[i], s = spans[i].style;
        s.transform = `translate(${a[0] + (b[0] - a[0]) * e}px,${a[1] + (b[1] - a[1]) * e}px)`; s.opacity = a[2] + (b[2] - a[2]) * e; } } }, t); };
  // the sheet: stops scroll up, the next one arrives from below
  $("#handle").textContent = opts.handle || "@ai.learnvora";
  tl.fromTo("#progfill", { scaleX: 0 }, { scaleX: 1, duration: TOT, ease: "none" }, 0);
  const stops = [...document.querySelectorAll(".stop")]; stops.forEach((s, i) => gsap.set(s, { y: i === 0 ? 0 : 1920 }));
  let cur = 0;
  const go = (k, t) => { const a = stops[cur], b = stops[k];
    tl.fromTo(a, { y: 0 }, { y: -1920, duration: 1.1, ease: E, immediateRender: false }, t);
    tl.fromTo(b, { y: 1920 }, { y: 0, duration: 1.1, ease: E, immediateRender: false }, t); cur = k; };
  const finish = () => {
    const capsEl = $("#caps"), groups = [];
    ORDER.forEach((sc) => { const ws = CAPS.filter((c) => c.scene === sc); let g = [], len = 0;
      ws.forEach((w) => { g.push(w); len += w.t.length + 1; if ((/[.?!।,:]["”]?$/.test(w.t) && w.e - g[0].s >= 0.5) || g.length >= 3 || len >= 18) { groups.push(g); g = []; len = 0; } });
      if (g.length) groups.push(g); });
    groups.forEach((g, gi) => { const el = mk("capline", capsEl);
      const nx = groups[gi + 1], t0 = Math.max(0, g[0].s - 0.05), t1 = nx ? Math.min(nx[0].s - 0.06, g[g.length - 1].e + 1.0) : g[g.length - 1].e + 0.6;
      tl.set(el, { opacity: 0 }, 0); tl.set(el, { opacity: 1 }, t0); tl.set(el, { opacity: 0 }, Math.max(t0 + 0.2, t1));
      g.forEach((w) => { const s = document.createElement("span"); s.textContent = w.t.replace(/^[“"']+/, "").replace(/[,.:;।"”]+$/, ""); el.appendChild(s);
        tl.set(s, { opacity: 0 }, 0); tl.fromTo(s, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.18, ease: E, immediateRender: false }, Math.max(0, w.s - 0.05)); }); });
    tl.set({}, {}, TOT);
    window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl; };
  return { tl, R, CAPS, ST, TOT, ORDER, E, INK, INK2, VERM, CARD, HAIR, W, $, mk, px, svg, hidden, show, hide, draw, drawAll, grow, stamp, lab, serif, mono, S, st, DR,
           padlock, envelope, key, server, tick, cross, count, place, morph, go, finish };
};
