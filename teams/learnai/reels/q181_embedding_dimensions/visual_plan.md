# Visual plan: q181 Bigger embedding dimension, better search? (Amazon)

Idea in one line: dimension helps only up to a point; Matryoshka models can be cut short (OpenAI 3-large at 256 beats ada-002 at 1536 on MTEB), memory falls 12x, but measure on your own questions (our Qwen3 run: 27/30 at 1024, 23/30 at 256).
Mute test: "dimension badhao, search behtar?", a quality curve that flattens while the cost line keeps rising, a 3072 bar cut to 256 that still beats a 1536 bar, nested dolls 3072 > 1024 > 256, 123 GB vs 10 GB bars, two 30-square grids (27/30 vs 23/30).

| Scene | Spoken (short) | Picture | Built with |
|---|---|---|---|
| A | Amazon asked: bigger dimension, better search? | Frame 0 headline; substack header, then Q30 highlighted with "Amazon · PracHub" | sub_header.png, sub_q.png (cap2.mjs) |
| B | Up to a point; quality a little, cost in full | Chart: green quality curve flattens after a dashed "ek had" marker, red cost line straight up; chips | SVG paths drawn on the words |
| C | Embedding = numbers; similar meanings close; dimension = how many; OpenAI 3072 cut to 256 beats ada-002 1536 | Text chip -> vector; 3 dots (refund + paisa wapas pull together, canteen far); 3072 gold bar, red cut at 256, rest fades; cyan 1536 bar; "256 wala aage"; OpenAI paragraph with the phrase highlighted; "6x chhota, phir bhi behtar" | oai_256.png (cap3.mjs), bars + count() |
| D | Rough meaning first, detail last; address; Matryoshka | 12 tiles, first 4 gold, last 4 cyan; city / area / lane cards, city lit green; nested dolls 3072, 1024, 256 | tiles, cards, dolls |
| E | 1 crore chunks x 4 bytes: 123 GB vs 10 GB, 12x | Two vertical bars counted up, chips "12x kam memory", "12x kam hisab" | bars + count() |
| F | Benchmark is not your data; our Qwen3 run 27/30 vs 23/30 | Two 30-square grids turning green/red on the numbers | daily-20261205/dims_run.py |
| G | Interview answer | Five answer rows | .ans |
| H | 1 crore chunks, 32 GB RAM: how many numbers? | Question + 256 / 512 / 768 / 1024 chips + Comment karo | text |
