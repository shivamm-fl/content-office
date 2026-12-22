/* x66: hook grid, 8 answer sheets (full-screen, everything readable on one screenshot), the wall of 8 sheets with SAVE, the 282 offer. */
window.Sheets = function (SEC) {
  const P = Look({ look: "navy", handle: "@ai.learnvora" });
  const { tl, ST, W, E, INK, INK2, VERM: GOLD, a, mk, px, svg, show, S, TOT } = P, root = document.getElementById("root"), NOI = { immediateRender: false };
  const SANS = '"IBM Plex Sans", sans-serif', MONO = '"IBM Plex Mono", monospace';
  const tx = (h, t, x, y, s, css) => mk("a", h, px(Object.assign({ left: x, top: y, font: `700 ${s}px/1.12 ${SANS}`, letterSpacing: "-.01em", color: INK, whiteSpace: "nowrap" }, css || {})), t);
  const box = (h, x, y, w, hh, css) => mk("a", h, px(Object.assign({ left: x, top: y, width: w, height: hh }, css || {})));
  let cur = 0; const cut = (k, t) => { const A = S(cur), B = S(k); tl.fromTo(A, { x: 0 }, { x: -1080, duration: 0.24, ease: "power3.inOut", ...NOI }, t); tl.set(B, { y: 0, x: 1080 }, t); tl.fromTo(B, { x: 1080 }, { x: 0, duration: 0.24, ease: "power3.inOut", ...NOI }, t); cur = k; };
  const mark = (h, x, y, w, c, fill) => svg(h, x, y, w, w * 1.28, `<path d="M${w * .08},${w * .06} H${w * .92} V${w * 1.2} L${w * .5},${w * .86} L${w * .08},${w * 1.2} Z" fill="${fill || "none"}" stroke="${c}" stroke-width="${w * .09}" stroke-linejoin="round"/>`);

  // hook: everything on frame 0, the 40 pills fill on "sawal"
  { const h = S(0); tx(h, "AI ENGINEER", 72, 246, 140, { color: GOLD, letterSpacing: "-.03em" }); tx(h, "banna hai?", 72, 396, 84);
    const g = box(h, 0, 0, 1080, 1230), t0 = W("A", "sawal") - 0.3;
    SEC.forEach(([t], i) => { const y = 548 + i * 74; tx(g, String(i + 1).padStart(2, "0"), 72, y + 8, 30, { fontFamily: MONO, color: GOLD }); tx(g, t, 150, y, 46);
      for (let k = 0; k < 5; k++) { const p = box(g, 640 + k * 75, y + 4, 64, 42, { borderRadius: 10, background: "#24314d" }); tl.to(p, { background: GOLD, duration: 0.12, ease: "none", ...NOI }, t0 + i * 0.1 + k * 0.03); } });
    const s = tx(h, 'Interview questions: 8 &times; 5 = <span style="color:' + GOLD + '">40</span>', 72, 1150, 50, { color: INK2 }); }

  // one sheet; used full size and, scaled down, on the wall
  const sheet = (h, i) => { const [t, rows] = SEC[i];
    tx(h, String(i + 1) + "/8", 72, 236, 34, { fontFamily: MONO, color: GOLD, left: "auto", right: 72 }); tx(h, t, 72, 214, 92, { color: GOLD, letterSpacing: "-.03em" });
    for (let k = 0; k < 8; k++) box(h, 72 + k * 118, 318, 110, 7, { borderRadius: 4, background: k < i ? "rgba(255,191,63,.45)" : k === i ? GOLD : "#26375a" });
    return rows.map(([q, c, an], k) => { const y = 342 + k * 225, r = box(h, 48, y, 984, 212, { background: "#121c33", border: "2px solid #26375a", borderRadius: 20 });
      tx(r, q, 28, 22, 46); const l = tx(r, an, 28, 88, 37, { whiteSpace: "normal", width: 926, lineHeight: 1.22, color: "#c9d6f0", fontWeight: 500 }); const cc = tx(r, c, 0, 30, 27, { left: "auto", right: 26, color: GOLD, fontWeight: 600 }); return r; }); };
  SEC.forEach((_, i) => { const h = S(i + 1), sc = "BCDEFGHI"[i], end = i < 7 ? ST["BCDEFGHI"[i + 1]] : ST.J; cut(i + 1, ST[sc] - 0.16); const rs = sheet(h, i), t0 = ST[sc] + 0.12, d = (end - t0 - 0.2) / 5;
    rs.forEach((r, k) => { tl.to(r, { borderColor: GOLD, background: "#1d2a48", duration: 0.1, ...NOI }, t0 + k * d); tl.to(r, { borderColor: "#26375a", background: "#121c33", duration: 0.2, ...NOI }, t0 + (k + 1) * d); }); });

  // CTA, x16's own end card: question, keyword, the PDF, DM mein
  { const h = S(9); cut(9, ST.J - 0.16); const c = (t, y, sz, css) => tx(h, t, 0, y, sz, Object.assign({ width: 1080, textAlign: "center" }, css || {})), tk = W("J", "real"), td = W("J", "link");
    c("282 ANSWERS", 262, 128, { color: GOLD, letterSpacing: "-.03em" }); show(c("chahiye?", 412, 72), W("J", "chahiye") - 0.15, { y: 10, d: 0.3 });
    show(c("FOLLOW + COMMENT", 540, 44, { color: INK2, letterSpacing: ".16em" }), W("J", "follow") - 0.15, { y: 10, d: 0.3 }); show(c("“REAL”", 600, 200, { color: GOLD, letterSpacing: "-.02em" }), tk - 0.2, { y: 14, d: 0.3 });
    show(box(h, 72, 880, 560, 315, { background: "url(assets/kit_cover_16x9.png) 0 0 / 560px 315px no-repeat", borderRadius: 14, border: "3px solid #33466e" }), tk + 0.25, { y: 30, d: 0.35 });
    const b = box(h, 668, 880, 340, 315, { border: "3px solid " + GOLD, borderRadius: 24, background: "#121c33" }); tx(b, "SEEDHA TUMHARE", 30, 50, 30, { color: INK2, fontFamily: MONO }); tx(b, 'DM <span style="color:' + GOLD + '">mein</span>', 28, 108, 66); tx(b, "282 Q&A, PDF", 30, 222, 34, { color: INK2 }); show(b, td - 0.1, { y: 14, d: 0.3 }); }

  // CTA strip all through; captions only on the hook, because the sheets are the text
  mk("a", root, px({ left: 72, top: 1500, width: 936, height: 100, background: INK, borderRadius: 50, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, whiteSpace: "nowrap", font: `600 29px/1 ${SANS}`, color: "#0a1120" }), 'Follow + comment <span style="background:' + GOLD + ';padding:9px 20px;border-radius:10px;font-weight:700;letter-spacing:.04em">REAL</span> → 282 Qs + answers');
  for (let i = P.CAPS.length - 1; i >= 0; i--) if (P.CAPS[i].scene !== "A" && P.CAPS[i].scene !== "J") P.CAPS.splice(i, 1);
  tl.set("#caps", { opacity: 1 }, 0); tl.set("#caps", { opacity: 0 }, ST.B - 0.16); tl.set("#caps", { opacity: 1 }, ST.J - 0.1);
  P.finish();
};
