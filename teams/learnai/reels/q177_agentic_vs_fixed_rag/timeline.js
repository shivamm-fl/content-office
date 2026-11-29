      // pictures built once (seek-safe) and animated on the spoken words
      const GOLD = "#F2B544", CY = "#5BC0EB", RED = "#E8596B", GRN = "#4CC38A", MUT = "#8592AD", LINE = "#26324B";

      // diagram: A
      // A: frame 0 = the question; the post, then the asked question with its Apple label
      tl.fromTo("#a_h", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      show("#a_p", at("A", "apple") + 0.05, { s: 0.94 });
      hide("#a_p", at("A", "agentic") - 0.3);
      show("#a_qs", at("A", "agentic") - 0.1, { s: 0.94 });
      tl.fromTo("#a_qs", { scale: 1 }, { scale: 1.05, duration: 3.4, ease: "none" }, at("A", "agentic") + 0.3);
      show("#a_n", at("A", "kab", 1) - 0.2, { s: 1.1 });

      // diagram: B
      // B: the answer in one picture: one search -> answer (fixed); search 1 -> result -> search 2 (agentic)
      show("#b_chip", at("B", "tumhara") - 0.1, { s: 0.85 });
      show("#b_s", at("B", "search") - 0.15, { s: 1.06 });
      show("#b_a1", at("B", "jawab", 1) - 0.1, { s: 1, y: 0 }); show("#b_j", at("B", "jawab", 1) - 0.05, { s: 1.08 });
      show("#b_f", at("B", "fixed") - 0.1, { s: 1.1 });
      show("#b_s1", at("B", "agli") - 0.1, { s: 1.06 });
      show("#b_a2", at("B", "natije") - 0.25, { s: 1, y: 0 }); show("#b_r", at("B", "natije") - 0.15, { s: 1.06 });
      show("#b_a3", at("B", "depend") - 0.2, { s: 1, y: 0 }); show("#b_s2", at("B", "depend") - 0.1, { s: 1.06 });
      tl.to(["#b_a2", "#b_a3"], { backgroundColor: GOLD, duration: 0.2 }, at("B", "depend"));
      tl.to("#b_r", { borderColor: GOLD, duration: 0.2 }, at("B", "depend"));
      show("#b_dep", at("B", "depend") + 0.1, { s: 1, y: 10 });
      show("#b_ag", at("B", "agentic") - 0.1, { s: 1.1 });

      // diagram: C
      // C: the fixed pipeline, one path in code; then the leave-policy example runs through it
      show("#c_t", at("C", "fixed") - 0.1, { s: 1.08 });
      show("#c_q", at("C", "sawal") - 0.1, { s: 1.04 });
      show("#c_code", at("C", "raasta") - 0.1, { s: 1.04 });
      show("#c_v1", at("C", "search") - 0.2, { s: 1, y: -10 }); show("#c_s", at("C", "search") - 0.1, { s: 1.04 });
      show("#c_v2", at("C", "chunks") - 0.3, { s: 1, y: -10 }); show("#c_c", at("C", "chunks") - 0.2, { s: 1.04 });
      show("#c_v3", at("C", "llm") - 0.2, { s: 1, y: -10 }); show("#c_l", at("C", "llm") - 0.1, { s: 1.04 });
      show("#c_v4", at("C", "jawab") - 0.2, { s: 1, y: -10 }); show("#c_j", at("C", "jawab") - 0.1, { s: 1.04 });
      hide("#c_code", at("C", "kitni") - 0.3);
      hide("#c_q", at("C", "kitni") - 0.2); show("#c_q2", at("C", "kitni") - 0.15, { s: 1.06 });
      tl.to("#c_s", { borderColor: CY, duration: 0.2 }, at("C", "leave") - 0.4);
      hide("#c_c", at("C", "leave") - 0.2); show("#c_c2", at("C", "leave") - 0.15, { s: 1.06 });
      tl.to("#c_l", { borderColor: CY, duration: 0.2 }, at("C", "mila") + 0.1);
      tl.to("#c_j", { borderColor: GRN, color: GRN, scale: 1.05, duration: 0.25 }, at("C", "jawab", 1) - 0.1);

      // diagram: D
      // D: the same simple question given to an agent: three steps, three calls (illustrative), cost and wait ~3x
      show("#d_t", at("D", "har") - 0.1, { s: 1.06 });
      show("#d_q", at("D", "simple") - 0.1, { s: 1.06 });
      show("#d_1", at("D", "sochega") - 0.15, { s: 1.03 });
      show("#d_2", at("D", "search", 1) - 0.15, { s: 1.03 });
      show("#d_3", at("D", "check") - 0.15, { s: 1.03 });
      show("#d_ill", at("D", "maan") - 0.1, { s: 1, y: 0 });
      show("#d_fl", at("D", "teen") - 0.1, { s: 1, y: 10 });
      tl.set("#d_fb", { scaleX: 0 }, 0); tl.to("#d_fb", { scaleX: 1 / 3, duration: 0.45, ease: "power2.out" }, at("D", "teen"));
      show("#d_fv", at("D", "jahan") - 0.1, { s: 1, y: 0 });
      show("#d_al", at("D", "teen") + 0.2, { s: 1, y: 10 });
      tl.set("#d_ab", { scaleX: 0 }, 0); tl.to("#d_ab", { scaleX: 1, duration: 0.7, ease: "power2.out" }, at("D", "teen") + 0.3);
      show("#d_av", at("D", "calls") + 0.1, { s: 1, y: 0 });
      show("#d_cost", at("D", "cost") - 0.15, { s: 1.08 });
      show("#d_wait", at("D", "intzar") - 0.15, { s: 1.08 });

      // diagram: E
      // E: a multi-step question: search 2 is built from the result of search 1; a fixed pipeline stops after one search
      show("#e_q", at("E", "quarter") - 0.2, { s: 1.03 });
      show("#e_1", at("E", "report") - 0.2, { s: 1.04 });
      show("#e_v1", at("E", "naam") - 0.4, { s: 1, y: -10 }); show("#e_2", at("E", "naam") - 0.2, { s: 1.06 });
      show("#e_v2", at("E", "policy", 1) - 0.4, { s: 1, y: -10 }); show("#e_3", at("E", "policy", 1) - 0.2, { s: 1.04 });
      tl.to("#e_v2", { backgroundColor: GOLD, duration: 0.2 }, at("E", "doosri") - 0.1);
      tl.to("#e_3", { borderColor: GOLD, duration: 0.2 }, at("E", "doosri") - 0.1);
      show("#e_dep", at("E", "batati") - 0.2, { s: 1, y: 0 });
      show("#e_fx", at("E", "fixed") - 0.1, { s: 1.04 });
      tl.to(["#e_2", "#e_3", "#e_dep", "#e_v1", "#e_v2"], { opacity: 0.25, duration: 0.3 }, at("E", "ruk") - 0.1);
      show("#e_fail", at("E", "fail") - 0.1, { s: 1.15 });

      // diagram: F
      // F: agentic RAG: the model calls search as a tool in a loop and decides each step; one wrong step spreads
      show("#f_t", at("F", "agentic") - 0.1, { s: 1.08 });
      show("#f_m", at("F", "model") - 0.3, { s: 1.05 });
      show("#f_s", at("F", "tool") - 0.2, { s: 1.05 });
      show("#f_a1", at("F", "loop") - 0.2, { s: 1, y: 0 }); show("#f_a2", at("F", "loop"), { s: 1, y: 0 }); show("#f_lp", at("F", "loop") + 0.1, { s: 1.1, y: 0 });
      tl.to("#f_m", { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1 }, at("F", "tay") - 0.1);
      show("#f_d1", at("F", "kya") - 0.1, { s: 1.06 });
      show("#f_d2", at("F", "dobara") - 0.2, { s: 1.06 });
      show("#f_s1", at("F", "pehle") - 0.1, { s: 1.05 });
      show("#f_b1", at("F", "pehle") + 0.1, { s: 1, y: 0 }); show("#f_s2", at("F", "pehle") + 0.2, { s: 1.05 });
      show("#f_b2", at("F", "pehle") + 0.4, { s: 1, y: 0 }); show("#f_s3", at("F", "pehle") + 0.5, { s: 1.05 });
      tl.to("#f_s1", { borderColor: RED, color: RED, duration: 0.2 }, at("F", "galat") - 0.1);
      show("#f_gl", at("F", "product") - 0.1, { s: 1, y: 0 });
      tl.to("#f_s2", { borderColor: RED, color: RED, duration: 0.2 }, at("F", "usi") - 0.1);
      tl.to("#f_s3", { borderColor: RED, color: RED, duration: 0.2 }, at("F", "galti") - 0.1);
      show("#f_lim", at("F", "limit") - 0.15, { s: 1.08 });
      show("#f_log", at("F", "log") - 0.15, { s: 1.08 });

      // diagram: G
      // G: interview answer
      show("#g_chip", at("G", "interview") - 0.05, { s: 0.85 });
      show("#g_1", at("G", "fixed") - 0.1, { s: 0.94 });
      show("#g_2", at("G", "default") - 0.1, { s: 0.94 });
      show("#g_3", at("G", "multi-step") - 0.3, { s: 0.94 });
      show("#g_4", at("G", "depend") - 0.3, { s: 0.94 });
      show("#g_5", at("G", "keemat") - 0.1, { s: 0.94 });

      // diagram: H
      // H: the question
      show("#h_q", at("H", "customer") - 0.1, { s: 1.04 });
      show("#h_f", at("H", "fixed") - 0.1, { s: 1.06 });
      show("#h_c", at("H", "comment") - 0.1, { s: 0.85 });
      M.finish({ kw: { apple: "gold", agentic: "gold", fixed: "green", loop: "gold", fail: "hot", limit: "gold", log: "cyan",
                       default: "green", predictable: "green", "multi-step": "gold", comment: "gold" } });
