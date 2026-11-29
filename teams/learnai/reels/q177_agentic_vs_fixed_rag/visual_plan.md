# Visual plan: q177 Agentic RAG vs fixed RAG (Apple)

Idea in one line: one search answers it (fixed pipeline) vs the next search needs the last result (agentic loop).
The picture that explains it with the sound off: a 1-search pipeline beside a search 1 -> result -> search 2 chain, then a model-search loop whose wrong first step turns every later step red.

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes (at least six words) | On-screen labels (1-3 words each) | Built with (helper names or custom) |
|---|---|---|---|---|
| A | Apple ne poocha: agentic kab, fixed kab | Hook headline at frame 0, then the post header and the real highlighted question with its Apple · Glassdoor label pushing in slowly | kab kaun sa?, Source | custom GSAP (show/hide, push-in), substack screenshots |
| B | jawab: 1 search = fixed, depend = agentic | Two rows build: 1 search -> jawab tagged FIXED; search 1 -> natija -> search 2 whose arrows turn gold, tagged AGENTIC | FIXED, AGENTIC, natija | custom nodes and arrows |
| C | fixed pipeline: ek raasta | Vertical pipe sawal -> 1x search -> top chunks -> 1x LLM call -> jawab; the example question and leave-policy chunk swap in, answer turns green | FIXED PIPELINE, leave policy | custom nodes, crossfade |
| D | agent ko simple sawal: 3 calls | Three step cards appear, then two bars grow: fixed 1 call (green, one third) vs agent 3 calls (red, full), cost and wait chips | maan lo, 1 call, 3 calls, ~3x | custom bars (scaleX) |
| E | multi-step sawal | Question bubble, then a chain: sales report -> product = P7 -> P7 ki policy; the link turns gold, then a fixed pipeline dims the chain and FAIL lands | natija se bani, FAIL | custom chain |
| F | agentic: search tool in a loop | MODEL and SEARCH boxes with a two-arrow loop, two decision chips, then a step 1 -> 2 -> 3 row where red spreads from step 1 | loop, steps ki limit, har step log | custom boxes and arrows |
| G | interview mein bolo | Five answer cards stack one by one on the spoken words | INTERVIEW ANSWER | cards |
| H | customer sawal: fixed ya agentic? | The customer's two-part question bubble, the choice, the comment chip | fixed ya agentic?, Comment karo | text |
