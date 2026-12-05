      // building + eggs built once (seek-safe) and animated on the spoken words. first egg = violet, second egg = cyan, broke = red, safe = green
      const V = "#A78BFA", GOLD = "#F2B544", CY = "#5BC0EB", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };
      const pop = (sel, t) => { const e = typeof sel === "string" ? q(sel) : sel; e.style.display = "inline-block"; tl.set(e, { opacity: 0 }, 0); tl.fromTo(e, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }, t); };
      // a 100-floor building on the right; returns helpers that mark floors, fill ranges and drop eggs
      const building = (sid, BT, BH, t0) => {
        const host = q(sid), BL = 770, BW = 220, PF = BH / 100, fy = (f) => BT + BH - f * PF;
        const b = hid(el("bld", host, { left: BL + "px", top: BT + "px", width: BW + "px", height: BH + "px" }));
        for (let k = 10; k < 100; k += 10) el("fl", b, { top: (BH - k * PF) + "px" });
        const g = hid(el("gr", host, { left: (BL - 40) + "px", top: (BT + BH) + "px", width: (BW + 100) + "px" }));
        const top = hid(el("lbl", host, { left: (BL + 20) + "px", top: (BT + 8) + "px", fontSize: "26px" }, "100"));
        const one = hid(el("lbl", host, { left: (BL + 20) + "px", top: (BT + BH - 36) + "px", fontSize: "26px" }, "1"));
        [b, g, top, one].forEach((e) => show(e, t0, { s: 1, y: 20 }));
        const mark = (f, col, txt, t) => {
          const m = hid(el("mk", host, { left: BL + "px", top: (fy(f) - 4) + "px", width: BW + "px", background: col }));
          const l = txt ? hid(el("ml", host, { left: (BL - 170) + "px", top: (fy(f) - 24) + "px", color: col }, txt)) : null;
          tl.to(m, { opacity: 1, duration: 0.1 }, t); wipe(m, t, 0.25); if (l) show(l, t, { s: 1.2, y: 0 });
          return { m, l };
        };
        const range = (f1, f2, col, t, d) => {
          const r = hid(el("mk", host, { left: (BL + 4) + "px", top: fy(f2) + "px", width: (BW - 8) + "px", height: ((f2 - f1 + 1) * PF) + "px", background: col, opacity: 0, transformOrigin: "50% 100%", borderRadius: "0" }));
          tl.fromTo(r, { opacity: 0.45, scaleY: 0 }, { opacity: 0.45, scaleY: 1, duration: d || 0.5, ease: d ? "none" : "power2.out" }, t);
          return r;
        };
        const egg = (f, tShow, tFall, broke) => {
          const e = hid(el("egg", host, { left: (BL + BW + 14) + "px", top: (fy(f) - 60) + "px" }));
          show(e, tShow, { s: 1.3, y: 0 });
          if (tFall !== undefined) {
            tl.to(e, { y: BT + BH - 60 - (fy(f) - 60), duration: 0.45, ease: "power2.in" }, tFall);
            if (broke) tl.to(e, { backgroundColor: RED, borderColor: RED, scaleY: 0.55, scaleX: 1.3, duration: 0.15 }, tFall + 0.45);
          }
          return e;
        };
        return { mark, range, egg, fy };
      };

      // A: frame 0 = the puzzle; the GfG line (asked at Google, Microsoft), then the building, two eggs, "kitne drops?"
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      show("#a_p", at("A", "google") + 0.05, { s: 0.94 });
      show("#a_src", at("A", "google") + 0.2, { s: 1, y: 0 });
      hide(["#a_p", "#a_src"], at("A", "sau") - 0.25);
      const BA = building("#sA", 480, 620, at("A", "manzil") - 0.1);
      const sA = q("#sA");
      const e1 = hid(el("bige", sA, { left: "120px", top: "560px" })), e2 = hid(el("bige", sA, { left: "300px", top: "560px" }));
      show(e1, at("A", "do") - 0.1, { s: 1.4, y: 0 }); show(e2, at("A", "ande") - 0.1, { s: 1.4, y: 0 });
      show("#a_k", at("A", "kitne") - 0.1, { s: 1.08 });
      const qm = hid(el("ml", sA, { left: "600px", top: (BA.fy(62) - 30) + "px", color: RED, fontSize: "60px" }, "?"));
      const qline = hid(el("mk", sA, { left: "770px", top: (BA.fy(62) - 4) + "px", width: "220px", background: RED, opacity: 0 }));
      tl.to(qline, { opacity: 0.9, duration: 0.15 }, at("A", "tootta") - 0.15); show(qm, at("A", "tootta") - 0.15, { s: 1.4, y: 0 });

      // diagram: B
      // B: the rules: broken egg is gone, a safe egg can be dropped again; worst case must be sure; then "pause and comment"
      const c1 = q("#b_c1"), c2 = q("#b_c2"), clip = "polygon(0 0, 52% 0, 44% 30%, 56% 48%, 42% 70%, 52% 100%, 0 100%)", clip2 = "polygon(52% 0, 100% 0, 100% 100%, 52% 100%, 42% 70%, 56% 48%, 44% 30%)";
      const hl = el("bige", c1, { left: "160px", top: "50px", clipPath: clip }), hr = el("bige", c1, { left: "160px", top: "50px", clipPath: clip2 });
      el("bige", c2, { left: "160px", top: "50px", borderColor: GRN });
      show("#b_c1", at("B", "anda") - 0.1, { s: 1.04 });
      tl.to(hl, { x: -26, rotation: -14, backgroundColor: "#F3C9C9", duration: 0.3, ease: "power2.out" }, at("B", "toota") - 0.05);
      tl.to(hr, { x: 26, rotation: 14, backgroundColor: "#F3C9C9", duration: 0.3, ease: "power2.out" }, at("B", "toota") - 0.05);
      tl.to(c1, { borderColor: RED, duration: 0.2 }, at("B", "toota"));
      show("#b_c2", at("B", "nahi") - 0.1, { s: 1.04 }); tl.to(c2, { borderColor: GRN, duration: 0.2 }, at("B", "phir"));
      show("#b_w", at("B", "bure") - 0.1, { s: 1.06 });
      hide(["#b_c1", "#b_c2", "#b_w"], at("B", "video") - 0.25);
      show("#b_v", at("B", "video") - 0.1, { s: 1.1 });
      const sB = q("#sB"), p1 = hid(el("mk", sB, { left: "430px", top: "640px", width: "70px", height: "220px", background: V, borderRadius: "16px" })), p2 = hid(el("mk", sB, { left: "580px", top: "640px", width: "70px", height: "220px", background: V, borderRadius: "16px" }));
      show(p1, at("B", "roko") - 0.1, { s: 1.2, y: 0 }); show(p2, at("B", "roko") - 0.05, { s: 1.2, y: 0 });
      show("#b_n", at("B", "comment") - 0.3, { s: 1.06 });

      // diagram: C
      // C: binary search: drop at 50, it breaks, 1 egg left, climb 1..49 one by one = 50 drops
      show("#c_t", at("C", "binary") - 0.1, { s: 1.04 });
      const BC = building("#sC", 400, 700, at("C", "binary") + 0.1);
      BC.mark(50, V, "50", at("C", "pachasvin") - 0.1);
      show("#c_e", at("C", "pachasvin") - 0.1, { s: 1, y: 10 });
      BC.egg(50, at("C", "pachasvin"), at("C", "girao") - 0.1, true);
      show("#c_b", at("C", "bacha") - 0.1, { s: 1.06 }); tl.to("#c_e", { opacity: 0.35, duration: 0.2 }, at("C", "bacha") - 0.1);
      show("#c_cl", at("C", "pahli") - 0.1, { s: 1, y: 10 });
      const tUp = at("C", "ek-ek") - 0.2, dUp = at("C", "unchasvin") + 0.4 - tUp;
      BC.range(1, 49, CY, tUp, dUp);
      show("#c_n", tUp, { s: 1, y: 0 }); count("#c_n", 0, 49, tUp, dUp, (v) => String(Math.round(v)));
      const n50 = hid(el("big red", q("#sC"), { left: "60px", top: "730px" }, "50"));
      tl.to("#c_n", { opacity: 0, duration: 0.1 }, at("C", "pachas") - 0.15); show(n50, at("C", "pachas") - 0.1, { s: 1.3, y: 0 });
      show("#c_nl", at("C", "pachas") - 0.1, { s: 1, y: 0 });
      hide(["#c_t", "#c_e", "#c_b", "#c_cl"], at("C", "binary", 1) - 0.25);
      show("#c_m1", at("C", "binary", 1) - 0.1, { s: 1.04 });
      pop("#c_m1 .red", at("C", "galat") - 0.1);
      show("#c_m2", at("C", "yahan") - 0.1, { s: 1.06 });

      // diagram: D
      // D: every 10 floors; breaks at 100 = 10 drops, then 91..99 one by one = 9 more, 19 total
      show("#d_t", at("D", "doosra") - 0.1, { s: 1.04 });
      const BD = building("#sD", 400, 700, at("D", "doosra") + 0.1);
      for (let k = 1; k <= 10; k++) BD.mark(k * 10, k === 10 ? RED : V, null, at("D", "das-das") - 0.1 + (k - 1) * 0.14);
      BD.egg(100, at("D", "sau") - 0.2, at("D", "toota") - 0.2, true);
      show("#d_k1", at("D", "das") - 0.1, { s: 1, y: 10 });
      BD.range(91, 99, CY, at("D", "ikyanve") - 0.1);
      show("#d_k2", at("D", "ikyanve") - 0.1, { s: 1, y: 10 });
      show("#d_n", at("D", "unnis") - 0.1, { s: 1.3, y: 0 }); show("#d_nl", at("D", "unnis"), { s: 1, y: 0 });
      show("#d_b", at("D", "behtar") - 0.1, { s: 1.06 });
      show("#d_n2", at("D", "nahi") - 0.1, { s: 1.06 });

      // diagram: E
      // E: worst case per break zone. tens: first egg 1..10 + second egg 9 each = 10..19 (uneven). fix: 14,13,12..: first k + second (step-1) = 14 each (last zone 12)
      show("#e_t", at("E", "dikkat") - 0.1, { s: 1.06 });
      show("#e_p", at("E", "dikkat"), { s: 1.02 });
      const P = q("#e_p"), BASE = 600, U = 22, U2 = 29, P1 = [], P2 = [];
      for (let i = 0; i < 10; i++) {
        const k = i + 1, x = 50 + i * 90;
        const v = hid(el("col", P, { left: x + "px", top: (BASE - k * U) + "px", height: (k * U) + "px", background: V }));
        const c = hid(el("col", P, { left: x + "px", top: (BASE - (k + 9) * U) + "px", height: (9 * U) + "px", background: CY }));
        const t = hid(el("ct", P, { left: (x - 10) + "px", top: (BASE - (k + 9) * U - 46) + "px" }, String(k + 9)));
        tl.to(v, { opacity: 1, duration: 0.05 }, at("E", "pehle") - 0.1 + i * 0.08); tl.fromTo(v, { scaleY: 0 }, { scaleY: 1, duration: 0.3 }, at("E", "pehle") - 0.1 + i * 0.08);
        tl.to(c, { opacity: 1, duration: 0.05 }, at("E", "doosre") - 0.1 + i * 0.06); tl.fromTo(c, { scaleY: 0 }, { scaleY: 1, duration: 0.3 }, at("E", "doosre") - 0.1 + i * 0.06);
        show(t, at("E", "utna") - 0.1 + i * 0.06, { s: 1.3, y: 0 });
        P1.push(v, c, t);
      }
      show("#e_l1", at("E", "pehle") - 0.1, { s: 1, y: 8 }); show("#e_l2", at("E", "doosre") - 0.1, { s: 1, y: 8 });
      hide(["#e_t", ...P1], at("E", "fix") - 0.25);
      show("#e_t2", at("E", "fix") - 0.1, { s: 1.04 });
      const STEPS = [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 1];
      STEPS.forEach((st, i) => {
        const k = i + 1, sec = st - 1, x = 40 + i * 76;
        const v = hid(el("col", P, { left: x + "px", width: "56px", top: (BASE - k * U2) + "px", height: (k * U2) + "px", background: V }));
        tl.to(v, { opacity: 1, duration: 0.05 }, at("E", "step") - 0.1 + i * 0.08); tl.fromTo(v, { scaleY: 0 }, { scaleY: 1, duration: 0.3 }, at("E", "step") - 0.1 + i * 0.08);
        if (sec > 0) {
          const c = hid(el("col", P, { left: x + "px", width: "56px", top: (BASE - (k + sec) * U2) + "px", height: (sec * U2) + "px", background: CY }));
          tl.to(c, { opacity: 1, duration: 0.05 }, at("E", "doosre", 1) - 0.1 + i * 0.07); tl.fromTo(c, { scaleY: 0 }, { scaleY: 1, duration: 0.3 }, at("E", "doosre", 1) - 0.1 + i * 0.07);
        }
        const t = hid(el("ct", P, { left: (x - 12) + "px", top: (BASE - (k + sec) * U2 - 46) + "px" }, String(k + sec)));
        show(t, at("E", "barabar") - 0.2 + i * 0.03, { s: 1.3, y: 0 });
      });
      const gl = hid(el("mk", P, { left: "30px", top: (BASE - 14 * U2 - 4) + "px", width: "900px", height: "6px", background: GOLD }));
      tl.to(gl, { opacity: 1, duration: 0.1 }, at("E", "barabar") - 0.2); wipe(gl, at("E", "barabar") - 0.2, 0.4);
      show("#e_b", at("E", "barabar") - 0.1, { s: 1.06 });

      // diagram: F
      // F: 14, then +13 = 27, +12 = 39; if it breaks at 27: 2 drops done + floors 15..26 = 12 -> 14
      show("#f_t", at("F", "chaudahvin") - 0.1, { s: 1.04 });
      const BF = building("#sF", 400, 700, at("F", "chaudahvin"));
      BF.mark(14, GRN, "14", at("F", "chaudahvin") + 0.2); show("#f_s1", at("F", "chaudahvin") + 0.2, { s: 1, y: 10 });
      show("#f_s2", at("F", "terah") - 0.1, { s: 1, y: 10 }); const m27 = BF.mark(27, V, "27", at("F", "sattaisvin") - 0.1);
      show("#f_s3", at("F", "baarah") - 0.1, { s: 1, y: 10 }); const m39 = BF.mark(39, V, "39", at("F", "untalisvin") - 0.1);
      tl.to([m39.m, m39.l, "#f_s3"], { opacity: 0.3, duration: 0.3 }, at("F", "maan") - 0.1);
      BF.egg(27, at("F", "sattaisvin", 1) - 0.2, at("F", "toota") - 0.25, true);
      tl.to([m27.m], { backgroundColor: RED, duration: 0.2 }, at("F", "toota") - 0.1); tl.to(m27.l, { color: RED, duration: 0.2 }, at("F", "toota") - 0.1);
      show("#f_b1", at("F", "toota") - 0.1, { s: 1, y: 10 });
      show("#f_b2", at("F", "do") - 0.1, { s: 1, y: 10 });
      BF.range(15, 26, CY, at("F", "pandrah") - 0.1); show("#f_b3", at("F", "pandrah") - 0.1, { s: 1, y: 10 });
      show("#f_eq", at("F", "do", 1) - 0.1, { s: 1.08 });
      show("#f_mx", at("F", "kahin") - 0.1, { s: 1.06 });

      // diagram: G
      // G: why 14: 14 + 13 + ... + 1 = 105 covers 100; from 13 only 91; x(x+1)/2 >= 100
      show("#g_t", at("G", "chaudah") - 0.1, { s: 1.04 });
      show("#g_b1", at("G", "step") - 0.1, { s: 1.2 }); show("#g_b2", at("G", "terah") - 0.1, { s: 1.2 }); show("#g_b3", at("G", "baarah") - 0.1, { s: 1.2 });
      show("#g_b4", at("G", "ghatkar") - 0.1, { s: 1.2 }); show("#g_b5", at("G", "ek") - 0.1, { s: 1.2 });
      show("#g_s", at("G", "jod") - 0.1, { s: 1.1 }); count("#g_s", 0, 105, at("G", "jod") - 0.1, 0.8, (v) => String(Math.round(v)));
      show("#g_ok", at("G", "dhak") - 0.1, { s: 1, y: 10 });
      show("#g_13", at("G", "terah", 1) - 0.1, { s: 1.04 });
      pop("#g_13 .red", at("G", "ikyanve") - 0.1);
      show("#g_no", at("G", "ikyanve") + 0.1, { s: 1, y: 10 });
      show("#g_f", at("G", "formula") - 0.1, { s: 1.06 });
      show("#g_x", at("G", "greater") - 0.1, { s: 1.1 });

      // diagram: H
      // H: DP: one drop at floor k: broke -> floors below with one egg and one drop less; safe -> floors above with same eggs, one drop less; add both + 1
      show("#h_t", at("H", "zyada") - 0.1, { s: 1.04 });
      show("#h_s", at("H", "chhote") - 0.1, { s: 1.04 });
      show("#h_n0", at("H", "drop") - 0.15, { s: 1.06 });
      const sH = q("#sH");
      const l1 = hid(el("ln", sH, { left: "500px", top: "612px", width: "228px", background: RED })), l2 = hid(el("ln", sH, { left: "580px", top: "612px", width: "228px", background: GRN }));
      tl.set(l1, { rotation: 157 }, 0); tl.set(l2, { rotation: 23 }, 0);
      tl.to(l1, { opacity: 1, duration: 0.05 }, at("H", "toota") - 0.2); wipe(l1, at("H", "toota") - 0.2, 0.3);
      show("#h_n1", at("H", "toota"), { s: 1.06 });
      tl.to(l2, { opacity: 1, duration: 0.05 }, at("H", "bacha") - 0.2); wipe(l2, at("H", "bacha") - 0.2, 0.3);
      show("#h_n2", at("H", "bacha"), { s: 1.06 });
      show("#h_f", at("H", "donon") - 0.1, { s: 1.04 }); show("#h_fl", at("H", "donon") + 0.2, { s: 1, y: 0 });
      pop("#h_f .gold", at("H", "plus") - 0.1);
      show("#h_one", at("H", "plus"), { s: 1.06 });

      // diagram: I
      // I: interview answer
      show("#i_chip", at("I", "interview") - 0.05, { s: 0.85 });
      show("#i_1", at("I", "binary") - 0.1, { s: 0.94 });
      show("#i_2", at("I", "kyonki") - 0.1, { s: 0.94 });
      show("#i_3", at("I", "step") - 0.1, { s: 0.94 });
      show("#i_4", at("I", "worst") - 0.1, { s: 0.94 });
      show("#i_5", at("I", "answer") - 0.1, { s: 0.94 });

      // diagram: J
      // J: the question
      show("#j_t", at("J", "baari") - 0.1, { s: 1.04 });
      show("#j_q", at("J", "kitne") - 0.1, { s: 1.04 });
      show("#j_c", at("J", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { google: "gold", microsoft: "gold", binary: "cyan", pachas: "hot", unnis: "gold", chaudah: "gold", formula: "violet",
                       dynamic: "violet", programming: "violet", barabar: "good", comment: "gold" } });
