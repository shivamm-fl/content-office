# Visual plan: q185 Canva: "bodybuilder" search shows only men, ship a fix today

Idea in one line: the library holds ~50 men photos per woman photo and search ranks by match, so the top 10 has ~0.2 women; today you add a re-ranker after search that fills the top 10 slot by slot, gives the group behind its share its best photo, keeps a minimum match line, and you measure share and clicks in an A/B test (LinkedIn did this: ~3x representative searches, business metrics unchanged).
Mute test: the real question highlighted, a search bar "bodybuilder" with 10 dark tiles, 1 : 50 library grid, 10 × 1/51 ≈ 0.2, a pipeline with a new orange "re-rank" box, two lanes merging into 10 slots (women land at 4, 7, 10), a relevance chart with a minimum line, an A/B split with two bar pairs, "~3×" card, the answer list, "nurse" with 10 orange tiles and "same code?".
Look: swiss (look kit). Every photo is the same plain figure; ink = man, accent = woman, with a legend.

| Scene | Spoken (short) | Picture | Labels | Built with |
|---|---|---|---|---|
| A | Canva asked: bodybuilder shows almost only men, fix by tonight | Source page with Q01 highlighted and its label, search bar "bodybuilder", 10 dark result tiles, stamp | man / woman legend, ship a fix by tonight | q185_q.png (capq.mjs), tiles |
| B | 1 woman photo per ~50 men; search ranks by match; top 10 has ~0 women | 51-tile library with one orange tile ringed, big 1 : 50, 10 numbered slots filling dark, 10 × 1/51 ≈ 0.2 | woman : man photos, women expected in the top 10 | tiles, slots |
| C | Retraining takes weeks; today add re-ranking after search | Card "Retrain the model" with "weeks" stamp fading; query → search → re-rank → results with the re-rank box filling orange; before/after rows | new step, today, before, after | boxes, dotted arrows |
| D | Top 200; fill top 10 one by one; group behind its share gets its best photo | Men lane (7 tiles with scores) and women lane (3 tiles), 10 empty slots fill M M M W M M W M M W while lane tiles fade, counter 0→3 | top 10, women in top 10, target: at least 3 each | tiles, slots, counter |
| E | Minimum match line; gender guess can be wrong, use tags | Five orange rows with bars .91 .84 .80 .41 .22 and photo names, a vertical orange line at .6, the two low rows fade; grey tile → "guess: ?" box, chips woman / fitness | minimum line, can be wrong, use the photo's tags | bars, svg line, chips |
| F | A/B: half old, half new; share up, clicks same; LinkedIn ~3x | 12 user dots split into A and B cards; bar pairs (share: short dark vs long orange; clicks: equal) with a tick; LinkedIn card "~3×" + no drop tick | A/B test, women in top 10, clicks, Source arxiv | bars, card |
| G | Interview answer | Five numbered lines appearing on their words | retrain: later … A/B: share + clicks | serif list |
| H | nurse shows only women: same code? | Search bar "nurse", 10 orange tiles, big "same code?", Comment box | same code?, Comment | tiles |
