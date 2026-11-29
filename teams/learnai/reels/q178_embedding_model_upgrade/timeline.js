      // pictures built once (seek-safe) and animated on the spoken words. old model = cyan, new model = gold
      const GOLD = "#F2B544", CY = "#5BC0EB", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD", EDGE = "#26324B";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };

      // A: frame 0 = the question; the post header, then the asked question with its Anthropic label
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      show("#a_p", at("A", "anthropic") + 0.05, { s: 0.94 });
      hide("#a_p", at("A", "embedding") - 0.3);
      show("#a_qs", at("A", "embedding") - 0.1, { s: 0.94 });
      tl.fromTo("#a_qs", { scale: 1 }, { scale: 1.05, duration: 4, ease: "none" }, at("A", "embedding") + 0.3);
      show("#a_n", at("A", "mix") - 0.15, { s: 1.1 });
      show("#a_src", at("A", "embedding"), { s: 1, y: 0 });

      // diagram: B
      // B: NAHI; query and docs from the same model; the whole corpus re-embedded (cyan -> gold)
      const bno = q("#b_t .red"); bno.style.display = "inline-block";
      show("#b_t", at("B", "jawab") - 0.1, { s: 1.04 });
      tl.set(bno, { opacity: 0 }, 0); tl.fromTo(bno, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }, at("B", "nahi") - 0.1);
      show("#b_q", at("B", "query") - 0.1, { s: 1.04 }); show("#b_d", at("B", "documents") - 0.1, { s: 1.04 });
      show("#b_eq", at("B", "model") - 0.1, { s: 1.06 });
      show("#b_cp", at("B", "badla") - 0.1, { s: 1.03 });
      const cp = q("#b_cp"), CT = [];
      for (let k = 0; k < 12; k++) CT.push(el("tile", cp, { left: (52 + (k % 6) * 100) + "px", top: (70 + Math.floor(k / 6) * 110) + "px", width: "64px", height: "64px" }));
      CT.forEach((t, k) => tl.to(t, { borderColor: GOLD, backgroundColor: "#2A2412", duration: 0.2 }, at("B", "dobara") - 0.2 + k * 0.06));
      show("#b_re", at("B", "dobara") - 0.1, { s: 1.06 });

      // diagram: C
      // C: tempting idea (same 384 dims), then our own run: refund 0.769 rank 1 -> left on the old model 0.244 rank 4
      show("#c_t", at("C", "tempting") - 0.1, { s: 1.06 });
      show("#c_dA", at("C", "three") - 0.1, { s: 1.06 }); show("#c_dB", at("C", "four") - 0.1, { s: 1.06 });
      show("#c_eq", at("C", "dimensions") - 0.05, { s: 1.06 });
      show("#c_plan", at("C", "naye") - 0.1, { s: 1.04 });
      ["#c_t", "#c_dA", "#c_dB", "#c_eq", "#c_plan"].forEach((s) => hide(s, at("C", "run") - 0.35));
      show("#c_run", at("C", "run") - 0.1, { s: 1.06 }); show("#c_src", at("C", "run"), { s: 1, y: 0 });
      const NEW = [0.769, 0.590, 0.486, 0.391];
      [0, 1, 2, 3].forEach((i) => {
        show("#c_k" + i, at("C", "chaar") - 0.1 + i * 0.12, { s: 1.2 });
        show("#c_r" + i, at("C", "chaar") - 0.1 + i * 0.12, { s: 1, y: 16 });
        const bar = q("#c_r" + i + " .bar"), dot = q("#c_r" + i + " .dot");
        tl.set(bar, { scaleX: 0 }, 0); tl.set("#c_s" + i, { opacity: 0 }, 0);
        tl.to(dot, { backgroundColor: GOLD, duration: 0.2 }, at("C", "sab") + i * 0.08);
        tl.to(bar, { scaleX: NEW[i], duration: 0.6, ease: "power2.out" }, at("C", "naye", 2) + i * 0.12);
        tl.to("#c_s" + i, { opacity: 1, duration: 0.15 }, at("C", "naye", 2) + i * 0.12);
        count("#c_s" + i, 0, NEW[i], at("C", "naye", 2) + i * 0.12, 0.6, (v) => v.toFixed(2));
      });
      show("#c_qq", at("C", "sawal") - 0.1, { s: 1.04 });
      show("#c_lB", at("C", "sab") - 0.1, { s: 1, y: 10 });
      tl.to("#c_k0", { backgroundColor: GRN, borderColor: GRN, color: "#0B1220", duration: 0.2 }, at("C", "pehle") - 0.1);
      tl.to("#c_r0", { borderColor: GRN, duration: 0.2 }, at("C", "pehle") - 0.1);
      // the refund document is left on the OLD model
      tl.to("#c_r0 .dot", { backgroundColor: CY, duration: 0.2 }, at("C", "purane") - 0.1);
      tl.to("#c_r0", { borderColor: CY, duration: 0.2 }, at("C", "purane") - 0.1);
      tl.to("#c_k0", { backgroundColor: "#1B2538", borderColor: EDGE, color: "#E8EDF6", duration: 0.2 }, at("C", "purane") - 0.1);
      show("#c_lA", at("C", "purane") - 0.1, { s: 1, y: 10 });
      const s0b = hid(el("sc", q("#c_r0"), { color: RED }, "0.24"));
      tl.to("#c_r0 .bar", { scaleX: 0.244, backgroundColor: RED, duration: 0.6, ease: "power2.inOut" }, at("C", "zero", 1) - 0.1);
      tl.to("#c_s0", { opacity: 0, duration: 0.15 }, at("C", "zero", 1)); tl.to(s0b, { opacity: 1, duration: 0.15 }, at("C", "zero", 1));
      // re-rank: refund falls from slot 1 to slot 4, the other three move up
      tl.to("#c_r0", { y: 315, duration: 0.6, ease: "power2.inOut" }, at("C", "chauthe") - 0.2);
      [1, 2, 3].forEach((i) => tl.to("#c_r" + i, { y: -105, duration: 0.6, ease: "power2.inOut" }, at("C", "chauthe") - 0.2));
      tl.to("#c_r0", { borderColor: RED, duration: 0.2 }, at("C", "chauthe") + 0.3);
      tl.to("#c_k3", { backgroundColor: RED, borderColor: RED, color: "#0B1220", duration: 0.2 }, at("C", "chauthe") + 0.3);
      show("#c_bad", at("C", "chauthe") + 0.2, { s: 1.06 });
      tl.to("#c_r3", { borderColor: GOLD, duration: 0.2 }, at("C", "canteen") - 0.1);

      // diagram: D
      // D: each model learned its own directions: the same sentence points a different way in each space
      show("#d_t", at("D", "kyun") - 0.1, { s: 1.1 });
      const da = q("#d_a"), db = q("#d_b");
      [[da, "model A", CY, -30, "8px"], [db, "model B", GOLD, 160, "8px"]].forEach(([p, name, col, rot], j) => {
        el("lbl", p, { left: "0", width: "450px", textAlign: "center", top: "22px", color: col, fontSize: "40px", fontWeight: "700" }, name);
        el("lbl", p, { left: "0", width: "450px", textAlign: "center", top: "78px", fontSize: "30px" }, "same text");
        el("tile", p, { left: "209px", top: "219px", width: "32px", height: "32px", borderRadius: "50%", borderColor: MUT, background: "#1B2538" });
        const ln = el("line", p, { left: "225px", top: "235px", width: "150px", background: col });
        tl.set(ln, { rotation: rot }, 0); tl.set(ln, { opacity: 0 }, 0);
        const rad = rot * Math.PI / 180, tx = 225 + 165 * Math.cos(rad), ty = 235 + 165 * Math.sin(rad);
        const tip = el("lbl", p, { left: (tx - 75) + "px", width: "150px", textAlign: "center", top: (ty - 22 + (ty < 235 ? -30 : 34)) + "px", color: col, fontSize: "36px", fontWeight: "700" }, "refund");
        const t0 = at("D", "direction") - 0.1 + j * 0.5;
        tl.to(ln, { opacity: 1, duration: 0.05 }, t0); wipe(ln, t0, 0.45); show(tip, t0 + 0.35, { s: 1.2 });
      });
      show("#d_a", at("D", "model") - 0.15, { s: 1.03 }); show("#d_b", at("D", "model") + 0.1, { s: 1.03 });
      show("#d_g", at("D", "dimension") - 0.1, { s: 1.06 });
      show("#d_m", at("D", "matlab", 1) - 0.1, { s: 1.06 });

      // diagram: E
      // E: three steps. old index (cyan) keeps serving; new index (gold) filled by dual writes + backfill; eval; then switch
      show("#e_t", at("E", "upgrade") - 0.1, { s: 1.06 }); hide("#e_t", at("E", "pahla") - 0.2);
      show("#e_k1", at("E", "pahla") - 0.1, { s: 0.9 });
      show("#e_old", at("E", "pahla"), { s: 1.03 });
      show("#e_new", at("E", "naya") - 0.1, { s: 1.03 });
      const slot = (box, k) => ({ left: box + 4 + 10 + k * 58, top: 380 + 4 + 140 });
      const sE = q("#sE"), OLDT = [], NEWT = [];
      for (let k = 0; k < 6; k++) { const p = slot(80, k); OLDT.push(el("tile", sE, { left: p.left + "px", top: p.top + "px", width: "48px", height: "48px" })); }
      OLDT.forEach((t) => show(t, at("E", "pahla") + 0.15, { s: 1, y: 0 }));
      show("#e_srch", at("E", "search") - 0.1, { s: 1.06 });
      tl.to("#e_srch", { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1 }, at("E", "purane") - 0.1);
      hide("#e_k1", at("E", "doosra") - 0.2); show("#e_k2", at("E", "doosra") - 0.1, { s: 0.9 });
      show("#e_doc", at("E", "naya", 1) - 0.1, { s: 1.1 });
      // dual write: the doc lands in both indexes
      const DX = 540 - 24, DY = 812 - 24;
      [[80, 6, CY, "tile"], [580, 0, GOLD, "tile g"]].forEach(([box, k, col, cls]) => {
        const p = slot(box, k), t = hid(el(cls, sE, { left: p.left + "px", top: p.top + "px", width: "48px", height: "48px" }));
        tl.fromTo(t, { opacity: 1, x: DX - p.left, y: DY - p.top, scale: 1.6 }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power2.inOut" }, at("E", "donon") - 0.1);
      });
      hide("#e_doc", at("E", "donon") + 0.2);
      // backfill: every old document re-embedded from its original text into the new index
      show("#e_orig", at("E", "original") - 0.1, { s: 1.06 });
      for (let k = 1; k < 7; k++) { const p = slot(580, k); NEWT.push(el("tile g", sE, { left: p.left + "px", top: p.top + "px", width: "48px", height: "48px" })); }
      NEWT.forEach((t, k) => { show(t, at("E", "embed") - 0.1 + k * 0.12, { s: 1.4, y: 0 }); tl.to(OLDT[k], { scale: 1.15, duration: 0.12, yoyo: true, repeat: 1 }, at("E", "embed") - 0.2 + k * 0.12); });
      hide("#e_k2", at("E", "teesra") - 0.2); hide("#e_orig", at("E", "teesra") - 0.2);
      show("#e_k3", at("E", "teesra") - 0.1, { s: 0.9 });
      show("#e_co", at("E", "tulna") - 0.2, { s: 1.04 }); show("#e_cn", at("E", "tulna"), { s: 1.04 });
      show("#e_rc", at("E", "recall") - 0.1, { s: 1.06 });
      const bt = hid(el("chip", q("#e_cn"), { left: "50px", top: "-34px", width: "260px", background: GRN, color: "#0B1220", fontSize: "36px", padding: "8px 20px" }, "behtar"));
      tl.to("#e_cn", { borderColor: GRN, duration: 0.2 }, at("E", "behtar") - 0.1); show(bt, at("E", "behtar") - 0.1, { s: 1.2 });
      tl.to("#e_srch", { x: 500, duration: 0.6, ease: "power2.inOut" }, at("E", "search", 1) - 0.1);
      tl.to(["#e_old", ...OLDT], { opacity: 0.4, duration: 0.3 }, at("E", "switch") - 0.6);
      tl.to("#e_new", { borderColor: GRN, duration: 0.2 }, at("E", "switch") - 0.6);

      // diagram: F
      // F: re-embedding needs the original text; store text + model name with every chunk
      show("#f_t", at("F", "re-embed") - 0.1, { s: 1.06 });
      const fc = q("#f_card");
      const row = (k, key, val, css) => { const r = el("frow", fc, Object.assign({ top: (34 + k * 112) + "px" }, css || {})); el("k", r, {}, key); el("v", r, {}, val); return r; };
      const r1 = row(0, "vector", "[0.12, -0.40, 0.88 …]");
      const rMiss = row(1, "text", "nahi", { borderColor: RED, borderStyle: "dashed" }); rMiss.querySelector(".v").style.color = RED;
      const r2 = row(1, "text", "\"Refund policy: …\"", { borderColor: GRN });
      const r3 = row(2, "model", "bge-small", { borderColor: GRN });
      [r1, rMiss, r2, r3].forEach(hid);
      show("#f_card", at("F", "sirf") - 0.15, { s: 1.03 }); show(r1, at("F", "vectors") - 0.1, { s: 1.04 });
      show(rMiss, at("F", "the") - 0.1, { s: 1.04 });
      show("#f_src", at("F", "source") - 0.1, { s: 1.06 });
      hide(rMiss, at("F", "isliye") - 0.1); hide("#f_src", at("F", "isliye") - 0.1);
      show(r2, at("F", "text", 2) - 0.1, { s: 1.04 }); show(r3, at("F", "model") - 0.1, { s: 1.04 });
      tl.to(fc, { borderColor: GRN, duration: 0.2 }, at("F", "store") - 0.1); show("#f_st", at("F", "store") - 0.1, { s: 1.06 });

      // diagram: G
      // G: interview answer
      show("#g_chip", at("G", "interview") - 0.05, { s: 0.85 });
      show("#g_1", at("G", "nahi") - 0.1, { s: 0.94 });
      show("#g_2", at("G", "space") - 0.4, { s: 0.94 });
      show("#g_3", at("G", "naya") - 0.1, { s: 0.94 });
      show("#g_4", at("G", "writes") - 0.1, { s: 0.94 });
      show("#g_5", at("G", "poora") - 0.1, { s: 0.94 });
      show("#g_6", at("G", "eval") - 0.2, { s: 0.94 });

      // diagram: H
      // H: the question
      show("#h_t", at("H", "migration") - 0.1, { s: 1.06 });
      show("#h_q", at("H", "search") - 0.1, { s: 1.06 });
      show("#h_c", at("H", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { anthropic: "gold", embeddings: "gold", nahi: "hot", corpus: "gold", refund: "gold", dimensions: "cyan", canteen: "hot", direction: "cyan",
                       index: "gold", recall: "cyan", switch: "good", original: "gold", store: "good", comment: "gold" } });
