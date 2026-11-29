# Visual plan: q178 Upgrade the embedding model (Anthropic)

Idea in one line: query and documents must come from the same embedding model; our own run shows a relevant document dropping from rank 1 to rank 4 when it is left on the old model.
Mute test: a viewer without sound sees "mix? NAHI", the ranked list where Refund policy falls below Canteen menu, two model spaces pointing different ways, and a 3-step migration where search moves to the new index only after the eval.

Colour code for the whole reel: old model = cyan, new model = gold, good = green, bad = red.

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes | On-screen labels (1-3 words each) | Built with |
|---|---|---|---|---|
| A | Anthropic interview: mix old and new embeddings in one index? | Frame 0 headline; the substack post header, then the real question highlighted with its "Anthropic · DataInterview, 2026" label, slow push-in; chip at "index" | embeddings mix karoge? / ek index? / Source | sub_header.png, sub_q.png (cap2.mjs, 430 px, DSF 3) |
| B | No. Same model for query and docs; re-embed the corpus | Big NAHI; QUERY and DOCS boxes both tagged model B, "same model" chip; a corpus grid of 12 cyan tiles flips to gold one by one at "dobara" | NAHI / same model / poora corpus | custom boxes, tiles |
| C | Tempting idea; our run: refund 0.77 rank 1, then 0.24 rank 4 below canteen | Two 384 pills, then "humara run": query chip, 4 ranked rows with bars and scores (refund .769, password .590, shipping .486, canteen .391); refund dot turns cyan (old model), its bar shrinks to .244 and the row slides to rank 4, canteen lit above it | 384 = 384 / humara run / new / old model / rank 4 | rows + count(); data from reel-lab/briefs/daily-20261129/mix_demo2.py (all-MiniLM-L6-v2 → bge-small-en-v1.5) |
| D | Each model learned its own directions; same dims, math works, meaning does not | Two panels "model A" / "model B", the same "refund" sentence drawn as an arrow pointing a different way in each; chips "dims same" (green) then "matlab alag" (red) | kyun? / dims same / matlab alag | arrows (wipe) |
| E | 3 steps: new index; dual write + backfill from original text; eval recall@10, then switch | OLD INDEX (cyan, 6 tiles) + NEW INDEX (gold, empty); "users search" pill under old; STEP 1/3..3/3 kicker; a doc tile splits into both indexes; old tiles re-embedded into gold tiles; recall@10 cards old ? / new ?, new turns green "behtar"; search pill slides to the new index, old dims | STEP n/3 / users search / original text / recall@10 / behtar | boxes, tiles |
| F | Re-embed needs the original text; store text + model name with every chunk | A chunk card with only a vector row and a red "text: nahi" slot; chip "source se laao"; then the full card: vector, text, model, green border | original text / text: nahi / source se laao / store karo | card rows |
| G | Interview answer | Six answer rows appear on their words | INTERVIEW ANSWER + rows | .ans |
| H | During migration, which index serves search? | The question line appears, then the two index names light cyan and gold, then the Comment chip pops in | purana ya naya? / Comment karo | text |
