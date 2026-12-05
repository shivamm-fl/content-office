      // pictures built once (seek-safe) and animated on the spoken words. full size = gold, old model = cyan, good = green, cost = red
      const GOLD = "#F2B544", CY = "#5BC0EB", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD", EDGE = "#26324B";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };
      const pop = (sel, t) => { const e = typeof sel === "string" ? q(sel) : sel; e.style.display = "inline-block"; tl.set(e, { opacity: 0 }, 0); tl.fromTo(e, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }, t); };

      // A: frame 0 = the question; the post header, then the asked question with its Amazon label
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      show("#a_p", at("A", "amazon") + 0.05, { s: 0.94 });
      hide("#a_p", at("A", "embedding") - 0.3);
      show("#a_qs", at("A", "embedding") - 0.1, { s: 0.94 });
      tl.fromTo("#a_qs", { scale: 1 }, { scale: 1.05, duration: 3, ease: "none" }, at("A", "embedding") + 0.3);
      show("#a_src", at("A", "embedding"), { s: 1, y: 0 });
      show("#a_n", at("A", "behtar") - 0.15, { s: 1.1 });

      // diagram: B
      // B: "ek had tak": quality curve flattens after a point, cost line keeps climbing
      show("#b_t", at("B", "jawab") - 0.1, { s: 1.04 });
      pop("#b_t .gold", at("B", "had") - 0.15);
      show("#b_ch", at("B", "had") - 0.1, { s: 1.03 });
      tl.set(["#b_mk", "#b_hl", "#b_ql", "#b_cl"], { opacity: 0 }, 0);
      tl.to("#b_qp", { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, at("B", "uske") - 0.1);
      show("#b_ql", at("B", "quality") - 0.1, { s: 1.1 });
      tl.to(["#b_mk", "#b_hl"], { opacity: 1, duration: 0.25 }, at("B", "baad") - 0.05);
      show("#b_k1", at("B", "thodi") - 0.1, { s: 1.06 });
      tl.to("#b_cp", { strokeDashoffset: 0, duration: 2.0, ease: "none" }, at("B", "storage") - 0.1);
      show("#b_cl", at("B", "kharch") - 0.1, { s: 1.1 });
      show("#b_k2", at("B", "poora") - 0.1, { s: 1.06 });

      // diagram: C
      // C1: text -> numbers; similar meanings sit close (two dots pull together, canteen stays far)
      show("#c_txt", at("C", "embedding") - 0.1, { s: 1.04 });
      show("#c_ar", at("C", "numbers") - 0.2, { s: 1, y: -16 });
      show("#c_vec", at("C", "numbers") - 0.05, { s: 1.04 });
      show("#c_sc", at("C", "milte-julte") - 0.15, { s: 1.03 });
      const sc = q("#c_sc");
      const dotA = el("dot", sc, { left: "250px", top: "130px", background: GOLD }), labA = el("lbl", sc, { left: "180px", top: "70px", color: GOLD, fontSize: "38px", fontWeight: "700" }, "refund");
      const dotB = el("dot", sc, { left: "560px", top: "330px", background: GOLD }), labB = el("lbl", sc, { left: "500px", top: "380px", color: GOLD, fontSize: "38px", fontWeight: "700" }, "paisa wapas");
      const dotC = el("dot", sc, { left: "760px", top: "110px", background: RED }), labC = el("lbl", sc, { left: "600px", top: "50px", color: RED, fontSize: "38px", fontWeight: "700" }, "canteen menu");
      [dotA, labA, dotB, labB, dotC, labC].forEach(hid);
      [[dotA, labA], [dotB, labB], [dotC, labC]].forEach(([d, l], k) => { show(d, at("C", "milte-julte") + k * 0.18, { s: 1.6, y: 0 }); show(l, at("C", "milte-julte") + 0.05 + k * 0.18, { s: 1, y: 8 }); });
      tl.to([dotB, labB], { x: -250, y: -140, duration: 0.7, ease: "power2.inOut" }, at("C", "paas-paas") - 0.2);
      const ring = hid(el("dot", sc, { left: "200px", top: "100px", width: "200px", height: "180px", border: "4px dashed " + GRN, background: "transparent" }));
      tl.to(ring, { opacity: 1, duration: 0.25 }, at("C", "aate") - 0.05);
      // C2: dimension = how many numbers
      hide(["#c_sc", dotA, labA, dotB, labB, dotC, labC, ring], at("C", "dimension") - 0.25);
      show("#c_dim", at("C", "dimension") - 0.1, { s: 1.04 });
      pop("#c_dim .gold", at("C", "kitne") - 0.1);
      // C3: fact card
      hide(["#c_txt", "#c_ar", "#c_vec", "#c_dim"], at("C", "ab") - 0.2);
      show("#c_fact", at("C", "mazedar") - 0.1, { s: 0.9 });
      // C4: 3-large = 3072 numbers, the full gold bar
      show("#c_m1", at("C", "openai") - 0.1, { s: 1, y: 14 });
      tl.set(["#c_b1", "#c_b1k", "#c_cut"], { opacity: 0 }, 0);
      tl.to("#c_b1", { opacity: 1, duration: 0.05 }, at("C", "three") - 0.1); wipe("#c_b1", at("C", "three") - 0.1, 0.9);
      show("#c_n1", at("C", "three") - 0.1, { s: 1, y: 0 }); count("#c_n1", 0, 3072, at("C", "three") - 0.1, 0.9, (v) => String(Math.round(v)));
      // C5: cut to 256: scissors line, the rest fades, only the first 256 stay
      tl.to("#c_cut", { opacity: 1, duration: 0.05 }, at("C", "kaatkar") - 0.1);
      tl.fromTo("#c_cut", { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: "power2.out" }, at("C", "kaatkar") - 0.1);
      tl.to("#c_b1k", { opacity: 1, duration: 0.05 }, at("C", "sirf") - 0.15);
      tl.to("#c_b1", { opacity: 0.3, backgroundColor: "#3A4560", duration: 0.4 }, at("C", "sirf") - 0.1);
      tl.to("#c_n1", { opacity: 0, duration: 0.12 }, at("C", "two", 1) - 0.15);
      const n1b = hid(el("mn gold", q("#sC"), { left: "760px", top: "385px", width: "240px", textAlign: "right" }, "256"));
      show(n1b, at("C", "two", 1) - 0.05, { s: 1.3, y: 0 });
      show("#c_keep", at("C", "two", 1), { s: 1.1 });
      // C6: old ada-002 at 1536 (cyan) loses to the cut 256
      show("#c_m2", at("C", "purane") - 0.1, { s: 1, y: 14 });
      tl.set("#c_b2", { opacity: 0 }, 0); tl.to("#c_b2", { opacity: 1, duration: 0.05 }, at("C", "fifteen") - 0.1); wipe("#c_b2", at("C", "fifteen") - 0.1, 0.7);
      show("#c_n2", at("C", "fifteen") - 0.1, { s: 1, y: 0 }); count("#c_n2", 0, 1536, at("C", "fifteen") - 0.1, 0.7, (v) => String(Math.round(v)));
      tl.to(["#c_b1k", "#c_keep"], { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1 }, at("C", "aage") - 0.2);
      show("#c_win", at("C", "aage") - 0.1, { s: 1.08 });
      // C7: the OpenAI line itself, then 6x smaller still better
      hide(["#c_fact", "#c_m1", "#c_n1", n1b, "#c_b1", "#c_b1k", "#c_cut", "#c_keep", "#c_m2", "#c_n2", "#c_b2", "#c_win"], at("C", "search") - 0.25);
      show("#c_shot", at("C", "search") - 0.1, { s: 0.94 });
      tl.fromTo("#c_shot", { scale: 1 }, { scale: 1.05, duration: 4, ease: "none" }, at("C", "search") + 0.3);
      show("#c_src", at("C", "benchmark") - 0.1, { s: 1, y: 0 });
      show("#c_six", at("C", "chhah") - 0.1, { s: 1.05 });
      pop("#c_six .green", at("C", "behtar") - 0.1);

      // diagram: D
      // D1: 12 numbers; the first ones carry the rough meaning (gold), the last ones the fine detail (cyan)
      show("#d_t", at("D", "kaatna") - 0.1, { s: 1.04 });
      const sD = q("#sD"), T = [];
      for (let k = 0; k < 12; k++) T.push(hid(el("tile", sD, { left: (72 + k * 78) + "px", top: "460px" })));
      T.forEach((t, k) => show(t, at("D", "model") - 0.1 + k * 0.05, { s: 1.3, y: 0 }));
      T.slice(0, 4).forEach((t, k) => tl.to(t, { borderColor: GOLD, backgroundColor: "#2A2412", duration: 0.2 }, at("D", "mota") - 0.1 + k * 0.06));
      show("#d_l1", at("D", "mota") - 0.05, { s: 1, y: 10 }); show("#d_s1", at("D", "shuru") - 0.1, { s: 1, y: 6 });
      T.slice(8).forEach((t, k) => tl.to(t, { borderColor: CY, backgroundColor: "#0E1A26", duration: 0.2 }, at("D", "baarikiyan") - 0.1 + k * 0.06));
      show("#d_l2", at("D", "baarikiyan") - 0.05, { s: 1, y: 10 }); show("#d_s2", at("D", "aakhir") - 0.1, { s: 1, y: 6 });
      // D2: the address: city, area, lane; a courier only needs the city
      hide(["#d_t", "#d_l1", "#d_l2", "#d_s1", "#d_s2", ...T], at("D", "jaise") - 0.25);
      show("#d_t2", at("D", "jaise") - 0.1, { s: 1.04 });
      show("#d_a1", at("D", "shahar") - 0.15, { s: 1.06 }); show("#d_a2", at("D", "mohlla") - 0.15, { s: 1.06 }); show("#d_a3", at("D", "gali") - 0.15, { s: 1.06 });
      show("#d_cr", at("D", "courier") - 0.1, { s: 1.04 });
      tl.to("#d_a1", { borderColor: GRN, duration: 0.2 }, at("D", "pahla") - 0.1);
      tl.to(["#d_a2", "#d_a3"], { opacity: 0.35, duration: 0.3 }, at("D", "pahla") - 0.1);
      show("#d_ok", at("D", "kaafi") - 0.1, { s: 1.06 });
      // D3: Matryoshka: dolls one inside the other = 256 lives inside 1024 inside 3072
      hide(["#d_t2", "#d_a1", "#d_a2", "#d_a3", "#d_cr", "#d_ok"], at("D", "ise") - 0.2);
      show("#d_t3", at("D", "matryoshka") - 0.1, { s: 1.08 });
      show("#d_o1", at("D", "roosi") - 0.1, { s: 1.04 });
      show("#d_o2", at("D", "andar") - 0.25, { s: 1.08 });
      show("#d_o3", at("D", "hoti") - 0.25, { s: 1.12 });

      // diagram: E
      // E: memory for 1 crore chunks: 3072 dims ~123 GB vs 256 dims ~10 GB
      show("#e_t", at("E", "kharch") - 0.1, { s: 1.04 });
      show("#e_f1", at("E", "karod") - 0.1, { s: 1.06 });
      show("#e_f2", at("E", "four") - 0.1, { s: 1.06 });
      show("#e_c1", at("E", "three") - 0.1, { s: 1, y: 10 });
      tl.set(["#e_b1", "#e_b2"], { opacity: 0 }, 0);
      tl.to("#e_b1", { opacity: 1, duration: 0.05 }, at("E", "one") - 0.1); tl.fromTo("#e_b1", { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "power2.out" }, at("E", "one") - 0.1);
      show("#e_v1", at("E", "one") - 0.1, { s: 1, y: 0 }); count("#e_v1", 0, 123, at("E", "one") - 0.1, 0.8, (v) => "~" + Math.round(v) + " GB");
      show("#e_c2", at("E", "two", 1) - 0.1, { s: 1, y: 10 });
      tl.to("#e_b2", { opacity: 1, duration: 0.05 }, at("E", "ten") - 0.1); tl.fromTo("#e_b2", { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "power2.out" }, at("E", "ten") - 0.1);
      show("#e_v2", at("E", "ten") - 0.1, { s: 1, y: 0 }); count("#e_v2", 0, 10, at("E", "ten") - 0.1, 0.4, (v) => "~" + Math.round(v) + " GB");
      show("#e_x1", at("E", "baarah") - 0.1, { s: 1.06 });
      show("#e_x2", at("E", "baarah", 1) - 0.1, { s: 1.06 });

      // diagram: F
      // F: our run on Qwen3-Embedding-0.6B, 30 support questions: 1024 dims 27/30 right doc first, 256 dims 23/30
      show("#f_t", at("F", "benchmark") - 0.1, { s: 1.04 });
      hide("#f_t", at("F", "run") - 0.3);
      show("#f_run", at("F", "run") - 0.1, { s: 1.06 });
      show("#f_m", at("F", "qwen") - 0.1, { s: 1.04 });
      show("#f_mr", at("F", "matryoshka") - 0.1, { s: 1.06 });
      const MISS1 = [7, 18, 26], MISS2 = [3, 7, 12, 18, 21, 26, 29];
      [["#f_g1", MISS1, "one", "sattais"], ["#f_g2", MISS2, "two", "teis"]].forEach(([g, miss, wHead, wRes], j) => {
        const host = q(g), sqs = [];
        for (let k = 0; k < 30; k++) sqs.push(hid(el("sq", host, { left: (40 + (k % 6) * 62) + "px", top: (90 + Math.floor(k / 6) * 62) + "px" })));
        show(g, at("F", "tees") - 0.15 + j * 0.15, { s: 1.03 });
        sqs.forEach((s, k) => show(s, at("F", "tees") + j * 0.15 + k * 0.02, { s: 1.3, y: 0 }));
        tl.to(host, { borderColor: j ? CY : GOLD, duration: 0.2 }, at("F", wHead) - 0.1);
        sqs.forEach((s, k) => tl.to(s, miss.includes(k) ? { backgroundColor: RED, borderColor: RED, duration: 0.15 } : { backgroundColor: GRN, borderColor: GRN, duration: 0.15 }, at("F", wRes) - 0.3 + k * 0.02));
      });
      tl.set(["#f_r1", "#f_r2"], { opacity: 0 }, 0);
      show("#f_r1", at("F", "sattais") + 0.2, { s: 1.3, y: 0 });
      show("#f_r2", at("F", "teis") + 0.2, { s: 1.3, y: 0 });
      show("#f_src", at("F", "tees") + 0.3, { s: 1, y: 0 });
      hide("#f_mr", at("F", "isliye") - 0.2);
      show("#f_nap", at("F", "isliye") - 0.05, { s: 1.06 });

      // diagram: G
      // G: interview answer
      show("#g_chip", at("G", "interview") - 0.05, { s: 0.85 });
      show("#g_1", at("G", "dimension") - 0.1, { s: 0.94 });
      show("#g_2", at("G", "memory") - 0.1, { s: 0.94 });
      show("#g_3", at("G", "matryoshka") - 0.1, { s: 0.94 });
      show("#g_4", at("G", "apne") - 0.1, { s: 0.94 });
      show("#g_5", at("G", "sabse") - 0.1, { s: 0.94 });

      // diagram: H
      // H: the question with four options
      show("#h_t", at("H", "karod") - 0.15, { s: 1.04 });
      pop("#h_ram", at("H", "ram") - 0.1);
      show("#h_q", at("H", "kitne") - 0.1, { s: 1.04 });
      ["#h_o1", "#h_o2", "#h_o3", "#h_o4"].forEach((s, k) => show(s, at("H", "vector") - 0.1 + k * 0.12, { s: 1.2 }));
      show("#h_c", at("H", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { amazon: "gold", dimension: "cyan", had: "gold", kharch: "hot", openai: "gold", matryoshka: "gold", benchmark: "cyan",
                       memory: "hot", latency: "hot", "naapo": "good", comment: "gold" } });
