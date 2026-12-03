# Visual plan: q179 Fine-tune on One GPU: Full or LoRA?

Idea in one line: full fine-tuning changes every weight and the GPU memory overflows; LoRA freezes the weights and trains two thin matrices (0.39 % of the numbers in our example), merges back for free; QLoRA shrinks the frozen model so a big one fits.
Mute test: a viewer without sound sees one GPU full of weights turn gold (FULL) against LoRA, a GPU memory stack that overflows red, a frozen grid with two thin gold strips and a to-scale bar of 3 px against a full-width bar, a merge, a model that shrinks to fit the GPU, and NEW FACTS going to RAG, not fine-tune.

Colour code: weights/model = cyan, changed/adapter = gold, fits/right = green, overflow/wrong = red. Example numbers (4096 x 4096, rank 8) carry an EXAMPLE pill and come from `state/runs/q179_lora_run.py`.

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes | On-screen labels (1-3 words each) | Built with |
|---|---|---|---|---|
| A | Question: one GPU, full or LoRA? | Frame 0 headline over a GPU card full of 40 cyan weight tiles; on "full" all tiles turn gold, FULL and LoRA chips land on their words | 1 GPU / FULL / LoRA | custom grid and chips |
| B | Answer LoRA, QLoRA if huge; fine-tune = train a ready model on your data | Giant LoRA word and a QLoRA chip, then they clear and BASE MODEL, YOUR DATA, an arrow and TUNED MODEL build top to bottom | LoRA / bada model: QLoRA / BASE MODEL / YOUR DATA / TUNED MODEL | custom cards |
| C | Weights are numbers; full changes all; GPU holds weights + gradients + optimizer state and overflows | A grid of 30 tiles with real numbers turns gold on "badalte"; then a GPU card gets three stacked blocks (cyan weights, gold gradients, violet optimizer state); the top block pokes out of the card and turns red with the card border | WEIGHTS / sab change / GPU memory / kai guna memory / NAHI AATI | custom grid, blocks |
| D | LoRA steps: freeze, two thin matrices, 4096 x 4096 vs rank 8 numbers | 5x5 weight grid goes grey with FROZEN; a tall strip B and a wide strip A land beside it with ADAPTER; then the full number counts up to 16,777,216 on a full-width bar, the LoRA number to 65,536 on a 3.4 px sliver (true scale), chip 0.39 % | STEP 1/3, STEP 2/3 / EXAMPLE / 4096 x 4096 / A: 8x4096 / B: 4096x8 / FULL / LoRA / 0.39 % | custom grid, strips, count-up |
| E | Merge adapter back, no extra latency; QLoRA: 4-bit frozen model, authors' 65B on 48 GB | The strips slide into the grid, tiles turn gold, MERGED and NO EXTRA LATENCY; then a GPU card with a too-tall MODEL block (red) that shrinks to a short 4-BIT block with a gold ADAPTER on top, card turns green; claim line 65B model to 48 GB with a source label | STEP 3/3 / MERGED / NO EXTRA LATENCY / QLoRA / 4-BIT / 65B / 48 GB / authors' claim | custom |
| F | Boundary: new facts go to RAG, not fine-tune | NEW FACTS card (EXAMPLE pill) above two cards: FINE-TUNE with a red cross, RAG with a green tick | BOUNDARY / NEW FACTS / FINE-TUNE / RAG | custom cards |
| G | Interview answer | Five answer rows land on their spoken words | INTERVIEW ANSWER + rows | .ans rows |
| H | Have you fine-tuned? yes/no, comment, follow | Question, HAAN and NAHI chips, a Comment chip, a FOLLOW pill that presses on "follow" | HAAN / NAHI / Comment karo / + FOLLOW | chips |
