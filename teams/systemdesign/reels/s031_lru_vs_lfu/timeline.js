      // 3-slot cache diagrams built once (seek-safe); keys move between slots on the spoken words
      const AC = "#4CC9F0", GOLD = "#F2B544", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD", LINE = "#33415E";
      const el = (cls, host, css, txt) => { const d = document.createElement("div"); d.className = cls; Object.assign(d.style, css); if (txt !== undefined) d.textContent = txt; host.appendChild(d); return d; };
      const hid = (e) => { tl.set(e, { opacity: 0 }, 0); return e; };
      const SX = (i) => 105 + i * 305;
      const slots = (host) => [0, 1, 2].map((i) => el("slot", host, { left: SX(i) + "px", top: "0px" }));
      const kc = (host, name, i, col, sub) => { const k = el("kc", host, { left: (SX(i) + 20) + "px", top: "22px", borderColor: col || AC }); k.innerHTML = name + (sub ? '<div class="s">' + sub + "</div>" : ""); return k; };
      const enter = (k, t) => tl.fromTo(k, { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, t);
      const leave = (k, t) => { tl.to(k, { borderColor: RED, backgroundColor: "#2A1620", duration: 0.15 }, t); tl.to(k, { y: 170, opacity: 0, duration: 0.5, ease: "power2.in" }, t + 0.25); };
      const slide = (k, i, t) => tl.to(k, { left: SX(i) + 20, duration: 0.45, ease: "power2.inOut" }, t);
      const pulse = (e, t, s) => tl.fromTo(e, { scale: 1 }, { scale: s || 1.12, duration: 0.15, yoyo: true, repeat: 1 }, t);
      // read strip: chips light up as each read is spoken
      const strip = (host, names, x0, w) => names.map((n, i) => hid(el("rd", host, { left: (x0 + i * (w + 12)) + "px", top: "20px", width: w + "px" }, n)));
      const lit = (c, t, col) => { show(c, t - 0.05, { s: 1.15, y: 0 }); tl.to(c, { borderColor: col || AC, color: "#E8EDF6", duration: 0.15 }, t); };
      const badge = (host, i, txt, tOn, tOff) => { const b = el("bdg", host, { left: (SX(i) + 70) + "px", top: "196px" }, txt); tl.set(b, { opacity: 0 }, 0); tl.set(b, { opacity: 1 }, tOn); if (tOff !== undefined) tl.set(b, { opacity: 0 }, tOff); return b; };

      // diagram: A
      // A: frame 0 = the question; three full slots flash red, a new key drops in above them
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      const ah = q("#a_dg"); const asl = slots(ah);
      const ak = ["k1", "k2", "k3"].map((n, i) => kc(ah, n, i, MUT));
      tl.to(asl, { borderColor: RED, duration: 0.2 }, at("A", "bhar") - 0.05);
      tl.to(ak, { borderColor: RED, duration: 0.2 }, at("A", "bhar") - 0.05);
      const an = hid(el("kc", ah, { left: "430px", top: "-230px", borderColor: GOLD, color: GOLD }, "NEW")); show(an, at("A", "naya") - 0.15, { s: 1.2 });
      const aq = hid(el("x", ah, { left: "680px", top: "-230px", fontSize: "110px", color: GOLD }, "?")); show(aq, at("A", "kise") - 0.1, { s: 1.4 });

      // diagram: B
      // B: cache = a copy in fast memory; memory fills to 100 %; a new key pushes an old one out (eviction); its next read goes to the DB, slow
      show("#b_t", at("B", "cache") - 0.1, { s: 1.06 });
      const bh = q("#b_dg"); slots(bh);
      const bk = ["k1", "k2", "k3"].map((n, i) => hid(kc(bh, n, i, AC)));
      bk.forEach((k, i) => enter(k, at("B", "copy") - 0.1 + i * 0.25));
      show("#b_ml", at("B", "memory") - 0.1, { s: 1 }); show("#b_bar", at("B", "memory") - 0.1, { s: 1 });
      tl.fromTo("#b_barf", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power2.out" }, at("B", "memory", 1) - 0.1);
      const bnew = hid(el("kc", bh, { left: (SX(2) + 20) + "px", top: "22px", borderColor: GOLD, color: GOLD }, "k4"));
      leave(bk[0], at("B", "nikalni") - 0.2); slide(bk[1], 0, at("B", "nikalni") + 0.4); slide(bk[2], 1, at("B", "nikalni") + 0.4);
      enter(bnew, at("B", "nikalni") + 0.7);
      show("#b_ev", at("B", "eviction") - 0.1, { s: 1.1 });
      const bdh = q("#b_db");
      const bdb = hid(el("node", bdh, { left: "410px", top: "60px" })); bdb.innerHTML = 'DB<div class="sub">disk</div>';
      const bgo = hid(el("rd", bdh, { left: "180px", top: "112px", width: "120px", borderColor: RED, color: "#E8EDF6" }, "k1"));
      show(bgo, at("B", "read") - 0.15, { s: 1.2 }); show(bdb, at("B", "database") - 0.2, { s: 1.06 });
      tl.to(bgo, { left: 480, duration: 0.6, ease: "power2.inOut" }, at("B", "database")); tl.to(bgo, { opacity: 0, duration: 0.2 }, at("B", "database") + 0.55); tl.to(bdb, { borderColor: RED, duration: 0.2 }, at("B", "database") + 0.55);
      const bsl = hid(el("x", bdh, { left: "700px", top: "110px", fontSize: "60px", color: RED }, "SLOW")); show(bsl, at("B", "dheemi") - 0.15, { s: 1.2 });

      // diagram: C
      // C: LRU = least recently used: the key read longest ago leaves; read now, read again soon
      show("#c_t", at("C", "lru") - 0.1, { s: 1.1 }); show("#c_s", at("C", "least") - 0.1, { s: 1 });
      const ch = q("#c_dg"); slots(ch);
      const ck = [["k1", "2 sec"], ["k2", "5 min"], ["k3", "2 hours"]].map(([n, s], i) => hid(kc(ch, n, i, AC, s)));
      show("#c_lr", at("C", "sabse") - 0.2, { s: 1 }); ck.forEach((k, i) => enter(k, at("C", "sabse") - 0.1 + i * 0.2));
      tl.to(ck[2], { borderColor: RED, duration: 0.2 }, at("C", "lanbe") - 0.05);
      show("#c_out", at("C", "bahar") - 0.1, { s: 1.15 });
      tl.to(ck[2], { y: 120, opacity: 0.25, duration: 0.5, ease: "power2.in" }, at("C", "bahar") + 0.2);
      show("#c_loop", at("C", "soch") - 0.1, { s: 1.05 });
      pulse(ck[0], at("C", "phir") - 0.05, 1.12);

      // diagram: D
      // D: the LRU run. reads Home x3, B, C, then the report reads D, E; slots ordered oldest -> newest
      show("#d_tag", at("D", "maan") - 0.1, { s: 1.06 });
      const dh = q("#d_dg"); const dsl = slots(dh); hid(dsl[0]); hid(dsl[1]); hid(dsl[2]);
      dsl.forEach((s, i) => show(s, at("D", "teen") - 0.1 + i * 0.12, { s: 1.06, y: 0 }));
      const dr = strip(q("#d_rd"), ["Home", "Home", "Home", "B", "C", "D", "E", "Home"], 76, 104);
      const rep = hid(el("rowlab", q("#d_rd"), { left: (76 + 5 * 116) + "px", top: "-24px", width: "220px", textAlign: "center", color: GOLD }, "report"));
      const dHome = hid(kc(dh, "Home", 0, AC)), dB = hid(kc(dh, "B", 1, AC)), dC = hid(kc(dh, "C", 2, AC)), dD = hid(kc(dh, "D", 2, GOLD)), dE = hid(kc(dh, "E", 2, GOLD));
      lit(dr[0], at("D", "homepage")); enter(dHome, at("D", "homepage") + 0.05);
      lit(dr[1], at("D", "baar") - 0.15); lit(dr[2], at("D", "padha") - 0.05);
      lit(dr[3], at("D", "b")); enter(dB, at("D", "b") + 0.05);
      lit(dr[4], at("D", "c")); enter(dC, at("D", "c") + 0.05);
      show(rep, at("D", "report") - 0.1, { s: 1 });
      lit(dr[5], at("D", "d"), GOLD); lit(dr[6], at("D", "e"), GOLD);
      show("#d_old", at("D", "lru") - 0.1, { s: 1 }); show("#d_new", at("D", "lru") + 0.1, { s: 1 });
      // D arrives: Home (read longest ago) out, B and C shift left, D enters on the right
      pulse(dr[5], at("D", "d", 1) - 0.05, 1.2);
      leave(dHome, at("D", "homepage", 1) - 0.25); slide(dB, 0, at("D", "bahar") - 0.1); slide(dC, 1, at("D", "bahar") - 0.1); enter(dD, at("D", "bahar") + 0.25);
      // E arrives: B out
      pulse(dr[6], at("D", "e", 1) - 0.05, 1.2);
      leave(dB, at("D", "b", 1) - 0.15); slide(dC, 0, at("D", "bahar", 1)); slide(dD, 1, at("D", "bahar", 1)); enter(dE, at("D", "bahar", 1) + 0.3);
      // Home is read again: miss, goes to the database
      lit(dr[7], at("D", "homepage", 2), RED);
      ["#d_old", "#d_new"].forEach((s) => hide(s, at("D", "homepage", 2) - 0.2));
      const ddh = q("#d_db");
      const dmiss = hid(el("chip", ddh, { left: "90px", top: "40px", width: "360px", background: RED, color: "#0B1220", fontSize: "52px", boxSizing: "border-box" }, "MISS"));
      show(dmiss, at("D", "miss") - 0.15, { s: 1.15 });
      const ddb = hid(el("node", ddh, { left: "650px", top: "0px" })); ddb.innerHTML = 'DB<div class="sub">slow</div>';
      show(ddb, at("D", "database") - 0.2, { s: 1.06 });
      const dgo = hid(el("rd", ddh, { left: "470px", top: "53px", width: "130px", borderColor: RED, color: "#E8EDF6" }, "Home"));
      show(dgo, at("D", "database") - 0.1, { s: 1.1 }); tl.to(dgo, { left: 715, duration: 0.6, ease: "power2.inOut" }, at("D", "database") + 0.2); tl.to(dgo, { opacity: 0, duration: 0.2 }, at("D", "database") + 0.75); tl.to(ddb, { borderColor: RED, duration: 0.2 }, at("D", "database") + 0.75);
      const dpop = hid(el("x", ddh, { left: "40px", width: "1000px", textAlign: "center", top: "200px", fontSize: "50px", color: RED }, "most popular key: gone"));
      show(dpop, at("D", "popular") - 0.2, { s: 1.06 });

      // diagram: E
      // E: LFU keeps a read count per key; same reads: Home x3, B x1, C x1; D replaces B, E replaces C; Home read: count 4, HIT
      show("#e_tag", at("E", "doosra") - 0.1, { s: 1.06 }); show("#e_s", at("E", "least") - 0.1, { s: 1 });
      const eh = q("#e_dg"); slots(eh);
      const eHome = hid(kc(eh, "Home", 0, AC)), eB = hid(kc(eh, "B", 1, AC)), eC = hid(kc(eh, "C", 2, AC)), eD = hid(kc(eh, "D", 1, GOLD)), eE = hid(kc(eh, "E", 2, GOLD));
      // definition: every key carries a read count; the lowest count leaves
      const eg = [["k1", 0, "x5"], ["k2", 1, "x2"], ["k3", 2, "x9"]].map(([n, i, c]) => { const k = hid(kc(eh, n, i, MUT)); enter(k, at("E", "har") - 0.1 + i * 0.15); badge(eh, i, c, at("E", "ginti") - 0.1 + i * 0.1, at("E", "wahi") - 0.15); return k; });
      tl.to(eg[1], { borderColor: RED, duration: 0.2 }, at("E", "kam") - 0.1);
      leave(eg[1], at("E", "bahar") - 0.2);
      hide([eg[0], eg[2]], at("E", "wahi") - 0.15);
      show("#e_rule", at("E", "sabse") - 0.1, { s: 1.04 });
      hide("#e_rule", at("E", "wahi") - 0.2);
      const er = strip(q("#e_rd"), ["Home", "Home", "Home", "B", "C", "D", "E", "Home"], 76, 104);
      [0, 1, 2, 3, 4].forEach((i) => lit(er[i], at("E", "wahi") + i * 0.1));
      [eHome, eB, eC].forEach((k, i) => enter(k, at("E", "wahi") + 0.1 + i * 0.15));
      badge(eh, 0, "x3", at("E", "teen") - 0.1, at("E", "homepage", 1) + 0.1);
      badge(eh, 1, "x1", at("E", "ek") - 0.1, at("E", "d") + 0.1);
      badge(eh, 2, "x1", at("E", "ek") - 0.05, at("E", "e") + 0.1);
      // D: lowest count (B, read earlier than C) out; D in with x1
      lit(er[5], at("E", "d"), GOLD); leave(eB, at("E", "d")); enter(eD, at("E", "b") + 0.2);
      badge(eh, 1, "x1", at("E", "b") + 0.4);
      // E: C out, E in
      lit(er[6], at("E", "e"), GOLD); leave(eC, at("E", "e")); enter(eE, at("E", "c") + 0.15);
      badge(eh, 2, "x1", at("E", "c") + 0.35);
      // Home read again: stays, count 4, HIT
      lit(er[7], at("E", "homepage", 1), GRN); pulse(eHome, at("E", "homepage", 1), 1.12);
      tl.to(eHome, { borderColor: GRN, duration: 0.2 }, at("E", "bacha") - 0.1);
      badge(eh, 0, "x4", at("E", "homepage", 1) + 0.1);
      show("#e_hit", at("E", "hit") - 0.25, { s: 1.15 });

      // diagram: F
      // F: LFU's catch: yesterday's viral reel keeps a huge count and blocks new reels; decay lowers the count (Redis: every 1 min by default)
      show("#f_t", at("F", "lfu") - 0.1, { s: 1.06 }); show("#f_ill", at("F", "kal") - 0.1, { s: 1 });
      const fh = q("#f_dg"); slots(fh);
      const fv = hid(kc(fh, "viral", 0, GOLD, "yesterday"));
      enter(fv, at("F", "viral") - 0.1);
      show("#f_cnt", at("F", "das") - 0.15, { s: 1 }); show("#f_cl", at("F", "das") - 0.1, { s: 1 });
      count("#f_cnt", 0, 1000000, at("F", "das"), 1.0, (v) => Math.round(v).toLocaleString("en-US"));
      show("#f_today", at("F", "aaj") - 0.1, { s: 1.06 });
      tl.to(fv, { borderColor: RED, duration: 0.2 }, at("F", "baithi") - 0.2); pulse(fv, at("F", "baithi") - 0.1, 1.08);
      // new reels come in and keep getting evicted
      const nr = [["new 1", 1], ["new 2", 2], ["new 3", 1], ["new 4", 2]].map(([n, i]) => hid(kc(fh, n, i, AC, "today")));
      const tN = at("F", "nayi");
      enter(nr[0], tN - 0.2); enter(nr[1], tN + 0.1);
      leave(nr[0], at("F", "baar-baar")); leave(nr[1], at("F", "baar-baar") + 0.2);
      enter(nr[2], at("F", "nikalti") + 0.5); enter(nr[3], at("F", "nikalti") + 0.7);
      leave(nr[2], at("F", "hain") - 0.3); leave(nr[3], at("F", "hain") - 0.1);
      // decay
      hide("#f_today", at("F", "ginti", 1) - 0.3);
      show("#f_decay", at("F", "ginti", 1) - 0.1, { s: 1.1 });
      tl.to(fv, { borderColor: GRN, duration: 0.2 }, at("F", "decay") - 0.1);
      hide("#f_cnt", at("F", "ghatai") - 0.15, 0.1); tl.set("#f_dec", { opacity: 0 }, 0); tl.set("#f_dec", { opacity: 1 }, at("F", "ghatai") - 0.05);
      count("#f_dec", 1000000, 15625, at("F", "ghatai"), 3.0, (v) => Math.round(v).toLocaleString("en-US"));
      show("#f_redis", at("F", "redis") - 0.1, { s: 1.06 }); show("#f_src", at("F", "redis"), { s: 1 });
      pulse("#f_redis", at("F", "one") - 0.05, 1.08);

      // diagram: G
      // G: which one: LRU default when a few keys get most reads (and recently); LFU when some keys are always hot and one-time scans pass by
      show("#g_t", at("G", "kab") - 0.1, { s: 1.06 });
      const gb = q("#g_bars"); [220, 190, 70, 50, 40, 30].forEach((h, i) => { const b = el("vb", gb, { left: (i * 64) + "px", height: h + "px", background: i < 2 ? AC : LINE }); tl.fromTo(b, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.5, ease: "power2.out" }, at("G", "zyaadatar") + i * 0.08); });
      show("#g_def", at("G", "default") - 0.15, { s: 1.15 });
      const gh = q("#g_hot"); const hot = [["Home", 70], ["Cart", 250]].map(([n, x]) => hid(el("kc", gh, { left: x + "px", top: "0px", width: "150px", height: "110px", fontSize: "40px", borderColor: GOLD }, n)));
      hot.forEach((k, i) => show(k, at("G", "hamesha") - 0.1 + i * 0.12, { s: 1.1 }));
      const gs = q("#g_scan"); const sks = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => hid(el("sk", gs, { left: (-80 - i * 84) + "px", top: "18px" })));
      sks.forEach((s) => { tl.set(s, { opacity: 1 }, at("G", "scans") - 0.1); tl.to(s, { x: 1300, duration: 3.2, ease: "none" }, at("G", "scans") - 0.1); });
      show("#g_keep", at("G", "bachata") - 0.2, { s: 1.15 });
      hot.forEach((k) => pulse(k, at("G", "bachata"), 1.1));

      // diagram: H
      // H: interview answer
      show("#h_chip", at("H", "interview") - 0.05, { s: 0.85 });
      show("#h_1", at("H", "lru") - 0.1, { s: 0.94 });
      show("#h_2", at("H", "simple") - 0.1, { s: 0.94 });
      show("#h_3", at("H", "scan") - 0.3, { s: 0.94 });
      show("#h_4", at("H", "lfu") - 0.1, { s: 0.94 });
      show("#h_5", at("H", "bachata") - 0.3, { s: 0.94 });
      show("#h_6", at("H", "decay") - 0.2, { s: 0.94 });

      // diagram: I
      // I: the question (answer not shown)
      show("#i_t", at("I", "teen") - 0.1, { s: 1.06 });
      const ir = strip(q("#i_rd"), ["A", "B", "C", "A", "D"], 175, 130);
      ir.forEach((c) => { c.style.height = "90px"; c.style.fontSize = "48px"; });
      lit(ir[0], at("I", "a")); lit(ir[1], at("I", "b")); lit(ir[2], at("I", "c")); lit(ir[3], at("I", "a", 1)); lit(ir[4], at("I", "d"), GOLD);
      show("#i_q", at("I", "d", 1) - 0.1, { s: 1.06 });
      show("#i_c", at("I", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { lru: "#4CC9F0", lfu: "gold", eviction: "gold", decay: "gold", miss: "hot", hit: "#4CC38A", cache: "#4CC9F0",
                       database: "#4CC9F0", redis: "#4CC9F0", comment: "#4CC9F0", default: "#4CC38A" } });
