/* Look kit: the paper kit's runtime with six looks (owner 2026-12-09: "all look looks good, use as per topic").
   const P = Look({ look: "blueprint", handle: "@systemdesign.learnvora", date: "9 December 2026" });  build stops #p0..#pN, then P.finish().
   Looks: paper | blueprint | newsprint | swiss | riso | notebook. Same helpers as Paper(): W, go, show, hide, draw, drawAll, grow, stamp, lab, serif, mono, svg,
   padlock, envelope, key, server, tick, cross, count, place, morph. Extra: P.T (the look), P.a(alpha) = ink with alpha, P.tone(role) = the look's fill for a shaded area.
   Seek-safe: one paused GSAP timeline, no tl.call, no Math.random, no real time. index.html needs only gsap, data.js and kit/look.js (the kit injects its CSS).
   Built on the principles of unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. Fonts: OFL / Apache 2.0, files in fonts/ (setup_look.py copies them). */
window.Look = function (opts) {
  opts = opts || {};
  const FF = (fam, file, w) => `@font-face { font-family: "${fam}"; src: url("fonts/${file}"); font-weight: ${w || "100 900"}; }`;
  // every look maps the three role families the reels use (Instrument Serif = head, IBM Plex Mono = mono, IBM Plex Sans = body) to its own files
  const LOOKS = {
    dark: { paper: "#0c0d11", card: "#181a21", ink: "#f4f0e7", rgb: "244,240,231", ink2: "#b7b2a6", muted: "#817d74", accent: "#ff3b2f", grain: 0.22,
      fonts: [FF("Instrument Serif", "BarlowCondensed-ExtraBold.woff2"), FF("IBM Plex Mono", "JetBrainsMono.ttf"), FF("IBM Plex Sans", "inter-600.woff2", "100 900")],
      head: "font-weight:800; text-transform: uppercase; letter-spacing:-.005em;", headScale: 1, lab: "font: 600 34px/1.2 'IBM Plex Sans', sans-serif;", labScale: 1, cap: "font: 600 60px/1.16 'IBM Plex Sans', sans-serif; letter-spacing:-.02em;",
      stamp: "border: 8px solid var(--verm); padding: 10px 24px; font: 800 90px/1 'Instrument Serif', sans-serif; text-transform: uppercase;",
      cardCss: "background: var(--card); border: 2px solid rgba(244,240,231,.16); border-radius: 10px;", term: "#12141b", termInk: "#e8e6df", handle: "font: 600 28px/1 'IBM Plex Sans', sans-serif; color: var(--muted);", progAccent: true, tone: "#f4f0e7", toneAcc: "#ff3b2f" },
    paper: { paper: "#f4efe6", card: "#fbf8f2", ink: "#1d1a16", rgb: "29,26,22", ink2: "#5b5247", muted: "#8a8073", accent: "#c23b22", bgImg: "assets/paper.jpg",
      fonts: [FF("Instrument Serif", "InstrumentSerif-Regular.ttf", 400), FF("IBM Plex Mono", "IBMPlexMono-Regular.ttf", 400), FF("IBM Plex Mono", "IBMPlexMono-Medium.ttf", 500), FF("IBM Plex Sans", "IBMPlexSans.ttf")],
      head: "font-weight:400;", headScale: 1, lab: "font: 400 34px/1.2 'IBM Plex Mono', monospace;", labScale: 1, cap: "font: 500 62px/1.16 'IBM Plex Sans', sans-serif;",
      stamp: "border: 6px solid var(--verm); border-radius: 12px; padding: 12px 28px 14px; font: 500 54px/1 'IBM Plex Mono', monospace;", mask: true,
      cardCss: "background: var(--card); border: 2px solid var(--hair); border-radius: 8px; box-shadow: 0 1px 0 rgba(29,26,22,.05), 0 22px 34px -26px rgba(29,26,22,.45);",
      term: "#24201b", termInk: "#efe9df", handle: "font: 400 26px/1 'IBM Plex Mono', monospace; color: var(--muted);", tone: "rgba(29,26,22,.82)", toneAcc: "#c23b22" },
    blueprint: { paper: "#173f72", card: "#1c4a84", ink: "#f2f6fb", rgb: "242,246,251", ink2: "rgba(242,246,251,.74)", muted: "rgba(242,246,251,.55)", accent: "#ffd166", grain: 0.3,
      grid: "linear-gradient(rgba(255,255,255,.07) 1.5px, transparent 1.5px) 0 0 / 36px 36px, linear-gradient(90deg, rgba(255,255,255,.07) 1.5px, transparent 1.5px) 0 0 / 36px 36px, linear-gradient(rgba(255,255,255,.13) 2px, transparent 2px) 0 0 / 180px 180px, linear-gradient(90deg, rgba(255,255,255,.13) 2px, transparent 2px) 0 0 / 180px 180px",
      fonts: [FF("Instrument Serif", "SpaceGrotesk.ttf"), FF("IBM Plex Mono", "JetBrainsMono.ttf"), FF("IBM Plex Sans", "SpaceGrotesk.ttf")],
      head: "font-weight:500; letter-spacing:-.015em;", headScale: 0.8, lab: "font: 500 28px/1.25 'IBM Plex Mono', monospace; letter-spacing: .12em; text-transform: uppercase;", labScale: 0.85, cap: "font: 600 58px/1.16 'IBM Plex Sans', sans-serif;",
      stamp: "border: 3px solid var(--verm); padding: 14px 22px; font: 500 40px/1 'IBM Plex Mono', monospace; letter-spacing: .1em; text-transform: uppercase;", noRot: true, prefix: "&#9651; ",
      cardCss: "background: rgba(16,44,84,.55); border: 2px solid rgba(242,246,251,.4); border-radius: 4px;",
      term: "#0f2c52", termInk: "#f2f6fb", handle: "font: 500 24px/1 'IBM Plex Mono', monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2);", tone: "url(#lk-hatch)", toneAcc: "#ffd166" },
    newsprint: { paper: "#ece7db", card: "#f4f0e6", ink: "#141414", rgb: "20,20,20", ink2: "#4a4744", muted: "#6f6b66", accent: "#c41d1d", grain: 0.5,
      fonts: [FF("Instrument Serif", "BarlowCondensed-ExtraBold.woff2"), FF("Barlow Condensed", "BarlowCondensed-Bold.woff2", 700), FF("Barlow Condensed", "BarlowCondensed-ExtraBold.woff2", 800), FF("IBM Plex Mono", "JetBrainsMono.ttf"),
        FF("IBM Plex Sans", "eb-garamond-400.woff2", 400), FF("EB Garamond", "eb-garamond-400.woff2", 400), FF("EB Garamond", "eb-garamond-700.woff2", 700)],
      head: "font-weight:800; text-transform: uppercase;", headScale: 0.86, lab: "font: 400 38px/1.2 'EB Garamond', serif;", labScale: 1.1, cap: "font: 700 70px/1.12 'Barlow Condensed', sans-serif;",
      stamp: "border: 5px solid var(--verm); padding: 10px 24px; font: 800 64px/1 'Barlow Condensed', sans-serif; text-transform: uppercase; letter-spacing: .02em;", mask: true,
      cardCss: "background: var(--card); border: 2px solid var(--ink); border-radius: 0;", masthead: true,
      term: "#141414", termInk: "#ece7db", handle: "font: 400 26px/1 'EB Garamond', serif; letter-spacing: .12em; text-transform: uppercase; color: var(--ink2);", tone: "url(#lk-ht)", toneAcc: "#c41d1d" },
    swiss: { paper: "#f1efe9", card: "#ffffff", ink: "#0e0e0e", rgb: "14,14,14", ink2: "#55534f", muted: "#85827c", accent: "#ff4a1c", grain: 0.18, iconFill: "#0e0e0e", iconInner: "#f1efe9",
      fonts: [FF("Instrument Serif", "inter-600.woff2"), FF("Inter", "inter-400.woff2", 400), FF("Inter", "inter-500.woff2", 500), FF("Inter", "inter-600.woff2", 600), FF("IBM Plex Mono", "JetBrainsMono.ttf"), FF("IBM Plex Sans", "inter-500.woff2")],
      head: "font-weight:600; letter-spacing:-.045em;", headScale: 0.8, lab: "font: 500 31px/1.2 'Inter', sans-serif; letter-spacing: -.005em;", labScale: 0.95, cap: "font: 600 58px/1.16 'Inter', sans-serif; letter-spacing: -.02em;",
      stamp: "background: var(--verm); color: #fff; padding: 18px 26px; font: 600 46px/1 'Inter', sans-serif; letter-spacing: -.02em;", noRot: true, solidStamp: true,
      cardCss: "background: #fff; border: 0; border-radius: 0;", term: "#0e0e0e", termInk: "#f1efe9", handle: "font: 600 28px/1 'Inter', sans-serif; color: var(--ink);", progAccent: true, tone: "#0e0e0e", toneAcc: "#ff4a1c" },
    riso: { paper: "#f5efe1", card: "#f9f4e8", ink: "#2d4fa3", rgb: "45,79,163", ink2: "rgba(45,79,163,.82)", muted: "rgba(45,79,163,.62)", accent: "#ff48b0", grain: 0.55, multiply: true,
      fonts: [FF("Instrument Serif", "SpaceGrotesk.ttf"), FF("IBM Plex Mono", "JetBrainsMono.ttf"), FF("IBM Plex Sans", "SpaceGrotesk.ttf")],
      head: "font-weight:700; letter-spacing:-.03em;", headScale: 0.78, lab: "font: 500 30px/1.22 'IBM Plex Mono', monospace;", labScale: 0.9, cap: "font: 600 58px/1.16 'IBM Plex Sans', sans-serif;",
      stamp: "background: var(--verm); color: var(--ink); padding: 16px 26px; font: 700 50px/1 'IBM Plex Sans', sans-serif; letter-spacing: -.02em;", mask: true, solidStamp: true,
      hero: "color: var(--verm); text-shadow: -4px 4px 0 #2d4fa3;",
      cardCss: "background: var(--card); border: 3px solid var(--ink); border-radius: 6px;", term: "#2d4fa3", termInk: "#f5efe1", handle: "font: 500 26px/1 'IBM Plex Mono', monospace; color: var(--ink);", tone: "url(#lk-ht)", toneAcc: "url(#lk-ht-acc)" },
    notebook: { paper: "#fbfaf4", card: "#ffffff", ink: "#1f2440", rgb: "31,36,64", ink2: "#4b5070", muted: "#7a7f98", accent: "#d63a2f", grain: 0.22, wobble: true,
      grid: "linear-gradient(rgba(60,110,190,.16) 1.5px, transparent 1.5px) 0 0 / 40px 40px, linear-gradient(90deg, rgba(60,110,190,.16) 1.5px, transparent 1.5px) 0 0 / 40px 40px",
      fonts: [FF("Instrument Serif", "Caveat-700.woff2"), FF("Caveat", "Caveat-700.woff2"), FF("IBM Plex Mono", "JetBrainsMono.ttf"), FF("IBM Plex Sans", "inter-600.woff2"), FF("Inter", "inter-600.woff2", 600)],
      head: "font-weight:700;", headScale: 1.0, lab: "font: 700 44px/1.15 'Caveat', cursive;", labScale: 1.3, cap: "font: 600 56px/1.16 'Inter', sans-serif;",
      stamp: "color: var(--verm); padding: 2px 18px; font: 700 66px/1.1 'Caveat', cursive; background: linear-gradient(176deg, transparent 16%, rgba(255,226,74,.78) 19%, rgba(255,226,74,.78) 88%, transparent 91%);", highlighter: true,
      cardCss: "background: #fff; border: 2px solid rgba(31,36,64,.55); border-radius: 6px;", margin: true,
      term: "#1f2440", termInk: "#fbfaf4", handle: "font: 700 38px/1 'Caveat', cursive; color: var(--ink2);", tone: "url(#lk-hatch)", toneAcc: "url(#lk-hatch-acc)" },
  };
  const T = Object.assign({ name: opts.look || "paper" }, LOOKS[opts.look || "paper"]);
  if (!LOOKS[T.name]) throw new Error("unknown look " + T.name);
  // ---- CSS for the look ----
  const css = `${T.fonts.join("\n")}
:root { --paper:${T.paper}; --card:${T.card}; --ink:${T.ink}; --ink-rgb:${T.rgb}; --ink2:${T.ink2}; --muted:${T.muted}; --hair:rgba(${T.rgb},.14); --verm:${T.accent}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1080px; height: 1920px; background: var(--paper); }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; color: var(--ink); font-family: "IBM Plex Sans", sans-serif;
  background: ${T.bgImg ? `var(--paper) url("${T.bgImg}") 0 0 / 1080px 1920px no-repeat` : (T.grid ? T.grid + ", " : "") + "var(--paper)"}; }
.stop { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
.a { position: absolute; }
.serif { font-family: "Instrument Serif", serif; line-height: 1.02; color: var(--ink); ${T.head} }
${T.hero ? `.serif.hero { ${T.hero} }` : ""}
.mono { font-family: "IBM Plex Mono", monospace; font-weight: 400; font-variant-numeric: tabular-nums; }
.lab { position: absolute; ${T.lab} color: var(--ink2); white-space: nowrap; }
.verm, .lab.verm { color: var(--verm); }
.rule { position: absolute; height: 2px; background: var(--hair); transform-origin: 0 50%; }
.card { position: absolute; ${T.cardCss} }
.stamp { position: absolute; color: var(--verm); white-space: nowrap; ${T.stamp} ${T.mask ? `-webkit-mask-image: url("assets/stamp_mask.png"); -webkit-mask-size: 100% 100%; mask-image: url("assets/stamp_mask.png"); mask-size: 100% 100%;` : ""} ${T.multiply || T.mask ? "mix-blend-mode: multiply;" : ""} }
svg { position: absolute; overflow: visible; ${T.multiply ? "mix-blend-mode: multiply;" : ""} ${T.wobble ? "filter: url(#lk-wob);" : ""} }
.dg { position: absolute; left: 0; top: 0; font: 400 28px/1 "IBM Plex Mono", monospace; color: var(--ink); }
.dot { position: absolute; height: 0; border-top: 5px dotted var(--ink); transform-origin: 0 50%; ${T.wobble ? "filter: url(#lk-wob);" : ""} }
#handle { position: absolute; left: 72px; top: ${T.masthead ? 214 : 150}px; ${T.handle} ${T.masthead ? "width: 936px; text-align: right;" : ""} }
#prog { position: absolute; left: 72px; top: ${T.masthead ? 250 : 196}px; width: 936px; height: 2px; background: var(--hair); }
#progfill { width: 100%; height: ${T.masthead ? 3 : 2}px; background: ${T.progAccent ? "var(--verm)" : T.masthead ? "var(--ink)" : "var(--ink2)"}; transform-origin: 0 50%; }
#caps { position: absolute; left: 60px; top: 1238px; width: 960px; height: 200px; z-index: 5; }
.capline { position: absolute; left: 0; top: 0; width: 960px; text-align: center; ${T.cap} color: var(--ink); }
.capline span { display: inline-block; margin: 0 0.12em; }
.term { position: absolute; background: ${T.term}; border-radius: ${T.name === "swiss" || T.name === "newsprint" ? 0 : 14}px; color: ${T.termInk}; font: 400 34px/1.5 "IBM Plex Mono", monospace; padding: 28px 34px; white-space: pre; }
.term .c { opacity: .65; } .term .r { color: ${T.name === "riso" ? "#ff8fcf" : T.name === "blueprint" ? "#ffd166" : "#ff8a70"}; }
.lk-grain { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; background: url("assets/grain.jpg") 0 0 / 1080px 1920px; mix-blend-mode: overlay; opacity: ${T.grain || 0}; z-index: 4; pointer-events: none; }`;
  const styleEl = document.createElement("style"); styleEl.textContent = css; document.head.appendChild(styleEl);

  const R = window.REEL.hi, CAPS = R.caps, ST = R.starts, TOT = R.total, ORDER = Object.keys(ST).filter((k) => k !== "end");
  const tl = gsap.timeline({ paused: true });
  const E = "power4.out", NS = "http://www.w3.org/2000/svg";
  const INK = T.ink, INK2 = T.ink2, VERM = T.accent, CARD = T.card, HAIR = `rgba(${T.rgb},.14)`, FILL = T.iconFill || CARD, INNER = T.iconInner;
  const a = (al) => `rgba(${T.rgb},${al})`;
  const clean = (s) => s.replace(/^[“"'(]+/, "").replace(/[,।?:!"“”.;)]+$/g, "").toLowerCase();
  const W = (sc, w, n) => { const m = CAPS.filter((c) => c.scene === sc && (clean(c.t) === w || (c.sp && clean(c.sp) === w)));
    if (!m.length) throw new Error(`word "${w}" not in scene ${sc}`); return (m[n || 0] || m[m.length - 1]).s; };
  const $ = (s) => document.querySelector(s);
  const mk = (cls, host, css, html) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css || {}); if (html !== undefined) d.innerHTML = html; host.appendChild(d); return d; };
  const px = (o) => { const r = {}; for (const k in o) r[k] = typeof o[k] === "number" && !["opacity", "zIndex", "fontWeight", "lineHeight"].includes(k) ? o[k] + "px" : o[k]; return r; };
  const root = $("#root");
  // shared defs: halftone, hatch, wobble
  const defs = document.createElementNS(NS, "svg"); defs.setAttribute("width", 0); defs.setAttribute("height", 0); defs.style.cssText = "position:absolute;left:0;top:0;filter:none;mix-blend-mode:normal";
  defs.innerHTML = `<defs>
    <pattern id="lk-ht" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="2.4" fill="${INK}"/></pattern>
    <pattern id="lk-ht-acc" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="4.5" cy="4.5" r="2.6" fill="${VERM}"/></pattern>
    <pattern id="lk-hatch" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="11" stroke="${INK}" stroke-width="2.2"/></pattern>
    <pattern id="lk-hatch-acc" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="10" stroke="${VERM}" stroke-width="3.2"/></pattern>
    <filter id="lk-wob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
  root.appendChild(defs);
  if (T.grain) mk("lk-grain", root);
  if (T.margin) mk("a", root, { left: "52px", top: "0", width: "3px", height: "1920px", background: "rgba(214,58,47,.45)", zIndex: "1" });
  if (T.masthead) {
    mk("a", root, px({ left: 72, top: 96, width: 936, height: 6, background: INK }));
    mk("a", root, Object.assign(px({ left: 0, top: 112, width: 1080, textAlign: "center", fontSize: 84, lineHeight: 1 }), { font: "800 84px/1 'Barlow Condensed', sans-serif", textTransform: "uppercase", color: INK }), opts.masthead || "The Learnvora Desk");
    mk("a", root, px({ left: 72, top: 206, width: 936, height: 2, background: INK }));
    if (opts.date) mk("a", root, Object.assign(px({ left: 72, top: 214 }), { font: "400 26px/1 'EB Garamond', serif", letterSpacing: ".12em", textTransform: "uppercase", color: INK2 }), opts.date);
  }
  const tone = (role) => (role === "accent" ? T.toneAcc : T.tone);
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
  const STAMP_SCALE = { paper: 1, blueprint: 0.74, newsprint: 1.18, swiss: 0.85, riso: 0.93, notebook: 1.22 }[T.name];
  const stamp = (host, text, x, y, rot, t, size, bg) => { const s = mk("stamp", host, px({ left: x, top: y }), (T.prefix || "") + text);
    s.style.fontSize = Math.round((size || 54) * STAMP_SCALE) + "px";
    if (bg && !T.solidStamp && !T.highlighter) { s.style.background = T.paper; s.style.mixBlendMode = "normal"; }
    const r = T.noRot ? 0 : T.highlighter ? rot * 0.6 : rot;
    gsap.set(s, { rotation: r }); hidden(s);
    tl.fromTo(s, { opacity: 0, scale: T.noRot ? 1 : 1.16, x: T.noRot ? -18 : 0 }, { opacity: T.solidStamp || T.highlighter ? 1 : 0.94, scale: 1, x: 0, duration: T.noRot ? 0.35 : 0.2, ease: E, immediateRender: false }, t); return s; };
  const lab = (host, text, x, y, cls, css) => { const c = Object.assign({ left: x, top: y }, css || {}); if (typeof c.fontSize === "number") c.fontSize = Math.round(c.fontSize * T.labScale); return mk("lab" + (cls ? " " + cls : ""), host, px(c), text); };
  const serif = (host, text, x, y, size, css) => mk("a serif" + (T.hero && size >= 140 ? " hero" : ""), host, px(Object.assign({ left: x, top: y, fontSize: Math.round(size * T.headScale) }, css || {})), text);
  const mono = (host, text, x, y, size, css) => mk("a mono", host, px(Object.assign({ left: x, top: y, fontSize: size, color: INK }, css || {})), text);
  const S = (k) => document.getElementById("p" + k);
  const st = (w, c) => `fill="none" stroke="${c || INK}" stroke-width="${w || 4}" stroke-linecap="round" stroke-linejoin="round"`;
  const DR = `pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:0" class="dr"`;
  const padlock = (w, h, o = {}) => { const bw = w * 0.8, bx = (w - bw) / 2, by = h * 0.44, bh = h * 0.54, sr = w * 0.26, sx = w / 2, lift = o.open ? -h * 0.12 : 0, c = o.c || INK, inner = INNER || c;
    let s = `<path class="shk dr" pathLength="1" style="stroke-dasharray:1" d="M${sx - sr},${by} V${by - h * 0.14 + lift} A${sr},${sr} 0 0 1 ${sx + sr},${by - h * 0.14 + lift} V${by + (o.open ? -h * 0.1 : 0)}" ${st(o.sw, c)}/>`;
    s += `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${w * 0.07}" fill="${FILL}" stroke="${c}" stroke-width="${o.sw || 4}"/>`;
    if (o.lattice) { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = bx + bw * 0.14 + i * bw * 0.18 + j * bw * 0.05, y = by + bh * 0.18 + j * bh * 0.21; if (x < bx + bw - 10) s += `<circle cx="${x}" cy="${y}" r="${Math.max(2.5, w * 0.014)}" fill="${inner}"/>`; } }
    else s += `<circle cx="${sx}" cy="${by + bh * 0.4}" r="${w * 0.05}" fill="${inner}"/><path d="M${sx},${by + bh * 0.42} V${by + bh * 0.68}" ${st(w * 0.035, inner)}/>`;
    return s; };
  const envelope = (w, h) => `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="2" y="2" width="${w - 4}" height="${h - 4}" rx="8" fill="${CARD}" stroke="${INK}" stroke-width="4"/>
    <path class="flap dr" pathLength="1" style="stroke-dasharray:1" d="M4,6 L${w / 2},${h * 0.55} L${w - 4},6" ${st(4)}/>`;
  const key = (c) => `<circle cx="20" cy="22" r="15" ${st(4, c)}/><path d="M36,22 H94 M80,22 V36 M92,22 V34" ${st(4, c)}/>`;
  const server = (w, h, n) => { let s = ""; const rh = h / (n || 3); for (let i = 0; i < (n || 3); i++) s += `<rect class="dr" pathLength="1" style="stroke-dasharray:1" x="2" y="${2 + i * rh}" width="${w - 4}" height="${rh - 8}" rx="8" fill="${FILL}" stroke="${INK}" stroke-width="4"/><circle cx="${w - 30}" cy="${2 + i * rh + (rh - 8) / 2}" r="6" fill="${INNER || INK}"/><path d="M24,${2 + i * rh + (rh - 8) / 2} H${w * 0.45}" ${st(3, INNER || INK2)}/>`; return s; };
  const tick = (w) => `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M${w * 0.1},${w * 0.45} L${w * 0.38},${w * 0.72} L${w * 0.92},${w * 0.12}" ${st(Math.max(4, w * 0.1))}/>`;
  const cross = (w, c) => `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M${w * 0.15},${w * 0.15} L${w * 0.85},${w * 0.85} M${w * 0.85},${w * 0.15} L${w * 0.15},${w * 0.85}" ${st(Math.max(4, w * 0.1), c || VERM)}/>`;
  const count = (el, from, to, t, d, fmt) => { const o = { v: from }; el.textContent = fmt(from); tl.fromTo(o, { v: from }, { v: to, duration: d, ease: E, immediateRender: false, onUpdate: () => { el.textContent = fmt(o.v); } }, t); };
  const place = (spans, L) => spans.forEach((s, i) => { s.style.transform = `translate(${L[i][0]}px,${L[i][1]}px)`; s.style.opacity = L[i][2]; });
  const morph = (spans, A, B, t, dur, o = {}) => { const n = spans.length, spread = o.spread ?? 0.35, ez = o.ease || ((u) => 1 - Math.pow(1 - u, 5)), pr = { v: 0 };
    tl.fromTo(pr, { v: 0 }, { v: 1, duration: dur, ease: "none", immediateRender: false, onUpdate() {
      const v = pr.v; for (let i = 0; i < n; i++) { let u = (v - (i / Math.max(1, n - 1)) * spread) / (1 - spread); u = u < 0 ? 0 : u > 1 ? 1 : u; const e = ez(u), a0 = A[i], b = B[i], s = spans[i].style;
        s.transform = `translate(${a0[0] + (b[0] - a0[0]) * e}px,${a0[1] + (b[1] - a0[1]) * e}px)`; s.opacity = a0[2] + (b[2] - a0[2]) * e; } } }, t); };
  $("#handle").textContent = opts.handle || "@ai.learnvora";
  tl.fromTo("#progfill", { scaleX: 0 }, { scaleX: 1, duration: TOT, ease: "none" }, 0);
  const stops = [...document.querySelectorAll(".stop")]; stops.forEach((s, i) => gsap.set(s, { y: i === 0 ? 0 : 1920 }));
  let cur = 0;
  const go = (k, t) => { const a0 = stops[cur], b = stops[k];
    tl.fromTo(a0, { y: 0 }, { y: -1920, duration: 1.1, ease: E, immediateRender: false }, t);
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
  return { tl, R, CAPS, ST, TOT, ORDER, E, INK, INK2, VERM, CARD, HAIR, T, a, tone, W, $, mk, px, svg, hidden, show, hide, draw, drawAll, grow, stamp, lab, serif, mono, S, st, DR,
           padlock, envelope, key, server, tick, cross, count, place, morph, go, finish };
};
// compatibility: a reel written for the paper kit runs unchanged
window.Paper = window.Paper || ((o) => window.Look(Object.assign({ look: "paper" }, o)));
