      // diagrams built once (seek-safe) and animated on the spoken words. video/CDN = accent cyan, origin = gold, good = green, bad = red
      const AC = "#4CC9F0", GOLD = "#F2B544", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD", LINE = "#33415E";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };
      const pop = (sel, t) => { const e = typeof sel === "string" ? q(sel) : sel; e.style.display = "inline-block"; tl.set(e, { opacity: 0 }, 0); tl.fromTo(e, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }, t); };
      const link = (host, x1, y1, x2, y2, col) => { const L = Math.hypot(x2 - x1, y2 - y1), r = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; const d = hid(el("ln", host, { left: x1 + "px", top: (y1 - 3) + "px", width: L + "px", background: col || LINE })); tl.set(d, { rotation: r }, 0); return d; };
      const draw = (d, t, dur) => { tl.to(d, { opacity: 1, duration: 0.05 }, t); wipe(d, t, dur || 0.35); };
      const rack = (host, x, y, col) => { const r = hid(el("rack", host, { left: x + "px", top: y + "px", borderColor: col || LINE })); [20, 52, 84, 116].forEach((t) => el("", r, { position: "absolute", left: "14px", right: "14px", top: t + "px", height: "12px", borderRadius: "6px", background: col || LINE })); return r; };

      // A: frame 0 = the number; the ICC line, then the question
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      show("#a_p", at("A", "saadhe") + 0.05, { s: 0.94 });
      tl.fromTo("#a_p", { scale: 1 }, { scale: 1.05, duration: 5, ease: "none" }, at("A", "saadhe") + 0.4);
      show("#a_src", at("A", "log"), { s: 1, y: 0 });
      show("#a_k", at("A", "jiohotstar") - 0.1, { s: 1.08 });

      // diagram: B
      // B: one video -> copies near every city; extra servers before the crowd
      show("#b_t", at("B", "jawab") - 0.1, { s: 1.04 });
      show("#b_o", at("B", "video") - 0.1, { s: 1.06 });
      const sB = q("#sB"), CITIES = ["Mumbai", "Delhi", "Kolkata", "Chennai"];
      CITIES.forEach((c, i) => {
        const x = 60 + i * 250, n = hid(el("node", sB, { left: x + "px", top: "640px", width: "220px", height: "110px", fontSize: "36px" }, c));
        const ln = link(sB, 540, 492, x + 110, 638);
        draw(ln, at("B", "har") - 0.1 + i * 0.1, 0.3);
        show(n, at("B", "shahar") - 0.15 + i * 0.12, { s: 1.06 });
        const tile = hid(el("tile", sB, { left: (x + 90) + "px", top: "770px" }));
        tl.fromTo(tile, { opacity: 1, x: 540 - 20 - (x + 90), y: 430 - 770 }, { x: 0, y: 0, immediateRender: false, duration: 0.5, ease: "power2.inOut" }, at("B", "copies") - 0.2 + i * 0.1);
        tl.to(n, { borderColor: AC, duration: 0.2 }, at("B", "copies") + 0.3 + i * 0.1);
      });
      show("#b_cl", at("B", "copies"), { s: 1, y: 10 });
      const RK = [0, 1, 2, 3, 4, 5].map((i) => rack(sB, 135 + i * 140, 930, i < 3 ? LINE : GRN));
      RK.slice(0, 3).forEach((r, i) => show(r, at("B", "servers") - 0.1 + i * 0.08, { s: 1.1 }));
      RK.slice(3).forEach((r, i) => show(r, at("B", "badha") - 0.15 + i * 0.1, { s: 1.3 }));
      show("#b_sl", at("B", "pehle") - 0.1, { s: 1, y: 10 });

      // diagram: C
      // C: live video cut into 6 s segments; every app asks for every segment -> 6.5 crore / 6 s = 1 crore+ requests a second
      show("#c_t", at("C", "size") - 0.1, { s: 1.04 });
      const sC = q("#sC");
      const strip = hid(el("seg", sC, { left: "60px", top: "410px", width: "960px" }, "live video"));
      show(strip, at("C", "live") - 0.1, { s: 1.03 });
      hide(strip, at("C", "tukdon") - 0.05, 0.1);
      const SG = [0, 1, 2, 3, 4, 5].map((i) => hid(el("seg", sC, { left: (60 + i * 163) + "px", top: "410px", width: "150px" }, "6 s")));
      SG.forEach((s, i) => show(s, at("C", "tukdon") - 0.05 + i * 0.07, { s: 1.15, y: 0 }));
      SG.forEach((s, i) => tl.to(s, { backgroundColor: "#1F4E73", duration: 0.12, yoyo: true, repeat: 1 }, at("C", "six") - 0.1 + i * 0.05));
      show("#c_sl", at("C", "segments") - 0.1, { s: 1, y: 10 });
      const PH = [200, 485, 770].map((x, i) => { const p = hid(el("phone", sC, { left: x + "px", top: "640px" })); show(p, at("C", "viewer") - 0.1 + i * 0.12, { s: 1.1 }); return p; });
      PH.forEach((p, i) => [0, 1].forEach((k) => {
        const s = SG[i * 2 + k], sx = 60 + (i * 2 + k) * 163 + 55, px = [200, 485, 770][i] + 35;
        const t = hid(el("tile", sC, { left: px + "px", top: (700 + k * 40) + "px" }));
        tl.fromTo(t, { opacity: 1, x: sx - px, y: 470 - (700 + k * 40) }, { x: 0, y: 0, immediateRender: false, duration: 0.45, ease: "power2.inOut" }, at("C", "maangta") - 0.3 + i * 0.12 + k * 0.25);
      }));
      show("#c_al", at("C", "alag") - 0.1, { s: 1, y: 10 });
      hide(["#c_t", "#c_sl", "#c_al", ...SG, ...PH, ...qa("#sC .tile")], at("C", "saadhe") - 0.25);
      show("#c_m1", at("C", "saadhe") - 0.1, { s: 1.04 });
      show("#c_m2", at("C", "yaani") - 0.1, { s: 1.2, y: 0 });
      show("#c_m3", at("C", "second") - 0.1, { s: 1, y: 10 });
      show("#c_srv", at("C", "koi") - 0.1, { s: 1.06 });
      tl.to("#c_srv", { x: 14, duration: 0.06, yoyo: true, repeat: 7, ease: "none" }, at("C", "jhel") - 0.1);
      show("#c_no", at("C", "jhel") - 0.05, { s: 1.08 });

      // diagram: D
      // D: CDN: edge servers near every city; Mumbai edge fetches a segment from the origin once, serves lakhs; origin sees only a few requests
      show("#d_t", at("D", "pahla") - 0.1, { s: 1.04 });
      const sD = q("#sD"), EX = [205, 540, 875];
      ["#d_e1", "#d_e2", "#d_e3"].forEach((e, i) => show(e, at("D", "desh") - 0.1 + i * 0.15, { s: 1.06 }));
      show("#d_o", at("D", "content") - 0.15, { s: 1.06 });
      EX.forEach((x, i) => draw(link(sD, 540, 502, x, 638), at("D", "content") + i * 0.08, 0.3));
      const ot = hid(el("tile", sD, { left: "520px", top: "520px", background: GOLD }));
      show(ot, at("D", "copy") - 0.1, { s: 1.5, y: 0 });
      show("#d_c", at("D", "cache") - 0.1, { s: 1.04 });
      const DOTS = [];
      EX.forEach((x, i) => { for (let k = 0; k < 18; k++) { const d = hid(el("ud", sD, { left: (x - 105 + (k % 6) * 38) + "px", top: (800 + Math.floor(k / 6) * 38) + "px" })); show(d, at("D", "paas") - 0.2 + k * 0.01 + i * 0.05, { s: 1.5, y: 0 }); if (i === 0) DOTS.push(d); } });
      tl.to("#d_e1", { borderColor: AC, duration: 0.2 }, at("D", "mumbai") - 0.1);
      tl.to(["#d_e2", "#d_e3"], { opacity: 0.4, duration: 0.3 }, at("D", "mumbai") - 0.1);
      hide("#d_c", at("D", "mumbai") - 0.1);
      const mt = hid(el("tile", sD, { left: "185px", top: "770px" }));
      tl.fromTo(mt, { opacity: 1, x: 520 - 185, y: 520 - 770 }, { x: 0, y: 0, immediateRender: false, duration: 0.6, ease: "power2.inOut" }, at("D", "laata") - 0.4);
      show("#d_1", at("D", "baar") - 0.15, { s: 1.06 });
      DOTS.forEach((d, k) => tl.to(d, { backgroundColor: AC, scale: 1.2, duration: 0.15 }, at("D", "laakhon") - 0.1 + k * 0.05));
      show("#d_lk", at("D", "laakhon"), { s: 1, y: 10 });
      show("#d_x", at("D", "karodon") - 0.1, { s: 1.06 });
      show("#d_g", at("D", "ginti") - 0.1, { s: 1.06 });

      // diagram: E
      // E: each segment in many qualities (360p..1080p); net slows -> the app asks the next segment at 360p; video keeps playing, a bit blurry
      show("#e_t", at("E", "doosra") - 0.1, { s: 1.04 });
      show("#e_scr", at("E", "segment") - 0.15, { s: 1.03 });
      ["#e_r4", "#e_r3", "#e_r2", "#e_r1"].forEach((r, i) => show(r, at("E", "three") - 0.2 + i * 0.3, { s: 1.1 }));
      tl.set("#e_q2", { opacity: 0 }, 0); tl.set("#e_img", { filter: "blur(0px)" }, 0);
      tl.to("#e_r1", { borderColor: GRN, duration: 0.2 }, at("E", "net") - 0.2);
      show("#e_nl", at("E", "net") - 0.15, { s: 1, y: 0 }); show("#e_nb", at("E", "net") - 0.15, { s: 1, y: 0 });
      tl.to("#e_nb", { scaleX: 0.25, backgroundColor: RED, duration: 0.5, ease: "power2.inOut" }, at("E", "dheema") - 0.05);
      tl.to("#e_r1", { borderColor: LINE, opacity: 0.45, duration: 0.2 }, at("E", "chhoti") - 0.1);
      tl.to("#e_r4", { borderColor: GOLD, duration: 0.2 }, at("E", "chhoti") - 0.1);
      tl.to("#e_q1", { opacity: 0, duration: 0.1 }, at("E", "chhoti") - 0.1); show("#e_q2", at("E", "chhoti") - 0.05, { s: 1.3, y: 0 });
      show("#e_ok", at("E", "rukta") - 0.1, { s: 1.06 });
      tl.to("#e_img", { filter: "blur(7px)", duration: 0.5 }, at("E", "dhundhla") - 0.1);
      hide("#e_t", at("E", "adaptive") - 0.2); show("#e_t2", at("E", "adaptive") - 0.1, { s: 1.06 });

      // diagram: F
      // F: viewers jump at match start; servers that start after the jump arrive ~90 s late (red gap); pre-scaled servers rise before; scale on viewers; switch off extras
      show("#f_t", at("F", "teesra") - 0.1, { s: 1.04 });
      show("#f_g", at("F", "servers") - 0.1, { s: 1.03 });
      tl.set(["#f_gap", "#f_lv", "#f_ll", "#f_lp"], { opacity: 0 }, 0);
      tl.to("#f_v", { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut" }, at("F", "taiyar") - 0.1);
      show("#f_lv", at("F", "taiyar") + 0.2, { s: 1, y: 6 });
      show("#f_src", at("F", "hotstar") - 0.1, { s: 1, y: 0 });
      tl.to("#f_late", { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, at("F", "naya") - 0.1);
      show("#f_ll", at("F", "traffic") - 0.1, { s: 1, y: 6 });
      show("#f_90", at("F", "dedh") - 0.15, { s: 1.06 });
      tl.to("#f_gap", { opacity: 0.25, duration: 0.3 }, at("F", "bheed") - 0.1);
      tl.to(["#f_late", "#f_gap", "#f_ll"], { opacity: 0.12, duration: 0.3 }, at("F", "isliye") - 0.1);
      hide("#f_90", at("F", "isliye") - 0.1);
      tl.to("#f_pre", { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, at("F", "match") - 0.1);
      show("#f_lp", at("F", "servers", 1) - 0.1, { s: 1, y: 6 });
      show("#f_sc", at("F", "scaling") - 0.1, { s: 1.04 });
      hide("#f_sc", at("F", "load") - 0.2);
      show("#f_t1", at("F", "load") - 0.1, { s: 1.04 }); show("#f_t2", at("F", "load") + 0.05, { s: 1.04 });
      [["#f_t1", "recommendations"], ["#f_t2", "personalization"]].forEach(([t, w]) => {
        tl.to(t + " .sw", { backgroundColor: RED, duration: 0.2 }, at("F", w) - 0.05);
        tl.to(t + " .kn", { x: -38, duration: 0.2 }, at("F", w) - 0.05);
        tl.to(t, { borderColor: RED, duration: 0.2 }, at("F", w) - 0.05);
      });
      show("#f_ok", at("F", "match", 1) - 0.3, { s: 1.06 });

      // diagram: G
      // G: CDN works only for what is the same for everyone (video, score); per-user things (login, list) are made fresh; same APIs on their own CDN route
      show("#g_chip", at("G", "senior") - 0.1, { s: 0.85 });
      show("#g_l", at("G", "cdn") - 0.1, { s: 1.03 });
      show("#g_l1", at("G", "video") - 0.1, { s: 1.06 }); show("#g_l2", at("G", "score") - 0.1, { s: 1.06 });
      show("#g_r", at("G", "tumhara") - 0.15, { s: 1.03 });
      show("#g_r1", at("G", "login") - 0.1, { s: 1.06 }); show("#g_r2", at("G", "list") - 0.1, { s: 1.06 });
      show("#g_rf", at("G", "naye") - 0.1, { s: 1, y: 8 });
      show("#g_src", at("G", "jiohotstar") - 0.1, { s: 1, y: 0 });
      tl.to("#g_l2", { borderColor: AC, duration: 0.2 }, at("G", "score", 1) - 0.1);
      show("#g_cdn", at("G", "cdn", 1) - 0.15, { s: 1.06 });
      show("#g_srv", at("G", "personal") - 0.1, { s: 1.06 });

      // diagram: H
      // H: interview answer
      show("#h_chip", at("H", "interview") - 0.05, { s: 0.85 });
      show("#h_1", at("H", "video") - 0.1, { s: 0.94 });
      show("#h_2", at("H", "cdn") - 0.1, { s: 0.94 });
      show("#h_3", at("H", "quality") - 0.1, { s: 0.94 });
      show("#h_4", at("H", "servers") - 0.1, { s: 0.94 });

      // diagram: I
      // I: the question
      show("#i_t", at("I", "live") - 0.1, { s: 1.04 });
      show("#i_q", at("I", "kitne") - 0.1, { s: 1.04 });
      show("#i_c", at("I", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { jiohotstar: "gold", segments: "cyan", cdn: "cyan", origin: "gold", edge: "cyan", adaptive: "gold", bitrate: "gold",
                       recommendations: "hot", personalization: "hot", senior: "gold", cache: "cyan", comment: "gold" } });
