      // A: the hook is on screen at frame 0; the 18 tiles light up one by one on "concepts pakke kar lo"
      tl.fromTo("#a_t", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "power2.out" }, 0);
      tl.to("#a_n", { scale: 1.14, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" }, at("A", "18") - 0.05);   // on screen from frame 0, a pulse when spoken
      for (let k = 0; k < 18; k++) tl.to("#tl" + k, { opacity: 1, borderColor: "#F2B544", duration: 0.12, ease: "none" }, at("A", "concepts") + k * 0.055);
      // B: Tokenization
      tl.fromTo("#cB", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("B", "tokenization") - 0.16);
      qa(".fB").forEach((el, k) => show(el, at("B", "tokenization") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rB").forEach((el, k) => show(el, at("B", "tokenization") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // C: Temperature & Top-p
      tl.fromTo("#cC", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("C", "temperature") - 0.16);
      qa(".fC").forEach((el, k) => show(el, at("C", "temperature") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rC").forEach((el, k) => show(el, at("C", "temperature") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // D: KV Cache
      tl.fromTo("#cD", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("D", "kv") - 0.16);
      qa(".fD").forEach((el, k) => show(el, at("D", "kv") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rD").forEach((el, k) => show(el, at("D", "kv") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // E: Hallucination
      tl.fromTo("#cE", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("E", "hallucination") - 0.16);
      qa(".fE").forEach((el, k) => show(el, at("E", "hallucination") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rE").forEach((el, k) => show(el, at("E", "hallucination") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // F: Embeddings
      tl.fromTo("#cF", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("F", "embeddings") - 0.16);
      qa(".fF").forEach((el, k) => show(el, at("F", "embeddings") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rF").forEach((el, k) => show(el, at("F", "embeddings") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // G: Chunking
      tl.fromTo("#cG", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("G", "chunking") - 0.16);
      qa(".fG").forEach((el, k) => show(el, at("G", "chunking") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rG").forEach((el, k) => show(el, at("G", "chunking") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // H: Hybrid Search
      tl.fromTo("#cH", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("H", "hybrid") - 0.16);
      qa(".fH").forEach((el, k) => show(el, at("H", "hybrid") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rH").forEach((el, k) => show(el, at("H", "hybrid") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // I: Reranking
      tl.fromTo("#cI", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("I", "reranking") - 0.16);
      qa(".fI").forEach((el, k) => show(el, at("I", "reranking") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rI").forEach((el, k) => show(el, at("I", "reranking") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // J: Tool Calling
      tl.fromTo("#cJ", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("J", "tool") - 0.16);
      qa(".fJ").forEach((el, k) => show(el, at("J", "tool") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rJ").forEach((el, k) => show(el, at("J", "tool") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // K: ReAct Loop
      tl.fromTo("#cK", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("K", "react") - 0.16);
      qa(".fK").forEach((el, k) => show(el, at("K", "react") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rK").forEach((el, k) => show(el, at("K", "react") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // L: MCP
      tl.fromTo("#cL", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("L", "mcp") - 0.16);
      qa(".fL").forEach((el, k) => show(el, at("L", "mcp") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rL").forEach((el, k) => show(el, at("L", "mcp") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // M: LLM-as-a-Judge
      tl.fromTo("#cM", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("M", "judge") - 0.16);
      qa(".fM").forEach((el, k) => show(el, at("M", "judge") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rM").forEach((el, k) => show(el, at("M", "judge") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // N: Faithfulness
      tl.fromTo("#cN", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("N", "faithfulness") - 0.16);
      qa(".fN").forEach((el, k) => show(el, at("N", "faithfulness") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rN").forEach((el, k) => show(el, at("N", "faithfulness") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // O: Prompt Caching
      tl.fromTo("#cO", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("O", "caching") - 0.16);
      qa(".fO").forEach((el, k) => show(el, at("O", "caching") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rO").forEach((el, k) => show(el, at("O", "caching") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // P: Model Routing
      tl.fromTo("#cP", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("P", "routing") - 0.16);
      qa(".fP").forEach((el, k) => show(el, at("P", "routing") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rP").forEach((el, k) => show(el, at("P", "routing") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // Q: Prompt Injection
      tl.fromTo("#cQ", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("Q", "injection") - 0.16);
      qa(".fQ").forEach((el, k) => show(el, at("Q", "injection") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rQ").forEach((el, k) => show(el, at("Q", "injection") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // R: Quantization
      tl.fromTo("#cR", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("R", "quantization") - 0.16);
      qa(".fR").forEach((el, k) => show(el, at("R", "quantization") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rR").forEach((el, k) => show(el, at("R", "quantization") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      // S: Fine-Tuning with LoRA
      tl.fromTo("#cS", { opacity: 0.2, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }, at("S", "lora") - 0.16);
      qa(".fS").forEach((el, k) => show(el, at("S", "lora") - 0.12 + k * 0.025, { s: 0.9, y: 0, d: 0.14 }));
      qa(".rS").forEach((el, k) => show(el, at("S", "lora") - 0.08 + k * 0.035, { s: 1, y: 14, d: 0.14, ease: "power2.out" }));
      tl.set("#caps", { opacity: 0 }, at("B", "tokenization") - 0.2); tl.set("#caps", { opacity: 1 }, at("T", "poori") - 0.1);   // no captions on the cards: the title is the spoken word
      // T: the call to action
      show("#t_s", at("T", "interview") - 0.1, { s: 1, y: 10 });
      show("#t_c", at("T", "comment") - 0.05, { s: 1, y: 0 });
      show("#t_ai", at("T", "karo") + 0.2, { s: 1.5 });
      tl.fromTo("#t_pdf", { opacity: 0, y: 60, rotation: 4 }, { opacity: 1, y: 0, rotation: -4, duration: 0.45, ease: "back.out(1.6)" }, at("T", "pdf", 1) - 0.12);
      tl.fromTo("#t_pdf2", { opacity: 0, y: 60, rotation: -2 }, { opacity: 1, y: 0, rotation: 5, duration: 0.45, ease: "back.out(1.6)" }, at("T", "pdf", 1) + 0.05);
      show("#t_dm", at("T", "dm") - 0.12, { s: 0.92 });
      M.finish({ kw: {"tokenization": "gold", "temperature": "gold", "kv": "gold", "hallucination": "gold", "embeddings": "gold", "chunking": "gold", "hybrid": "gold", "reranking": "gold", "tool": "gold", "react": "gold", "mcp": "gold", "judge": "gold", "faithfulness": "gold", "caching": "gold", "routing": "gold", "injection": "gold", "quantization": "gold", "lora": "gold", "interview": "gold", "concepts": "gold", "pdf": "gold", "comment": "gold", "dm": "gold", "ai": "gold"} });
