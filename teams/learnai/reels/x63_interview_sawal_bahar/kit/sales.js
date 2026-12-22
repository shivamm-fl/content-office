/* Three sales reels (x63 leaked-paper feel, x64 AI off, x65 rejected files) on the look kit's dark look. Content y 240-1192, captions 1238-1440, CTA strip 1500. */
window.Sales = function (id) {
  const P = Look({ look: "dark", handle: "@ai.learnvora" });
  const { tl, ST, W, E, INK, INK2, VERM, a, mk, px, svg, show, hide, S, go, TOT } = P;
  const root = document.getElementById("root"), PAPER = "#f3eee2", DK = "#17150f", GOLD = "#ffd166", GREEN = "#36c26b", MONO = '"IBM Plex Mono", monospace', SANS = '"IBM Plex Sans", sans-serif', NOI = { immediateRender: false };
  const H = (h, t, x, y, s, css) => mk("a serif", h, px(Object.assign({ left: x, top: y, fontSize: s, lineHeight: 0.98, whiteSpace: "nowrap" }, css || {})), t);
  const B = (h, t, x, y, s, css) => mk("a", h, px(Object.assign({ left: x, top: y, font: `600 ${s}px/1.24 ${SANS}`, letterSpacing: "-.02em", color: INK }, css || {})), t);
  const M = (h, t, x, y, s, css) => mk("a", h, px(Object.assign({ left: x, top: y, font: `500 ${s}px/1.3 ${MONO}`, whiteSpace: "pre", color: "#e8e6df" }, css || {})), t);
  const box = (h, x, y, w, hh, css) => mk("a", h, px(Object.assign({ left: x, top: y, width: w, height: hh }, css || {})));
  const slam = (els, t, r) => { tl.set(els, { opacity: 0 }, 0); tl.fromTo(els, { opacity: 0, scale: 1.7, rotation: (r || 0) + 5 }, { opacity: 1, scale: 1, rotation: r || 0, duration: 0.2, ease: "power3.in", ...NOI }, t - 0.2); };
  const shake = (el, t, n) => { for (let i = 0; i < (n || 5); i++) tl.to(el, { x: (i % 2 ? -1 : 1) * (12 - i * 2), y: (i % 2 ? 6 : -6), duration: 0.045, ease: "none", ...NOI }, t + i * 0.045); tl.to(el, { x: 0, y: 0, duration: 0.06, ease: "none", ...NOI }, t + (n || 5) * 0.045); };
  const type = (el, txt, t, step) => { el.textContent = ""; [...txt].forEach((_, i) => tl.set(el, { textContent: txt.slice(0, i + 1) }, t + i * step)); return t + txt.length * step; };
  const erase = (el, txt, t, step) => { for (let i = txt.length - 1; i >= 0; i--) tl.set(el, { textContent: txt.slice(0, i) }, t + (txt.length - 1 - i) * step); return t + txt.length * step; };
  const blink = (el, t0, t1) => { for (let t = t0, on = 1; t < t1; t += 0.4, on = 1 - on) tl.set(el, { opacity: on }, t); };
  const red = (h, x, y, w, t) => { const s = svg(h, x, y, w, 30, `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M4,16 C${w * 0.3},4 ${w * 0.6},26 ${w - 6},10" fill="none" stroke="#d8261b" stroke-width="10" stroke-linecap="round"/>`); P.drawAll(s, t, 0.4); return s; };
  const stampAt = (h, t, x, y, rot, s, c) => mk("a", h, px({ left: x, top: y, border: `${Math.round(s / 10)}px solid ${c}`, color: c, padding: `${s * 0.1}px ${s * 0.26}px`, font: `800 ${s}px/1 "Instrument Serif", sans-serif`, textTransform: "uppercase", whiteSpace: "nowrap", transform: `rotate(${rot}deg)`, borderRadius: 8 }), t);

  // CTA strip, on screen the whole reel
  const strip = mk("a", root, px({ left: 72, top: 1500, width: 936, height: 104, background: INK, borderRadius: 52, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, whiteSpace: "nowrap", font: `600 29px/1 ${SANS}`, color: DK }),
    'Follow + comment <span style="background:#ff3b2f;color:#fff;padding:9px 20px;border-radius:10px;letter-spacing:.04em">REAL</span> → 282 interview Qs + answers');
  const black = box(root, 0, 0, 1080, 1920, { background: "#050506", zIndex: 60 }); tl.set(black, { opacity: 0 }, 0);

  // ---------- the offer: 282, 46 company labels as in the PDF, then the comment box ----------
  const CO = ["OpenAI", "Anthropic", "Palantir", "Scale AI", "Databricks", "Cohere", "Sierra", "Swiggy", "Apple", "Amazon", "Meta", "NVIDIA", "Salesforce", "Infosys", "Harvey", "Sarvam AI", "Meesho", "Flipkart", "Google / DeepMind", "ElevenLabs", "Adobe", "Microsoft", "Stripe", "Cognition", "Netflix", "Uber", "Airbnb", "LinkedIn", "Atlassian", "Amazon India", "Snowflake", "Mistral AI", "Razorpay", "Cursor", "Glean", "Hugging Face", "Labelbox", "Agentforce", "Ramp", "Spotify", "Zomato", "Perplexity", "Notion", "Decagon", "Retell AI", "Legora"];
  function offer(k, sc) {
    const h = S(k); go(k, ST[sc] - 0.14);
    const g1 = box(h, 0, 0, 1080, 1230), g2 = box(h, 0, 0, 1080, 1230), t1 = W(sc, "282"), t2 = W(sc, "46"), t3 = W(sc, "answers"), t4 = W(sc, "follow");
    const n = H(g1, "0", 66, 246, 320, { color: VERM, lineHeight: 0.9 }); P.count(n, 0, 282, Math.max(ST[sc] + 0.1, t1 - 0.45), 0.9, (v) => String(Math.round(v)));
    const l = H(g1, "real<br>interview<br>questions", 536, 252, 94); show(l, t1 + 0.1, { y: 14, d: 0.4 });
    const w = box(g1, 72, 588, 936, 470, { display: "flex", flexWrap: "wrap", gap: "11px 11px", alignContent: "flex-start" });
    CO.forEach((c, i) => { const d = document.createElement("div"); d.textContent = c; d.style.cssText = `font:600 25px/1 ${SANS};color:${INK};background:#20232c;border:2px solid ${a(0.2)};border-radius:9px;padding:12px 15px;white-space:nowrap`; w.appendChild(d); tl.set(d, { opacity: 0 }, 0); tl.fromTo(d, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power2.out", ...NOI }, t2 - 0.25 + i * 0.026); });
    const an = H(g1, "company-wise, answers ke saath", 72, 1096, 70, { color: GOLD }); show(an, t3 - 0.15, { y: 12, d: 0.35 });
    tl.to(g1, { opacity: 0, duration: 0.18, ...NOI }, t4 - 0.22); tl.set(g2, { opacity: 0 }, 0); tl.to(g2, { opacity: 1, duration: 0.18, ...NOI }, t4 - 0.12);
    box(g2, 72, 250, 936, 526, { background: "url(assets/kit_cover_16x9.png) 0 0 / 936px 526px no-repeat", borderRadius: 12 });
    const f = mk("a", g2, px({ left: 72, top: 806, width: 936, height: 100, borderRadius: 14, background: "#2f6df6", color: "#fff", font: `600 44px/100px ${SANS}`, textAlign: "center" }), "Follow @ai.learnvora");
    tl.fromTo(f, { scale: 1 }, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, ...NOI }, t4 + 0.15); tl.set(f, { textContent: "Following ✓", background: "#2a2d37" }, t4 + 0.38);
    const cb = box(g2, 72, 930, 936, 118, { borderRadius: 59, border: `4px solid ${INK}`, background: "#1a1c24" }), ph = B(g2, "Add a comment…", 118, 958, 46, { color: "#8f8b82" }), ty = B(g2, "", 118, 950, 58, { color: "#fff", letterSpacing: ".06em" }), tr = W(sc, "real") < t4 ? W(sc, "real", 1) : W(sc, "real");
    tl.set(ph, { opacity: 0 }, tr - 0.2); type(ty, "REAL", tr - 0.15, 0.1); const po = B(g2, "Post", 868, 958, 46, { color: "#6fa0ff" });
    const d = H(g2, "Link seedha DM mein", 72, 1084, 104, { color: GOLD }); show(d, W(sc, "link") - 0.15, { y: 12, d: 0.35 });
  }

  // ================= x63 =================
  if (id === "x63") {
    const page = (h, t, co, q, y, hh, s, rot) => { const p = box(h, 72, y, 936, hh, { background: PAPER, borderRadius: 6, boxShadow: "0 40px 70px -20px rgba(0,0,0,.9)" });
      H(p, co, 48, 34, 128, { color: "#c4261b" }); const tg = B(p, "asked in a real interview", 0, 66, 28, { left: "auto", right: 48, color: "#5c564a" }); B(p, q, 48, 182, s, { width: 840, color: DK, lineHeight: 1.18 }); slam(p, t, rot); shake(h, t, 4); return p; };
    { const h = S(0), hd = H(h, "AI interview<br>ke sawal bahar", 72, 246, 150);
      const EN = box(h, 0, 0, 1080, 1230), X = 130, Y = 640, ENV = "linear-gradient(170deg,#c99c64,#a97a42)";
      box(EN, X, Y, 820, 520, { background: "#5f431f", borderRadius: 10 });
      const T0 = W("A", "bahar") - 0.32, names = ["Infosys", "OpenAI", "Swiggy", "Meta", "Amazon", "Databricks", "Google", "Netflix", "Anthropic"], to = [[-560, -300, -34, 1.5], [540, -420, 28, 1.6], [-300, -760, -14, 1.9], [320, -820, 16, 1.7], [-640, 220, -50, 1.7], [660, 180, 44, 1.6], [0, -980, 4, 2.3], [-480, 620, 24, 2], [500, 640, -22, 2]];
      names.forEach((c, i) => { const p = box(EN, X + 230, Y + 40, 360, 440, { background: PAPER, borderRadius: 4, boxShadow: "0 20px 40px rgba(0,0,0,.6)", zIndex: i > 5 ? 6 : 2 }); H(p, c, 28, 26, 62, { color: "#c4261b" });
        for (let k = 0; k < 7; k++) box(p, 28, 116 + k * 42, [300, 280, 304, 220, 296, 260, 180][k], 13, { background: "rgba(23,21,15,.55)" });
        tl.set(p, { opacity: 0 }, 0); tl.set(p, { opacity: 1 }, T0 + 0.05); tl.fromTo(p, { x: 0, y: 0, rotation: 0, scale: 0.7 }, { x: to[i][0], y: to[i][1], rotation: to[i][2], scale: to[i][3], duration: 0.95 + (i % 3) * 0.12, ease: "power2.out", ...NOI }, T0 + 0.05 + (i % 4) * 0.05); tl.to(p, { opacity: 0, duration: 0.25, ...NOI }, T0 + 1.0); });
      const jag = Array.from({ length: 21 }, (_, i) => [i * 5, i % 2 ? 24 : 15]);
      const front = box(EN, X, Y, 820, 520, { background: ENV, borderRadius: 10, zIndex: 4, clipPath: `polygon(${jag.map(([x, y]) => x + "% " + y + "%").join(",")},100% 100%,0% 100%)` });
      const cap = box(EN, X, Y, 820, 520, { background: ENV, borderRadius: 10, zIndex: 5, clipPath: `polygon(0% 0%,100% 0%,${jag.slice().reverse().map(([x, y]) => x + "% " + (y + 0.3) + "%").join(",")})` });
      box(front, 0, 0, 820, 520, { background: "linear-gradient(90deg,rgba(0,0,0,.25),transparent 12%,transparent 88%,rgba(0,0,0,.25))" });
      for (const x of [90, 560]) box(front, x, 440, 170, 10, { background: "rgba(60,38,12,.5)" });
      const c = stampAt(front, "Confidential", 100, 214, -6, 118, "#a3160d"); tl.to(cap, { opacity: 0, duration: 0.1, ...NOI }, T0 + 0.75); tl.to(cap, { y: -900, x: 260, rotation: 38, duration: 0.7, ease: "power2.in", ...NOI }, T0); shake(EN, 0.25, 7); shake(EN, T0, 7);
      const tl1 = W("A", "leak"), st = svg(front, 80, 230, 660, 130, `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M10,96 L650,24" fill="none" stroke="#111" stroke-width="16" stroke-linecap="round"/>`); P.drawAll(st, tl1, 0.25); tl.to(c, { opacity: 0.4, duration: 0.2, ...NOI }, tl1 + 0.1);
      const pb = stampAt(EN, "Public", 330, Y + 300, 0, 170, "#fff"); pb.style.background = "#d8261b"; pb.style.zIndex = 7; slam(pb, W("A", "nahi") + 0.2, 4);
      const t5 = W("A", "jo") - 0.1; tl.to(EN, { opacity: 0, y: 160, duration: 0.3, ease: "power2.in", ...NOI }, t5);
      ["Infosys", "Swiggy", "OpenAI"].forEach((n, i) => { const y = 640 + i * 184, p = box(h, 72, y, 936, 164, { background: PAPER, borderRadius: 10 }); const av = box(p, 30, 32, 100, 100, { borderRadius: 50, background: "#cfc6b2" }); box(p, 63, 50, 34, 34, { borderRadius: 17, background: "#8b8372" }); box(p, 48, 92, 64, 28, { borderRadius: "32px 32px 0 0", background: "#8b8372" });
        B(p, `My ${n} interview`, 160, 26, 48, { color: DK, whiteSpace: "nowrap" }); B(p, "posted by a candidate, open to everyone", 160, 94, 32, { color: "#6b6455", whiteSpace: "nowrap" }); show(p, [t5 + 0.3, W("A", "unhonne"), W("A", "internet") - 0.15][i], { y: 60, d: 0.4 }); });
    }
    { const h = S(1), t = ST.B + 0.05; go(1, ST.B - 0.14); page(h, t + 0.1, "Infosys", "Compare RAG with fine-tuning. When would you pick each?", 256, 470, 62, -1);
      const l = box(h, 72, 790, 450, 330, { background: "#1c2f52", borderRadius: 12 }), r = box(h, 558, 790, 450, 330, { background: "#4c1f1b", borderRadius: 12 });
      H(l, "RAG", 32, 26, 120); B(l, "facts change often", 32, 176, 42, { width: 390 }); H(r, "Fine-tuning", 32, 48, 76); B(r, "behaviour must change", 32, 176, 42, { width: 390 });
      const q = [...l.querySelectorAll(".a")].slice(1).concat([...r.querySelectorAll(".a")].slice(1)); show(l, W("B", "rag") - 0.1, { y: 40, d: 0.35 }); show(r, W("B", "fine-tuning") - 0.1, { y: 40, d: 0.35 }); show(q, W("B", "kaunsa") - 0.05, { y: 10, d: 0.3 }); }
    { const h = S(2); go(2, ST.C - 0.14); page(h, ST.C + 0.15, "Swiggy", "How do you stop your agent from hallucinating a successful order when the tool call failed?", 256, 460, 54, 1);
      const lg = box(h, 72, 768, 936, 150, { background: "#2a0f0d", border: "3px solid #ff3b2f", borderRadius: 12 }); M(lg, "place_order()", 34, 26, 40); M(lg, "FAILED: no order created", 34, 78, 40, { color: "#ff7a6f" }); show(lg, W("C", "fail") - 0.15, { y: 20, d: 0.3 });
      const bb = box(h, 300, 960, 708, 176, { background: "#1f7a44", borderRadius: "34px 34px 6px 34px" }); B(bb, "AI agent", 38, 22, 30, { color: "#c9f2d8" }); B(bb, "Order placed! 🎉", 38, 68, 64, { color: "#fff", whiteSpace: "nowrap" }); slam(bb, W("C", "ho") - 0.05, 0); shake(lg, W("C", "kaise"), 7); }
    { const h = S(3); go(3, ST.D - 0.14); page(h, ST.D + 0.15, "OpenAI", "How do you know your AI system is actually working well?", 256, 440, 62, -1);
      ["Are the answers right?", "Are users happy?", "Still right after the last change?"].forEach((x, i) => { const y = 752 + i * 142, c = box(h, 72, y, 936, 122, { background: "#181a21", border: `2px solid ${a(0.2)}`, borderRadius: 12 }); B(c, x, 36, 32, 46, { whiteSpace: "nowrap" }); const q = H(c, "?", 852, 8, 108, { color: VERM }), t = [W("D", "tumhara"), W("D", "sahi"), W("D", "chal")][i]; show(c, t - 0.2, { y: 16, d: 0.3 }); slam(q, t + 0.45, 0); }); }
    { const h = S(4); go(4, ST.E - 0.14);
      box(h, 0, 236, 1080, 960, { background: "radial-gradient(ellipse 620px 480px at 50% 26%, #3a3322, transparent 75%)" }); box(h, 0, 1050, 1080, 146, { background: "#1a1814" });
      const door = box(h, 370, 372, 340, 680, { background: "#4a3620", border: "10px solid #2b1f11" }); box(door, 40, 60, 240, 230, { background: "#f7e2a8", boxShadow: "0 0 90px 20px rgba(247,226,168,.45)" }); box(door, 268, 380, 24, 60, { background: "#d9b25f", borderRadius: 8 });
      const sg = mk("a", h, px({ left: 290, top: 262, width: 500, height: 86, background: "#d8261b", borderRadius: 8, font: `800 68px/86px "Instrument Serif", sans-serif`, textTransform: "uppercase", textAlign: "center", color: "#fff" }), "Interview room");
      const chair = (x) => svg(h, x, 690, 260, 430, `<g fill="#6d7486"><rect x="40" y="0" width="180" height="170" rx="14"/><rect x="60" y="170" width="16" height="60"/><rect x="184" y="170" width="16" height="60"/><rect x="14" y="226" width="232" height="34" rx="8" fill="#8a92a6"/><rect x="26" y="260" width="18" height="168"/><rect x="216" y="260" width="18" height="168"/></g>`);
      const c1 = chair(56), c2 = chair(764), y1 = H(h, "You", 56, 570, 100, { width: 260, textAlign: "center" }), y2 = H(h, "The other one", 754, 616, 50, { width: 280, textAlign: "center", whiteSpace: "nowrap" });
      const z = mk("a", h, px({ left: 56, top: 836, width: 260, textAlign: "center", font: `800 58px/1 "Instrument Serif"`, color: "#7d1009" }), "0 / 282"), zl = B(h, "read", 56, 950, 40, { width: 260, textAlign: "center", color: "#fff" }); z.style.top = "748px"; zl.remove();
      slam(z, W("E", "nahi") + 0.1, 0);
      const stk = box(h, 784, 706, 220, 214, {}); for (let i = 0; i < 12; i++) box(stk, (i * 7) % 11 - 5, 196 - i * 17, 220, 15, { background: i % 2 ? "#f3eee2" : "#d9d1bd", borderRadius: 2 }); const lb = mk("a", stk, px({ left: 18, top: 64, width: 184, background: "#d8261b", color: "#fff", font: `800 62px/78px "Instrument Serif"`, textAlign: "center" }), "282 Q&A");
      const td = W("E", "padh", 0) < W("E", "usne") ? W("E", "liya") - 0.15 : W("E", "padh"); tl.set(stk, { opacity: 0 }, 0); tl.set(stk, { opacity: 1 }, td - 0.35); tl.fromTo(stk, { y: -520 }, { y: 0, duration: 0.35, ease: "power3.in", ...NOI }, td - 0.35); shake(h, td, 6);
      const dim = box(h, 0, 236, 540, 960, { background: "linear-gradient(90deg,rgba(5,5,6,.8),rgba(5,5,6,.55) 60%,transparent)" }); tl.set(dim, { opacity: 0 }, 0); tl.to(dim, { opacity: 1, duration: 0.5, ...NOI }, td + 0.05); }
    offer(5, "F");
  }

  // ================= x64 =================
  if (id === "x64") {
    const editor = (h, y, hh, file) => { const e = box(h, 40, y, 1000, hh, { background: "#12141b", border: `2px solid ${a(0.16)}`, borderRadius: 16 }); box(e, 0, 0, 996, 70, { background: "#1c1f29", borderRadius: "14px 14px 0 0" }); ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => box(e, 28 + i * 36, 25, 20, 20, { borderRadius: 10, background: c })); M(e, file, 160, 16, 28, { color: "#aaa79d" }); return e; };
    const toggle = (h, x, y, on) => { const t = box(h, x, y, 190, 96, { borderRadius: 48, background: on ? GREEN : "#3a3d48" }), k = box(t, 8, 8, 80, 80, { borderRadius: 40, background: "#fff" }); if (on) tl.set(k, { x: 94 }, 0); return { t, k }; };
    { const h = S(0), hd = H(h, "AI band.<br>Ab code likho.", 72, 246, 158), e = editor(h, 610, 582, "train.py");
      const tg = toggle(h, 800, 282, 1), tb = W("A", "band"); M(h, "AI", 716, 300, 46, { color: "#fff" });
      const code = [["import numpy as np", 0], ["", 0], ["def train(X, y, lr=0.01):", 0], ["    w = np.zeros(X.shape[1])", 0], ["    for step in range(1000):", 0], ["        pred = X @ w", 1], ["        err  = pred - y", 1], ["        grad = X.T @ err / len(y)", 1], ["        w    = w - lr * grad", 1], ["    return w", 1]];
      const ls = code.map(([x, g], i) => M(e, x, 40, 92 + i * 47, 36, { color: g ? "#b79cff" : "#e8e6df" }));
      const pill = mk("a", e, px({ left: 660, top: 14, width: 310, height: 44, borderRadius: 22, background: "#7c4dff", color: "#fff", font: `600 26px/44px ${SANS}`, textAlign: "center" }), "AI is writing…");
      tl.to(tg.k, { x: 0, duration: 0.12, ease: "power3.in", ...NOI }, tb); tl.to(tg.t, { background: "#d8261b", duration: 0.12, ...NOI }, tb); tl.set(pill, { textContent: "AI is off", background: "#d8261b" }, tb + 0.12); shake(h, tb + 0.1, 6);
      const td = W("A", "likho") - 0.1; ls.slice().reverse().forEach((l, i) => tl.set(l, { opacity: 0 }, td + i * 0.06));
      const T0 = 2.85, T1 = ST.B; tl.set(black, { opacity: 1 }, T0); tl.set(black, { opacity: 0 }, T1 + 0.02);
      const cu = box(black, 82, 716, 22, 52, { background: "#fff" }); blink(cu, T0 + 0.25, T1); tl.set(cu, { opacity: 0 }, T0); }
    { const h = S(1); go(1, 3.0); const e = editor(h, 560, 632, "gradient_descent.py"), hd = H(h, "Sarvam AI", 72, 246, 190), sb = B(h, "live, in front of the interviewer", 72, 452, 46, { color: INK2 }), t = W("B", "sarvam"); show([hd, sb], t - 0.15, { y: 14, d: 0.35, st: 0.06 });
      const c = [["# gradient descent", W("B", "gradient") - 0.15], ["# from scratch", W("B", "scratch") - 0.15], ["# autocomplete: OFF", W("B", "autocomplete") - 0.1]];
      c.forEach(([x, tt], i) => type(M(e, "", 40, 104 + i * 74, 54, { color: i === 2 ? "#ff7a6f" : "#8fd694" }), x, tt, 0.025));
      const l = M(e, "", 40, 104, 54), cu = box(e, 40, 108, 22, 60, { background: "#fff" }); blink(cu, 4.6, c[0][1]); tl.set(cu, { opacity: 0 }, c[0][1]);
      const g = M(e, "", 40, 366, 54), g2 = box(e, 40, 370, 22, 60, { background: "#fff" }), word = "def gradient_"; tl.set(g2, { opacity: 0 }, 0); const t0 = c[1][1] + 0.4; tl.set(g2, { opacity: 1 }, t0);
      const cw = 32.4, step = (n, tt) => { tl.set(g, { textContent: word.slice(0, n) }, tt); tl.set(g2, { x: n * cw }, tt); }; let tt = t0; [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0, 0, 0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0].forEach((n) => { step(n, tt); tt += 0.08; });
      const wl = B(e, "Nothing? The interviewer is watching.", 40, 500, 44, { color: GOLD, whiteSpace: "nowrap" }); show(wl, ST.B + 0.2, { y: 10, d: 0.3 }); }
    { const h = S(2); go(2, ST.C - 0.14); H(h, "Sierra", 72, 246, 190); B(h, "live coding round", 72, 452, 46, { color: INK2 });
      const ck = mk("a", h, px({ left: 72, top: 540, width: 936, height: 270, background: "#12141b", border: `2px solid ${a(0.16)}`, borderRadius: 16, font: `800 250px/270px "Instrument Serif"`, textAlign: "center", color: INK, letterSpacing: ".02em" }), "60:00");
      for (let i = 1; i < 6; i++) tl.set(ck, { textContent: "59:" + String(60 - i).padStart(2, "0") }, W("C", "ghanta") - 0.2 + i * 0.55); tl.to(ck, { color: VERM, duration: 0.2, ...NOI }, W("C", "ghanta"));
      [["Look up syntax", "Allowed", GREEN, "#17301f", W("C", "syntax")], ["Use AI", "Not allowed", VERM, "#36130f", W("C", "ai", 0) - 0.1]].forEach(([x, y, c, bg, t], i) => { const r = box(h, 72, 850 + i * 172, 936, 150, { background: bg, border: `3px solid ${c}`, borderRadius: 14 }); B(r, x, 38, 40, 54, { whiteSpace: "nowrap" }); H(r, y, 0, 34, 80, { left: "auto", right: 38, color: c }); i ? slam(r, t + 0.25, 0) : show(r, t - 0.1, { y: 16, d: 0.3 }); }); }
    { const h = S(3); go(3, ST.D - 0.14); H(h, "Meta", 72, 246, 190); B(h, "AI-enabled coding round", 72, 452, 46, { color: INK2 });
      const r = box(h, 72, 540, 936, 150, { background: "#17301f", border: `3px solid ${GREEN}`, borderRadius: 14 }); B(r, "Use AI", 38, 40, 54); H(r, "Allowed", 0, 34, 80, { left: "auto", right: 38, color: GREEN }); show(r, W("D", "ai") - 0.1, { y: 16, d: 0.3 });
      const t = W("D", "test"), tm = box(h, 72, 730, 936, 190, { background: "#2a0f0d", border: `3px solid ${VERM}`, borderRadius: 14 }); M(tm, "$ pytest", 36, 24, 42, { color: "#aaa79d" }); M(tm, "FAILED  test_digits_input", 36, 98, 50, { color: "#ff7a6f" }); slam(tm, t, 0); shake(h, t, 6);
      const q = H(h, "“Why is this<br>test failing?”", 72, 958, 122); show(q, W("D", "kyun") - 0.2, { y: 14, d: 0.35 }); }
    { const h = S(4); go(4, ST.E - 0.14); const h1 = H(h, "Cursor bana dega.", 72, 250, 126, { color: "#8f8b82" }), t = W("E", "interview"), h2 = H(h, "Samjhana<br>tumhe padega.", 72, 400, 150); show(h2, t - 0.1, { y: 16, d: 0.35 });
      const l = mk("a", h, px({ left: 40, top: 776, width: 1000, height: 150, background: "#12141b", border: `2px solid ${a(0.2)}`, borderRadius: 16, font: `500 82px/150px ${MONO}`, textAlign: "center", whiteSpace: "pre", color: "#fff" }), ""); type(l, "w = w - lr * grad", ST.E + 0.15, 0.06);
      [["w", "what the model learns"], ["lr", "how big each step is"], ["grad", "which way the error grows"]].forEach(([x, y], i) => { const yy = 962 + i * 76, m = M(h, x, 72, yy, 48, { color: GOLD }), b = B(h, y, 250, yy, 46, { whiteSpace: "nowrap" }); show([m, b], t + 0.35 + i * 0.35, { y: 10, d: 0.3 }); }); }
    offer(5, "F");
  }

  // ================= x65 =================
  if (id === "x65") {
    const FO = "linear-gradient(175deg,#dcb878,#c39a55)", GO = "#d8261b";
    const file = (h, n, co, y) => { const g = box(h, 0, 0, 1080, 1230); mk("a", g, px({ left: 72, top: y, width: 300, height: 90, background: "#d2ac69", borderRadius: "16px 16px 0 0", font: `800 62px/92px "Instrument Serif"`, textTransform: "uppercase", color: DK, textAlign: "center" }), "File " + n); box(g, 52, y + 74, 976, 1192 - y - 74, { background: FO, borderRadius: 12 }); const p = box(g, 80, y + 100, 920, 1192 - y - 128, { background: PAPER, borderRadius: 4, boxShadow: "0 10px 30px rgba(0,0,0,.35)" }); if (co) H(p, co, 44, 40, 128, { color: DK }); return { g, p }; };
    const why = (p, l, x, t) => { const k = B(p, l, 44, 634, 34, { color: "#7a7263" }), b = H(p, x, 44, x.length > 20 ? 692 : 684, x.length > 20 ? 78 : 92, { color: GO }); show([k, b], t, { y: 12, d: 0.3 }); return red(p, 44, 778, 700, t + 0.3); };
    { const h = S(0); H(h, "4 log reject hue.<br>Kahan atke?", 72, 256, 130);
      const D = [["Databricks", "data store?"], ["OpenAI", "no break"], ["Cohere", "too deep, too soon"], ["Palantir", "too much help"]], ts = [0.42, 0.82, 1.22, 1.62];
      D.forEach(([c, n], i) => { const x = 60 + (i % 2) * 490, y = 600 + (i >> 1) * 300, g = box(h, x, y, 470, 280, {}); box(g, 0, 0, 190, 60, { background: "#d2ac69", borderRadius: "12px 12px 0 0" }); H(g, "File " + (i + 1), 34, 8, 44, { color: DK }); box(g, 0, 46, 470, 234, { background: FO, borderRadius: 10 }); H(g, c, 28, 66, 76, { color: DK });
        const nt = mk("a", g, px({ left: 28, top: 218, font: '700 50px/1 "Caveat"', color: "#5a1a10", whiteSpace: "nowrap" }), n), s = stampAt(g, "Rejected", 76, 152, 0, 74, GO); s.style.background = "rgba(243,238,226,.92)"; slam(s, ts[i] + 0.1, -7 + i * 4); shake(g, ts[i] + 0.1, 5);
        tl.to(s, { y: -158, x: 104, scale: 0.6, rotation: 0, duration: 0.25, ...NOI }, W("A", "khud") - 0.2); show(nt, W("A", "khud") + i * 0.17, { y: 8, d: 0.25 }); }); }
    { const h = S(1); go(1, ST.B - 0.14); const { p } = file(h, 1, "Databricks", 250); B(p, "AI engineer", 0, 82, 42, { left: "auto", right: 44, color: "#6b6455" }); const q = B(p, "Asked: design a chat app", 44, 196, 54, { color: DK, whiteSpace: "nowrap" }); show(q, W("B", "chat") - 0.2, { y: 10, d: 0.3 });
      const t = W("B", "chat"); [["Hi!", 44, 300, "#dfe6f5", 200], ["Free today?", 130, 392, "#1f7a44", 300], ["Yes, 5 pm", 44, 484, "#dfe6f5", 260]].forEach(([x, xx, y, c, w], i) => { const b = mk("a", p, px({ left: xx, top: y, width: w, height: 76, background: c, borderRadius: 24, font: `600 40px/76px ${SANS}`, textAlign: "center", color: i === 1 ? "#fff" : DK }), x); show(b, t + 0.15 + i * 0.22, { y: 14, d: 0.25 }); });
      const ar = svg(p, 450, 410, 130, 40, `<path class="dr" pathLength="1" style="stroke-dasharray:1" d="M4,20 H120 M96,4 L122,20 L96,36" fill="none" stroke="${DK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`), td = W("B", "data"); P.drawAll(ar, td - 0.1, 0.3);
      const db = svg(p, 610, 300, 260, 270, `<path d="M10,46 V224 C10,250 70,262 130,262 S250,250 250,224 V46" fill="#fff" stroke="${DK}" stroke-width="7"/><ellipse cx="130" cy="46" rx="120" ry="38" fill="#fff" stroke="${DK}" stroke-width="7"/>`); show(db, td, { y: 0, d: 0.3 }); const qq = H(p, "?", 700, 386, 170, { color: GO }); slam(qq, W("B", "kaise") + 0.1, 0); shake(db, W("B", "kaise") + 0.1, 6);
      why(p, "got stuck here", "How to store the data", W("B", "vahin")); }
    { const h = S(2); go(2, ST.C - 0.14); const { p } = file(h, 2, "OpenAI", 250); const bl = (x, t, l) => { const b = mk("a", p, px({ left: x, top: 220, width: 410, height: 170, background: "#1c2f52", borderRadius: 10, color: "#fff", font: `800 96px/170px "Instrument Serif"`, textAlign: "center" }), l); show(b, t, { y: 0, d: 0.3 }); return b; };
      bl(44, W("C", "ghante") - 0.2, "60 min"); const b2 = bl(466, W("C", "doosra") - 0.35, "60 min"); shake(p, W("C", "doosra") - 0.3, 5); const nb = H(p, "no break", 330, 400, 76, { color: GO }); show(nb, W("C", "break") - 0.1, { y: -10, d: 0.3 });
      const bat = box(p, 44, 506, 780, 92, { border: `7px solid ${DK}`, borderRadius: 14 }), bf = box(bat, 8, 8, 750, 62, { background: "#2c9a57", borderRadius: 5, transformOrigin: "0 50%" }); box(p, 828, 530, 20, 44, { background: DK, borderRadius: 4 }); const t = W("C", "ek"); tl.fromTo(bf, { scaleX: 1 }, { scaleX: 0.06, duration: W("C", "thak") - t + 0.2, ease: "none", ...NOI }, t); tl.to(bf, { background: GO, duration: 0.3, ...NOI }, W("C", "break"));
      why(p, "what the candidate blamed", "Too tired to think", W("C", "dimag") - 0.05); }
    { const h = S(3); go(3, ST.D - 0.14); const { p } = file(h, 3, "Cohere", 250); const cell = (x, y, w, t, on) => mk("a", p, px({ left: x, top: y, width: w, height: 88, border: `6px ${on ? "solid" : "dashed"} ${on ? GO : "#a79e8a"}`, background: on ? "#fff" : "transparent", borderRadius: 10, font: `600 36px/76px ${SANS}`, textAlign: "center", color: on ? DK : "#a79e8a" }), t);
      const top = cell(300, 216, 320, "the full design", 0), md = [44, 326, 608].map((x, i) => cell(x, 356, 268, ["search", "answer", "report"][i], 0)); svg(p, 0, 304, 920, 52, `<path d="M460,2 V26 M178,50 V26 H742 V50 M460,26 V50" fill="none" stroke="#a79e8a" stroke-width="5"/>`);
      svg(p, 0, 444, 920, 50, `<path d="M178,2 V48" stroke="#a79e8a" stroke-width="5"/>`); const lf = cell(44, 496, 268, "cache key", 1); slam(lf, W("D", "detail"), 0); const ty = B(p, "started here", 340, 516, 42, { color: GO }); show(ty, W("D", "ghus"), { y: 0, d: 0.25 });
      const tp = W("D", "poora"); for (let i = 0; i < 4; i++) tl.to([top, ...md], { borderColor: i % 2 ? "#a79e8a" : GO, color: i % 2 ? "#a79e8a" : GO, duration: 0.1, ...NOI }, tp + i * 0.22);
      why(p, "should come first", "The big picture", W("D", "pehle") - 0.05); }
    { const h = S(4); go(4, ST.E - 0.14); const { p } = file(h, 4, "Palantir", 250); const lb = box(p, 44, 226, 832, 130, { background: "#12141b", borderRadius: 10 }); M(lb, "import new_library  # ???", 34, 36, 44, { color: "#e8e6df" }); show(lb, W("E", "nayi") - 0.1, { y: 14, d: 0.3 });
      const t = W("E", "interviewer"); B(p, "hints taken from the interviewer", 44, 394, 38, { color: "#6b6455", whiteSpace: "nowrap" }); for (let i = 0; i < 6; i++) { const c = mk("a", p, px({ left: 44 + i * 140, top: 462, width: 118, height: 118, borderRadius: 59, background: i > 2 ? GO : "#2b2a26", color: "#fff", font: `800 76px/118px "Instrument Serif"`, textAlign: "center" }), "?"); slam(c, t + 0.1 + i * 0.17, 0); }
      why(p, "in their own words", "Leaned on them too much", W("E", "madad") - 0.05); }
    { const h = S(5); go(5, ST.F - 0.14); const { p } = file(h, 5, "", 250); const nm = H(p, "Name", 44, 60, 110, { color: DK }); box(p, 44, 430, 832, 8, { background: DK }); for (let i = 0; i < 4; i++) box(p, 44, 520 + i * 74, [832, 760, 800, 420][i], 6, { background: "rgba(23,21,15,.16)" });
      const e = B(p, "empty", 44, 200, 60, { color: "#a79e8a" }); show(e, W("F", "khaali") - 0.1, { y: 0, d: 0.25 }); const t = W("F", "apna"); tl.to(e, { opacity: 0, duration: 0.15, ...NOI }, t - 0.2);
      const pen = svg(p, 60, 200, 700, 230, `<g fill="none" stroke="${GO}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path class="dr" pathLength="1" style="stroke-dasharray:1" d="M10,24 L170,14 M90,20 L82,200"/><path class="dr" pathLength="1" style="stroke-dasharray:1" d="M230,20 C216,150 240,204 300,200 C362,196 376,130 372,18"/><path class="dr" pathLength="1" style="stroke-dasharray:1" d="M440,200 L456,20 L524,130"/></g>`), ps = [...pen.querySelectorAll(".dr")];
      tl.set(pen, { opacity: 0 }, 0); tl.set(pen, { opacity: 1 }, t); ps.forEach((q, i) => { tl.set(q, { strokeDashoffset: 1, opacity: 0 }, 0); tl.set(q, { opacity: 1 }, t + i * 0.36); tl.fromTo(q, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.32, ease: "none", ...NOI }, t + i * 0.36); });
      const T0 = P.R.ph.F[1].e + 0.1; tl.set(black, { opacity: 1 }, T0); tl.set(black, { opacity: 0.35 }, T0 + 0.1); tl.set(black, { opacity: 1 }, T0 + 0.17); tl.set(black, { opacity: 0 }, ST.G - 0.02); }
    offer(6, "G");
  }
  P.finish();
};
