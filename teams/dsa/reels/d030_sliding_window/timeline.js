      // array rows and window boxes built once from the real arrays (seek-safe), animated by the timeline
      const V = "#A78BFA", CY = "#5BC0EB", RED = "#E8596B", GRN = "#4CC38A", GOLD = "#F2B544", MUT = "#8592AD";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const row = (sel, vals, o = {}) => {
        const host = q(sel), W = o.w || 140, G = o.g ?? 22, H = o.h || 140, top = o.top || 0, n = vals.length;
        const left0 = o.left0 ?? (1080 - (n * W + (n - 1) * G)) / 2, x = (i) => left0 + i * (W + G);
        const cells = vals.map((v, i) => el("cell", host, { left: x(i) + "px", top: top + "px", width: W + "px", height: H + "px", fontSize: (o.fs || 64) + "px" }, String(v)));
        const idx = o.idx ? vals.map((v, i) => el("ix", host, { left: x(i) + "px", width: W + "px", top: (top + H + 10) + "px" }, String(i))) : [];
        return { host, cells, idx, x, W, G, H, top, cx: (i) => x(i) + W / 2 };
      };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };
      const P = 14;
      const win = (r, i, k, color) => el("win", r.host, { left: (r.x(i) - P) + "px", top: (r.top - P) + "px", width: (k * r.W + (k - 1) * r.G + 2 * P) + "px", height: (r.H + 2 * P) + "px", borderColor: color || GOLD });
      const slide = (r, box, i, t, d) => tl.to(box, { left: r.x(i) - P, duration: d ?? 0.45, ease: "power2.inOut" }, t);
      const border = (c, color, t, d) => tl.to(c, { borderColor: color, duration: d ?? 0.2 }, t);
      const badge = (r, i, txt, color, t) => { const b = hid(el("bdg", r.host, { left: (r.cx(i) - 35) + "px", top: (r.top - 100) + "px", background: color }, txt)); show(b, t, { s: 1.4, y: 10 }); return b; };
      const A = [2, 1, 5, 1, 3, 2];

      // diagram: A
      // A: frame 0 = title + the array; a k=3 window sweeps across it
      tl.fromTo("#a_h", { scale: 1.05 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      const a = row("#a_row", A);
      const aw = win(a, 0, 3); tl.fromTo(aw, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.6);
      show("#a_k", at("A", "k") - 0.05, { s: 1.1 });
      slide(a, aw, 1, at("A", "window") - 0.1); slide(a, aw, 2, at("A", "window") + 0.45); slide(a, aw, 3, at("A", "dobara") + 0.3);
      show("#a_q", at("A", "dobara") - 0.1, { s: 1.06 });

      // diagram: B
      // B: the problem: rules, given cells on each spoken number, k = 3, answer 9 on 5,1,3
      show("#b_p", at("B", "problem") - 0.1, { s: 0.9 });
      show("#b_r1", at("B", "lagatar") - 0.1, { s: 1.1 }); show("#b_r2", at("B", "sabse") - 0.1, { s: 1.1 });
      show("#b_gl", at("B", "given") - 0.1, { s: 1 });
      const b = row("#b_g", A, { idx: true });
      [["two", 0], ["one", 0], ["five", 0], ["one", 1], ["three", 0], ["two", 1]].forEach(([w, n], i) => { hid(b.cells[i]); hid(b.idx[i]); show(b.cells[i], at("B", w, n) - 0.08, { s: 1.25, y: 0 }); tl.to(b.idx[i], { opacity: 1, duration: 0.2 }, at("B", w, n)); });
      show("#b_k", at("B", "equals") - 0.1, { s: 1.1 });
      const bw = hid(win(b, 2, 3, GRN)); tl.to(bw, { opacity: 1, duration: 0.25 }, at("B", "answer") - 0.05);
      [2, 3, 4].forEach((i) => border(b.cells[i], GRN, at("B", "five", 1) - 0.1));
      show("#b_a", at("B", "nine") - 0.1, { s: 1.1 });

      // diagram: C
      // C: brute force: the window stops at each start and its sum is added from scratch
      show("#c_t", at("C", "brute") - 0.1, { s: 1.15 });
      const c = row("#c_row", A);
      const cw = hid(win(c, 0, 3, RED)); tl.to(cw, { opacity: 1, duration: 0.25 }, at("C", "two", 0) - 0.2);
      const sums = [[8, "eight"], [7, "seven"], [9, "nine"], [6, "six"]];
      sums.forEach(([v, w], i) => {
        if (i) slide(c, cw, i, at("C", w) - 1.1, 0.35);
        const sv = hid(el("sumv", c.host, { left: c.x(i) + "px", width: (3 * c.W + 2 * c.G) + "px", top: (c.top + c.H + 24 + (i % 2) * 64) + "px", color: v === 9 ? GRN : "#E8EDF6" }, "= " + v));
        show(sv, at("C", w) - 0.08, { s: 1.2, y: 0 });
      });
      show("#c_add", at("C", "additions") - 0.15, { s: 1.06 });
      hide("#c_add", at("C", "hundred") - 0.25);
      tl.to(c.host.querySelectorAll(".sumv"), { opacity: 0, duration: 0.2 }, at("C", "hundred") - 0.25);
      show("#c_n", at("C", "hundred") - 0.1, { s: 1.05 });
      show("#c_m", at("C", "ninety-nine") - 0.1, { s: 1.1 });
      show("#c_o", at("C", "o") - 0.1, { s: 1.3 });
      show("#c_run", at("C", "python") - 0.1, { s: 1.06 });

      // diagram: D
      // D: the overlap: window 1 (2,1,5) over window 2 (1,5,1), the shared 1 and 5 outlined red
      show("#d_t", at("D", "bottleneck") - 0.1, { s: 1.12 });
      const d1 = row("#d_r1", [2, 1, 5], { left0: 160 }), d2 = row("#d_r2", [1, 5, 1], { left0: 160 + 162 });
      show("#d_l1", at("D", "pahli") - 0.1, { s: 1 });
      d1.cells.forEach((cl, i) => { cl.style.borderColor = GOLD; hid(cl); show(cl, at("D", "pahli") + 0.15 + i * 0.12, { s: 1.2, y: 0 }); });
      show("#d_l2", at("D", "doosri") - 0.1, { s: 1 });
      d2.cells.forEach((cl, i) => { cl.style.borderColor = CY; hid(cl); show(cl, at("D", "doosri") + 0.1 + i * 0.12, { s: 1.2, y: 0 }); });
      const ov = hid(el("win", d1.host, { left: (d1.x(1) - P) + "px", top: (-P) + "px", width: (2 * 140 + 22 + 2 * P) + "px", height: (180 + 140 + 2 * P) + "px", borderColor: RED }));
      tl.to(ov, { opacity: 1, duration: 0.25 }, at("D", "one", 3) - 0.1);
      [d1.cells[1], d1.cells[2], d2.cells[0], d2.cells[1]].forEach((cl) => tl.to(cl, { backgroundColor: "#3A1E2A", duration: 0.25 }, at("D", "one", 3)));
      show("#d_c", at("D", "dobara") - 0.1, { s: 1.08 });

      // diagram: E
      // E: slide: one cell in (+), one cell out (−), the formula builds term by term
      show("#e_t", at("E", "khiskao") - 0.4, { s: 1.1 });
      const e = row("#e_row", A);
      const ew = win(e, 0, 3);
      slide(e, ew, 1, at("E", "khiskao"), 0.6);
      badge(e, 3, "+", GRN, at("E", "andar") - 0.1); border(e.cells[3], GRN, at("E", "andar"));
      badge(e, 0, "−", RED, at("E", "bahar") - 0.1); border(e.cells[0], RED, at("E", "bahar")); tl.to(e.cells[0], { opacity: 0.45, duration: 0.3 }, at("E", "bahar") + 0.2);
      show("#e_f", at("E", "new") - 0.1, { s: 1.05 });
      tl.fromTo("#e_f .g2", { opacity: 0 }, { opacity: 1, duration: 0.25 }, at("E", "plus") - 0.05);
      tl.fromTo("#e_f .r2", { opacity: 0 }, { opacity: 1, duration: 0.25 }, at("E", "minus") - 0.05);
      show("#e_c", at("E", "kinare") - 0.2, { s: 1.06 });
      tl.to(ew, { borderWidth: 12, duration: 0.25, yoyo: true, repeat: 3 }, at("E", "kinare"));

      // diagram: F
      // F: dry run: window slides three times; equation, sum and best change on the words
      show("#f_t", at("F", "dry") - 0.1, { s: 1.1 });
      const f = row("#f_row", A);
      const fw = hid(win(f, 0, 3)); tl.to(fw, { opacity: 1, duration: 0.25 }, at("F", "pahli") - 0.05);
      show("#f_sum", at("F", "sum") - 0.15, { s: 1.05 }); show("#f_best", at("F", "best") - 0.15, { s: 1.05 });
      const stack = (sel, vals) => vals.map(([v, t, t2, col]) => { const n = hid(el("v", q(sel), { color: col || "#E8EDF6" }, String(v))); show(n, t, { s: 1.3, y: 0 }); if (t2) hide(n, t2 - 0.05, 0.1); return n; });
      const t7 = at("F", "seven"), t9 = at("F", "nine"), t6 = at("F", "six"), tb9 = at("F", "best", 1);
      stack("#f_sum", [[8, at("F", "eight", 0) - 0.05, t7], [7, t7, t9], [9, t9, t6], [6, t6, null]]);
      stack("#f_best", [[8, at("F", "eight", 1) - 0.05, tb9, GRN], [9, tb9, null, GRN]]);
      const eqs = [["8 + 1 − 2 = 7", "one", 1, "seven"], ["7 + 3 − 1 = 9", "three", 0, "nine"], ["9 + 2 − 5 = 6", "two", 1, "six"]];
      const steps = [["one", 1, "two", 1, 1, 3, 0], ["three", 0, "one", 3, 2, 4, 1], ["two", 3, "five", 1, 3, 5, 2]];
      steps.forEach(([wIn, nIn, wOut, nOut, pos, iIn, iOut], k) => {
        const tIn = at("F", wIn, nIn), tOut = at("F", wOut, nOut);
        slide(f, fw, pos, tIn - 0.15);
        tl.to(f.cells[iIn], { borderColor: GRN, duration: 0.2 }, tIn); tl.to(f.cells[iOut], { borderColor: RED, duration: 0.2 }, tOut);
        tl.to([f.cells[iIn], f.cells[iOut]], { borderColor: "#26324B", duration: 0.2 }, (k < 2 ? at("F", steps[k + 1][0], steps[k + 1][1]) : at("F", "answer")) - 0.3);
        const eq = hid(el("eq", q("#f_eq"), { top: "0px" }, eqs[k][0]));
        show(eq, tIn - 0.05, { s: 1.05, y: 0 }); if (k < 2) hide(eq, at("F", steps[k + 1][0], steps[k + 1][1]) - 0.2, 0.1);
      });
      [2, 3, 4].forEach((i) => border(f.cells[i], GRN, at("F", "answer") - 0.1));
      show("#f_a", at("F", "answer") - 0.1, { s: 1.1 });

      // diagram: G
      // G: the code, line by line; a small row shows a[r] entering (+) and a[r-k] leaving (-)
      show("#g_t", at("G", "code") - 0.1, { s: 1.1 });
      show("#g_code", at("G", "code") + 0.1, { s: 0.97 });
      const HL = "rgba(167,139,250,.30)", lit = (id, t) => tl.to(id, { backgroundColor: HL, duration: 0.15 }, t), unlit = (id, t) => tl.to(id, { backgroundColor: "rgba(0,0,0,0)", duration: 0.15 }, t);
      lit("#g_l1", at("G", "s", 0) - 0.1); unlit("#g_l1", at("G", "phir") - 0.1);
      lit("#g_l2", at("G", "phir") - 0.1); unlit("#g_l2", at("G", "s", 1) - 0.1);
      lit("#g_l3", at("G", "s", 1) - 0.1); unlit("#g_l3", at("G", "best", 0) - 0.1);
      lit("#g_l4", at("G", "best", 0) - 0.1);
      const g = row("#g_row", A, { w: 104, g: 16, h: 104, fs: 50, idx: true });
      g.cells.forEach((cl) => hid(cl)); g.idx.forEach((cl) => hid(cl));
      tl.to([...g.cells, ...g.idx], { opacity: 1, duration: 0.3 }, at("G", "s", 1) - 0.3);
      const gw = hid(el("win", g.host, { left: (g.x(1) - 10) + "px", top: "-10px", width: (3 * 104 + 2 * 16 + 20) + "px", height: "124px" }));
      tl.to(gw, { opacity: 1, duration: 0.25 }, at("G", "s", 1) - 0.2);
      tl.to(g.cells[3], { borderColor: GRN, duration: 0.2 }, at("G", "a", 0) - 0.05); tl.to(g.cells[0], { borderColor: RED, duration: 0.2 }, at("G", "a", 1) - 0.05);
      const gr = hid(el("ix", g.host, { left: g.x(3) + "px", width: "104px", top: "150px", color: GRN, fontWeight: 700 }, "r")); tl.to(gr, { opacity: 1, duration: 0.2 }, at("G", "a", 0));
      const grk = hid(el("ix", g.host, { left: (g.x(0) - 20) + "px", width: "144px", top: "150px", color: RED, fontWeight: 700 }, "r−k")); tl.to(grk, { opacity: 1, duration: 0.2 }, at("G", "a", 1));
      tl.to(g.idx[3], { opacity: 0, duration: 0.1 }, at("G", "a", 0)); tl.to(g.idx[0], { opacity: 0, duration: 0.1 }, at("G", "a", 1));
      show("#g_run", at("G", "max") - 0.1, { s: 1, y: 10 });

      // diagram: H
      // H: our measured run: two bars, then complexity
      show("#h_t", at("H", "usi") - 0.1, { s: 1.04 });
      show("#h_bl", at("H", "usi") + 0.2, { s: 1, y: 10 }); wipe("#h_bb", at("H", "usi") + 0.3, 0.6);
      show("#h_sl", at("H", "two", 0) - 0.15, { s: 1, y: 10 }); wipe("#h_sb", at("H", "two", 0), 0.3);
      show("#h_io", at("H", "har") - 0.1, { s: 1.05 });
      show("#h_time", at("H", "time") - 0.1, { s: 1.08 });
      show("#h_space", at("H", "extra") - 0.1, { s: 1.08 });

      // diagram: I
      // I: signal, then a variable window: right edge grows, condition breaks, left edge shrinks
      show("#i_s", at("I", "signal") - 0.1, { s: 0.9 });
      show("#i_l", at("I", "lagatar") - 0.1, { s: 1.05 });
      show("#i_c1", at("I", "subarray") - 0.1, { s: 1.1 }); show("#i_c2", at("I", "substring") - 0.1, { s: 1.1 });
      show("#i_f", at("I", "size") - 0.15, { s: 1.05 });
      const ir = row("#i_row", ["a", "b", "c", "a", "d", "e", "f"], { w: 108, g: 14, h: 108, fs: 52 });
      ir.cells.forEach((cl) => hid(cl)); tl.to(ir.cells, { opacity: 1, duration: 0.3 }, at("I", "problems") - 0.2);
      const iw = hid(el("win", ir.host, { left: (ir.x(0) - 10) + "px", top: "-10px", width: "128px", height: "128px" }));
      tl.to(iw, { opacity: 1, duration: 0.2 }, at("I", "right") - 0.2);
      const wpx = (n) => n * 108 + (n - 1) * 14 + 20;
      tl.to(iw, { width: wpx(2), duration: 0.3, ease: "power2.out" }, at("I", "kinara") - 0.1);
      tl.to(iw, { width: wpx(3), duration: 0.3, ease: "power2.out" }, at("I", "badhate"));
      tl.to(iw, { width: wpx(4), duration: 0.3, ease: "power2.out" }, at("I", "jate"));
      show("#i_g", at("I", "right") - 0.1, { s: 1.06 });
      tl.to(iw, { borderColor: RED, duration: 0.2 }, at("I", "condition")); tl.to([ir.cells[0], ir.cells[3]], { borderColor: RED, duration: 0.2 }, at("I", "condition"));
      tl.to(iw, { left: ir.x(1) - 10, width: wpx(3), borderColor: GOLD, duration: 0.4, ease: "power2.inOut" }, at("I", "chhota") - 0.1);
      tl.to(ir.cells[0], { opacity: 0.4, borderColor: "#26324B", duration: 0.3 }, at("I", "chhota")); tl.to(ir.cells[3], { borderColor: "#26324B", duration: 0.3 }, at("I", "chhota"));
      show("#i_sh", at("I", "left") - 0.1, { s: 1.06 });
      show("#i_k", at("I", "kinare", 1) - 0.1, { s: 1.06 });

      // J: interview answer
      show("#j_chip", at("J", "interview") - 0.05, { s: 0.85 });
      show("#j_1", at("J", "andar") - 0.1, { s: 0.94 });
      show("#j_2", at("J", "bahar") - 0.1, { s: 0.94 });
      show("#j_3", at("J", "brute") - 0.1, { s: 0.94 });
      show("#j_4", at("J", "sliding") - 0.1, { s: 0.94 });

      // diagram: K
      // K: the question
      show("#k_t", at("K", "ab") - 0.1, { s: 1.05 });
      const kr = row("#k_row", [4, 2, 1, 7, 8, 1, 2], { w: 118, g: 16, h: 118, fs: 56 });
      [["four", 0], ["two", 0], ["one", 0], ["seven", 0], ["eight", 0], ["one", 1], ["two", 1]].forEach(([w, n], i) => { hid(kr.cells[i]); show(kr.cells[i], at("K", w, n) - 0.08, { s: 1.2, y: 0 }); });
      show("#k_k", at("K", "equals") - 0.15, { s: 1.1 });
      const kw = hid(el("win", kr.host, { left: (kr.x(0) - 10) + "px", top: "-10px", width: (2 * 118 + 16 + 20) + "px", height: "138px" }));
      tl.to(kw, { opacity: 1, duration: 0.2 }, at("K", "equals"));
      [1, 2, 3].forEach((i, k) => tl.to(kw, { left: kr.x(i) - 10, duration: 0.35, ease: "power2.inOut" }, at("K", "two", 2) + 0.2 + k * 0.45));
      show("#k_q", at("K", "sabse") - 0.1, { s: 1.06 });
      show("#k_c", at("K", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { window: "#A78BFA", sliding: "#A78BFA", andar: "good", bahar: "hot", plus: "good", minus: "hot", brute: "hot", bottleneck: "hot",
                       best: "gold", sum: "gold", subarray: "cyan", substring: "cyan", comment: "#A78BFA" } });
