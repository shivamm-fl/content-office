/* Scene builder for the 2026-12-22 batch (x43-x62), on top of the look kit. Batch(cfg) builds the whole reel from content.py's data.
   Content stays between y 240 and 1195; captions sit at 1238-1440, the CTA strip at 1500. */
window.Batch = function (R) {
  const P = Look({ look: R.look, handle: "@ai.learnvora", masthead: "The AI Desk" });
  const { tl, ST, W, E, INK, INK2, VERM, CARD, T, a, mk, px, svg, show, hide, draw, drawAll, stamp, lab, S, go, tick, cross, ORDER, TOT } = P;
  const L = R.look, TOP = L === "newsprint" ? 285 : 248, BOT = 1192;
  const HW = { paper: 0.43, blueprint: 0.55, newsprint: 0.49, swiss: 0.53, riso: 0.6, notebook: 0.43 }[L];
  const BW = { paper: 0.53, blueprint: 0.55, newsprint: 0.45, swiss: 0.54, riso: 0.55, notebook: 0.57 }[L];
  const HS = { paper: 1.18, blueprint: 1, newsprint: 1.12, swiss: 1, riso: 0.96, notebook: 1.2 }[L];
  const BS = L === "newsprint" ? 1.2 : 1;
  const D = (sc) => { const i = ORDER.indexOf(sc); return (i + 1 < ORDER.length ? ST[ORDER[i + 1]] : TOT) - ST[sc]; };
  const at = (sc, f) => ST[sc] + D(sc) * f;
  // text that fits: size chosen from an estimate of the line breaks, so nothing depends on font loading
  const lines = (t, w, s, cw) => { let n = 1, x = 0; t.split(" ").forEach((q) => { const ww = q.length * cw * s, sp = cw * s * 0.6; if (x && x + sp + ww > w) { n++; x = ww; } else x += (x ? sp : 0) + ww; if (ww > w) n += 9; }); return n; };
  const fit = (t, w, max, ml, cw) => { let s = max; while (s > 26 && lines(t, w, s, cw) > ml) s -= 2; return [s, lines(t, w, s, cw)]; };
  const H = (h, t, x, y, w, max, ml, css) => { const [s, n] = fit(t, w, Math.round(max * HS), ml, HW); const el = mk("a serif", h, px(Object.assign({ left: x, top: y, width: w, fontSize: s, lineHeight: 1.04 }, css || {})), t); el._h = Math.round(n * s * 1.04); return el; };
  const B = (h, t, x, y, w, max, ml, css) => { const [s, n] = fit(t, w, Math.round(max * BS), ml, BW); const el = mk("a", h, px(Object.assign({ left: x, top: y, width: w, fontSize: s, lineHeight: 1.24, fontWeight: 500, fontFamily: '"IBM Plex Sans", sans-serif', color: INK }, css || {})), t); el._h = Math.round(n * s * 1.24); return el; };
  const mid = (el, y, hh) => Object.assign(el.style, { top: y + "px", height: hh + "px", display: "flex", alignItems: "center" });
  const mono = (h, t, x, y, s, css) => mk("a", h, px(Object.assign({ left: x, top: y, font: `500 ${s}px/1.2 "IBM Plex Mono", monospace`, color: INK, whiteSpace: "nowrap" }, css || {})), t);
  const card = (h, x, y, w, hh, css) => mk("card", h, px(Object.assign({ left: x, top: y, width: w, height: hh }, css || {})));
  const icon = (h, kind, x, y, s, c) => svg(h, x, y, s, s, kind === "x" ? cross(s, c || INK2) : tick(s).replace(INK, c || VERM));

  // ---------- page pictures ----------
  const Y0 = L === "newsprint" ? 536 : 500;
  const viz = {
    vs(h, sc, bad, good) {
      const c1 = card(h, 72, Y0, 936, 250), i1 = icon(h, "x", 104, Y0 + 40, 54), b = B(h, bad, 190, Y0, 780, 48, 3, { color: INK2 });
      mid(b, Y0, 250); i1.style.top = Y0 + 98 + "px";
      show([c1, b], at(sc, 0.1), { y: 10, d: 0.4 }); show(i1, at(sc, 0.18), { y: 0, d: 0.3 });
      const y = Y0 + 286, hh = 370, t = at(sc, 0.44);
      const c2 = card(h, 72, y, 936, hh, { border: "6px solid " + VERM }), i2 = icon(h, "v", 104, y + hh / 2 - 34, 62), g = B(h, good, 190, y, 780, 60, 4);
      mid(g, y, hh);
      show([c2, g], t, { y: 16, d: 0.45 }); show(i2, t + 0.15, { y: 0, d: 0.3 }); tl.to(b, { opacity: 0.55, duration: 0.3, immediateRender: false }, t + 0.05);
    },
    rows(h, sc, ...rs) {
      const hh = 200; rs.forEach((r, i) => { const y = Y0 + 30 + i * (hh + 14), c = card(h, 72, y, 936, hh), ic = icon(h, "v", 108, y + hh / 2 - 30, 56), b = B(h, r, 200, y, 770, 52, 2);
        mid(b, y, hh); const t = at(sc, 0.12 + 0.55 * i / rs.length); show([c, b], t, { y: 14, d: 0.4 }); show(ic, t + 0.15, { y: 0, d: 0.3 }); });
    },
    qs(h, sc, qs) {
      const hh = 325; qs.forEach(([co, q], i) => { const y = Y0 + i * (hh + 30), c = card(h, 72, y, 936, hh), l = H(h, co, 108, y + 34, 600, 56, 1, { color: VERM }), b = B(h, "“" + q + "”", 108, y + 118, 864, 50, 3);
        show([c, l, b], at(sc, 0.12 + 0.36 * i), { y: 14, d: 0.45, st: 0.05 }); });
    },
    test(h, sc, items) {
      const n = items.length, hh = n > 3 ? 122 : 190, gap = 16;
      items.forEach((r, i) => { const y = Y0 + (n > 3 ? 0 : 40) + i * (hh + gap), c = card(h, 72, y, 936, hh), s = 64;
        const bx = mk("a", h, px({ left: 108, top: y + (hh - s) / 2, width: s, height: s, border: "5px solid " + INK })), b = B(h, r, 214, y, 760, 54, 2);
        mid(b, y, hh); show([c, bx, b], ST[sc] + 0.02 * i, { y: 8, d: 0.35 });
        const tk = icon(h, "v", 104, y + (hh - s) / 2 - 12, 80); show(tk, at(sc, 0.22 + 0.68 * i / n), { y: 0, d: 0.2 }); });
    },
    flow(h, sc, ...ns) {
      const n = ns.length, gap = 46, hh = Math.min(136, (BOT - Y0 - (n - 1) * gap) / n), tot = n * hh + (n - 1) * gap, y0 = Y0 + Math.max(0, (BOT - Y0 - tot) / 3);
      ns.forEach((t, i) => { const y = y0 + i * (hh + gap), last = i === n - 1, c = card(h, 72, y, 936, hh, last ? { border: "6px solid " + VERM } : {}), b = B(h, t, 190, y, 790, 50, 2);
        const k = mono(h, String(i + 1), 116, y + hh / 2 - 24, 42, { color: VERM }); mid(b, y, hh);
        const tt = at(sc, 0.08 + 0.66 * i / n); show([c, k, b], tt, { y: 12, d: 0.35 });
        if (i) { const s = svg(h, 520, y - gap + 3, 40, gap - 6, `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M20,0 V${gap - 10} M8,${gap - 22} L20,${gap - 10} L32,${gap - 22}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`); drawAll(s, tt - 0.05, 0.3); } });
    },
    code(h, sc, code, note) {
      const ls = code.split("\n"), m = Math.max(...ls.map((x) => x.length)), s = Math.min(46, Math.floor(856 / (m * 0.602))), lh = Math.round(s * 1.75), hh = ls.length * lh + 90, y = Y0 + 20;
      const box = mk("term", h, px({ left: 72, top: y, width: 936, height: hh, padding: 0 })); show(box, ST[sc] - 0.05, { y: 12, d: 0.35 });
      ls.forEach((x, i) => { const l = mk("a", h, px({ left: 112, top: y + 45 + i * lh, font: `500 ${s}px/${lh}px "IBM Plex Mono", monospace`, whiteSpace: "pre", color: T.termInk }), x.replace(/</g, "&lt;")); show(l, at(sc, 0.08 + 0.5 * i / ls.length), { y: 0, d: 0.25 }); });
      const yn = y + hh + 50, bar = mk("a", h, px({ left: 72, top: yn, width: 10, height: 110, background: VERM })), nt = lab(h, "watch out", 112, yn - 4, "verm", { fontSize: 32 }), b = B(h, note, 112, yn + 44, 880, 50, 2);
      show([bar, nt, b], at(sc, 0.55), { y: 8, d: 0.35 });
    },
  };

  const kicker = (h, t, y) => lab(h, t, 72, y, "", { fontSize: L === "notebook" ? 40 : 34, color: INK });
  const segs = (h, i, n) => { const w = (936 - (n - 1) * 10) / n; for (let k = 0; k < n; k++) mk("a", h, px({ left: 72 + k * (w + 10), top: TOP + 58, width: w, height: 9, background: k < i ? a(0.55) : k === i ? VERM : a(0.14) })); };
  function pageHead(h, sc, i, n, title, label) {
    kicker(h, label, TOP); mono(h, `${i + 1}/${n}`, 72, TOP + 2, 32, { left: 808, width: 200, textAlign: "right" }); segs(h, i, n);
    const t = H(h, title, 72, 0, 936, 120, 1, { whiteSpace: "nowrap" }); t.style.top = TOP + 86 + (150 - t._h) / 2 + "px"; show(t, ST[sc] - 0.15, { y: 10, d: 0.35 });
  }

  // ---------- the offer: only the 282 with answers ----------
  const O = R.offer || { kw: "REAL", big: "282", small: "real interview questions", line: "with answers", w1: "282", w2: "answers", strip: "282 interview Qs + answers" };
  function offer(k, sc) {
    const h = S(k); go(k, ST[sc] - 0.25);
    const fl = kicker(h, "Follow", TOP), fh = H(h, "@ai.learnvora", 72, TOP + 48, 936, 92, 1); show([fl, fh], W(sc, "follow") - 0.15, { st: 0.06, y: 10 });
    const y = TOP + 180, cl = kicker(h, "and comment", y); show(cl, W(sc, "comment") - 0.15);
    const kb = mk("a", h, px({ left: 72, top: y + 54, width: Math.max(360, O.kw.length * 72 + 60), height: 142, background: VERM })), kw = mk("a", h, px({ left: 72, top: y + 54, width: Math.max(360, O.kw.length * 72 + 60), font: '700 100px/142px "IBM Plex Sans", sans-serif', textAlign: "center", color: L === "blueprint" ? "#173f72" : "#fff" }), O.kw);
    show([kb, kw], W(sc, O.kw.toLowerCase()) - 0.25, { y: 0, d: 0.3 });
    const y2 = y + 240, c2 = mk("a", h, px({ left: 72, top: y2, width: 536, height: 302, background: "url(assets/kit_cover_16x9.png) 0 0 / 536px 302px no-repeat", boxShadow: "0 24px 40px -24px rgba(0,0,0,.5)" }));
    const n2 = H(h, O.big, 648, y2 + 4, 360, 150, 1), l2 = B(h, O.small, 650, y2 + 160, 350, 40, 2), l3 = H(h, O.line, 72, y2 + 330, 936, 84, 1, { color: VERM });
    show(c2, W(sc, O.w1) - 0.2, { y: 24, d: 0.45 }); show([n2, l2], W(sc, O.w1) - 0.1, { y: 10, st: 0.08 }); show(l3, W(sc, O.w2) - 0.15, { y: 10 });
    const d1 = H(h, "Link seedha DM mein", 72, y2 + 428, 936, 84, 1); show(d1, W(sc, "link") - 0.15, { y: 10 });
  }

  const last = ORDER.length - 1, lastSc = ORDER[last];
  // ================= list reels =================
  if (R.kind === "list") {
    const h = S(0); kicker(h, R.kicker, TOP);
    const hd = H(h, R.head, 72, TOP + 52, 936, 118, 2), n = R.index.length, y0 = TOP + 52 + hd._h + 44, rh = Math.min(118, (BOT - y0) / n);
    R.index.forEach((t, i) => { const y = y0 + i * rh; mk("a", h, px({ left: 72, top: y, width: 936, height: 3, background: a(0.8) }));
      const nn = mono(h, String(i + 1).padStart(2, "0"), 72, y + rh / 2 - 18, 32, { color: VERM }), tag = R.idx_tags ? R.idx_tags[i] : R.idx_n || "", w = tag ? 600 : 830;
      const tx = B(h, t, 150, y, w, Math.min(54, rh * 0.62), 1, { fontWeight: 600, whiteSpace: "nowrap" }); tx.style.top = y + (rh - tx._h) / 2 + 2 + "px";
      if (tag) mono(h, tag, 708, y + rh / 2 - 16, 28, { width: 300, textAlign: "right", color: INK2 });
      const t0 = at("A", 0.35) + (D("A") * 0.55 * i) / n; tl.fromTo(tx, { color: INK }, { color: VERM, duration: 0.12, ease: "none", immediateRender: false }, t0); tl.to(tx, { color: INK, duration: 0.35, ease: "none", immediateRender: false }, t0 + 0.3); });
    tl.fromTo(hd, { scale: 1.03, transformOrigin: "0 50%" }, { scale: 1, duration: 0.6, ease: E }, 0);
    R.pages.forEach(([t, lb, , v], i) => { const g = S(i + 1), sc = ORDER[i + 1]; go(i + 1, ST[sc] - 0.25); pageHead(g, sc, i, R.pages.length, t, lb);
      const k = v[0]; if (k === "flow" || k === "rows" || k === "test" || k === "qs") { const arr = v[1]; k === "flow" || k === "rows" ? viz[k](g, sc, ...arr) : viz[k](g, sc, arr); } else viz[k](g, sc, ...v.slice(1)); });
  }
  // ================= answer levels =================
  if (R.kind === "levels") {
    const [A, B1, C, DD] = ORDER, [wAns, wRej] = R.words;
    { const h = S(0); kicker(h, R.co + " · " + R.rd, TOP); const q = H(h, R.q, 72, TOP + 60, 936, 128, 3), y = Math.max(TOP + 60 + q._h + 60, 660);
      const c = card(h, 72, y, 936, 250), l = lab(h, "your answer", 108, y + 30, "", { fontSize: 32 }), t = B(h, R.you, 108, y + 92, 864, 58, 2); tl.fromTo(t, { color: INK }, { color: VERM, duration: 0.25, immediateRender: false }, W(A, wAns) - 0.1);
      const s = stamp(h, R.stamp, 0, y + 290, -5, W(A, wRej) - 0.15, 100); s.style.left = "auto"; s.style.right = "84px"; }
    const lvl = (h, k, name, body, y, hh, dim, sc) => { const o = dim ? 0.42 : 1, c = card(h, 72, y, 936, hh, { opacity: o }), l = lab(h, `LEVEL ${k} · ${name}`, 108, y + 28, "", { fontSize: 32, opacity: o }), b = B(h, body, 108, y + 78, 864, dim ? 40 : 60, 3, { opacity: o }); if (!dim) show([c, l, b], ST[sc], { y: 12, st: 0.05 }); };
    { const h = S(1); go(1, ST[B1] - 0.25); lvl(h, 1, R.l1[0], R.l1[1], TOP, 340, 0, B1); const n = H(h, R.l1[3], 72, TOP + 410, 936, 118, 3, { color: VERM }); show(n, at(B1, 0.5), { y: 12 }); }
    { const h = S(2); go(2, ST[C] - 0.25); lvl(h, 1, R.l1[0], R.l1[1], TOP, 200, 1); lvl(h, 2, R.l2[0], R.l2[1], TOP + 230, 400, 0, C); }
    { const h = S(3); go(3, ST[DD] - 0.25); const y = TOP + 66, c = card(h, 72, y, 936, BOT - y, { border: "6px solid " + VERM }), l = lab(h, "LEVEL 3 · " + (R.l3name || "the hire answer"), 72, TOP + 4, "verm", { fontSize: 38 }); show([l, c], ST[DD], { y: 10 });
      const hh = (BOT - y - 20) / 3; R.l3.forEach((t, i) => { const yy = y + 10 + i * hh, k = mono(h, String(i + 1), 112, yy + hh / 2 - 30, 52, { color: VERM }), b = B(h, t, 190, yy, 780, 58, 3); mid(b, yy, hh); show([k, b], at(DD, 0.22 + 0.24 * i), { y: 12, d: 0.4 }); });
      { const s = stamp(h, R.final || "HIRED", 0, TOP - 14, -4, at(DD, 0.86), 58); s.style.left = "auto"; s.style.right = "72px"; } }
  }
  // ================= code walk =================
  if (R.kind === "codewalk") {
    const s = 38, lh = 54, yC = 520, box = (h) => { mk("term", h, px({ left: 72, top: yC, width: 936, height: R.code.length * lh + 40, padding: 0 })); };
    const put = (h, i) => mk("a", h, px({ left: 100, top: yC + 20 + i * lh, font: `500 ${s}px/${lh}px "IBM Plex Mono", monospace`, whiteSpace: "pre", color: T.termInk }), R.code[i]);
    { const h = S(0); kicker(h, "asked at Meta · phone screen", TOP); H(h, "Attention from scratch, in 10 lines", 72, TOP + 50, 936, L === "notebook" ? 82 : 112, 2); box(h); R.code.forEach((_, i) => put(h, i)); }
    const h = S(1); go(1, ST[ORDER[1]] - 0.25); box(h); const ls = R.code.map((_, i) => put(h, i)), n = R.pages.length;
    const hl = mk("a", h, px({ left: 80, top: yC + 20, width: 12, height: lh, background: VERM })); ls.forEach((l) => tl.set(l, { opacity: 0.35 }, 0));
    R.pages.forEach(([[p, q], t, note], i) => { const sc = ORDER[i + 1], t0 = ST[sc] + 0.05, end = ST[ORDER[i + 2]] - 0.15, hold = i === n - 1;
      tl.to(hl, { y: p * lh, height: (q - p + 1) * lh, duration: 0.35, ease: E, immediateRender: false }, t0);
      for (let k = p; k <= q; k++) { tl.to(ls[k], { opacity: 1, duration: 0.2, immediateRender: false }, t0); if (!hold) tl.to(ls[k], { opacity: 0.55, duration: 0.2, immediateRender: false }, end); }
      const els = [mono(h, `${i + 1}/${n}`, 72, TOP, 34, { color: VERM }), H(h, t, 72, TOP + 42, 936, 92, 1), B(h, note, 72, TOP + 188, 936, 40, 1, { color: INK2 })]; show(els, t0, { y: 10, d: 0.35, st: 0.04 }); if (!hold) hide(els, end, 0.12); });
  }
  // ================= temperature / top-k / top-p =================
  if (R.kind === "sampling") {
    const toks = ["accha", "garam", "thanda", "ajeeb", "meetha"], lg = [3, 2.4, 1.9, 1, -0.2], sm = (T0) => { const e = lg.map((x) => Math.exp(x / T0)), s = e.reduce((p, q) => p + q, 0); return e.map((x) => x / s); };
    const base = sm(1), pct = (x) => Math.round(x * 100) + "%", MAXW = 560;
    const bars = (h, y, p, rh, dimFrom) => toks.map((t, i) => { const yy = y + i * rh, l = B(h, t, 72, yy + 10, 200, 46, 1), b = mk("a", h, px({ left: 270, top: yy + 6, width: MAXW, height: rh - 26, background: i === 0 ? VERM : INK, transformOrigin: "0 50%" })), v = mono(h, pct(p[i]), 860, yy + (rh - 26) / 2 - 16, 40, { width: 148, textAlign: "right" });
      tl.set(b, { scaleX: p[i] }, 0); return { l, b, v, p: p[i] }; });
    const sent = (h, y) => { const c = card(h, 72, y, 936, 130), t = B(h, "“Aaj mausam bahut ____ hai.”", 108, y + 34, 864, 54, 1); return [c, t]; };
    const morph = (rows, q, t, d) => rows.forEach((r, i) => { tl.fromTo(r.b, { scaleX: r.p }, { scaleX: q[i], duration: d, ease: "power2.inOut", immediateRender: false }, t); const o = { v: r.p }, from = r.p; tl.fromTo(o, { v: from }, { v: q[i], duration: d, ease: "power2.inOut", immediateRender: false, onUpdate: () => { r.v.textContent = pct(o.v); } }, t); r.p = q[i]; });
    { const h = S(0); kicker(h, "asked at Amazon India", TOP); H(h, "Temperature, top-k, top-p", 72, TOP + 52, 936, 130, 2); sent(h, 590); bars(h, 760, base, 84); }
    R.pages.forEach(([t, lb, , m], i) => { const h = S(i + 1), sc = ORDER[i + 1]; go(i + 1, ST[sc] - 0.25); pageHead(h, sc, i, R.pages.length, t, lb);
      if (m === "zero") { viz.vs(h, sc, "“Temperature 0 always gives the same answer.”", "Mostly the same. GPU batching and floating-point rounding can still flip a close choice."); return; }
      if (m === "base") { show(sent(h, 500), ST[sc], { y: 10 }); const r = bars(h, 680, base, 98); r.forEach((x, k) => { show([x.l, x.v], at(sc, 0.35) + k * 0.08, { y: 0 }); tl.fromTo(x.b, { scaleX: 0 }, { scaleX: base[k], duration: 0.6, ease: E, immediateRender: false }, at(sc, 0.35) + k * 0.08); tl.set(x.b, { scaleX: 0 }, 0); }); return; }
      const r = bars(h, 500, base, 104), yN = 1040;
      if (m === "temp") { const t1 = at(sc, 0.12), t2 = at(sc, 0.56); morph(r, sm(0.5), t1, 0.8); morph(r, sm(2), t2, 0.9);
        const n1 = B(h, "Temperature 0.5: the top word gets stronger", 72, yN + 10, 936, 50, 2, { fontWeight: 600 }), n2 = B(h, "Temperature 2: the words come closer", 72, yN + 10, 936, 50, 2, { fontWeight: 600, color: VERM }); show(n1, t1); hide(n1, t2, 0.1); show(n2, t2 + 0.1); }
      if (m === "topk" || m === "topp") { const keep = m === "topk" ? 3 : 2, tt = at(sc, m === "topk" ? 0.4 : 0.3);
        r.forEach((x, k) => { if (k >= keep) tl.to([x.l, x.b, x.v], { opacity: 0.16, duration: 0.3, immediateRender: false }, tt + 0.1 * (k - keep)); });
        const ln = mk("a", h, px({ left: 72, top: 500 + keep * 104 - 14, width: 936, height: 6, background: VERM, transformOrigin: "0 50%" })); P.grow(ln, tt - 0.1, 0.5);
        const n1 = B(h, m === "topk" ? "k = 3: always 3 words, sure or not" : `p = 0.7: the top 2 words already pass 70%`, 72, yN + 10, 936, 50, 2, { fontWeight: 600 }); show(n1, tt + 0.1); }
    });
  }
  offer(R.kind === "codewalk" ? last : last, lastSc);
  // persistent CTA strip
  mk("a", document.getElementById("root"), px({ left: 72, top: 1500, width: 936, height: 104, background: L === "blueprint" ? "#0f2c52" : L === "riso" ? "#2d4fa3" : "#14161f", borderRadius: 52, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, whiteSpace: "nowrap", font: '600 28px/1 "IBM Plex Sans", sans-serif', color: "#fff" }),
    'Follow + comment <span style="background:#ffd166;color:#1d1a16;padding:8px 18px;border-radius:10px;font-weight:800;letter-spacing:.04em">' + O.kw + '</span> → ' + O.strip);
  P.finish();
};
