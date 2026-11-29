# Visual plan: d030 Sliding window (rules: docs-notes/diagram-first-visuals.md)

Idea in one line: a k=3 window box slides over [2,1,5,1,3,2]; one cell enters (+), one leaves (−), the sum updates instead of being re-added.
The picture that explains it with the sound off: the gold window box, a green "+" on the entering cell and a red "−" on the leaving cell, the running sum 8→7→9→6 with best 9.

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes | On-screen labels | Built with |
|---|---|---|---|---|
| A | k lagatar numbers ka max sum, bina dobara jode | The array row with a gold k=3 window box that sweeps across it under the title | SLIDING WINDOW, k = 3, dobara jode bina? | row(), win() |
| B | Problem, given, k=3, answer 9 | Rule chips, given cells pop in on each spoken number, window lands on 5,1,3 in green with answer 9 | PROBLEM, k lagatar, max sum, given, answer 9 | row(), win() |
| C | Brute force: 8, 7, 9, 6; 100,000 × 1,000 ≈ 99 million; O(n·k); 6 s | Window steps through 4 positions, each sum drops below the row; then n/k numbers, 99 million, O(n·k), our-run 6.13 s | BRUTE FORCE, k additions, ≈ 99 million, O(n·k), 6.13 s | row(), win() |
| D | Bottleneck: 1 and 5 in both windows | Window 1 (2,1,5) and window 2 (1,5,1) stacked with the overlap aligned; the overlap column outlined red | BOTTLENECK, dobara jode | row() ×2 |
| E | Khiskao: ek andar, ek bahar; new = old + in − out | Window box slides one step; green + on the entering cell, red − on the leaving cell; formula card builds term by term; window edges pulse | SLIDE, new = old + in − out, sirf kinare | row(), win(), badge() |
| F | Dry run 8 → 7 → 9 → 6, best 9 | Window slides 3 times; equation line per step; sum and best boxes change | DRY RUN, sum, best, answer 9 | row(), win(), stack() |
| G | Code | The Python function, line highlighted as spoken; a small row shows a[r] (+) and a[r−k] (−); real output 9 | CODE | code block |
| H | Our run: 199,000 ops, 0.021 s; O(n), O(1) | Two bars: brute (red, full) vs sliding (green, tiny) with ops and seconds; complexity chips | our run, O(n), O(1) | hbar |
| I | Signal: subarray/substring; variable window | SIGNAL chips; a row where the right edge grows, box turns red when the condition breaks, left edge shrinks | SIGNAL, subarray, substring, grow, shrink | row(), win() |
| J | Interview answer | Four answer cards stack up, + in green, − in red, the two complexities | INTERVIEW ANSWER | cards |
| K | Question: [4,2,1,7,8,1,2], k=2 | Cells pop in, k = 2 window, "max sum = ?" | k = 2, max sum = ?, Comment karo | row(), win() |

Facts: our run (reel-lab/briefs/daily-20261129/sw.py, 2026-11-29): n=100,000, k=1,000, brute 99,001,000 additions in 6.13 s, sliding 199,000 ops in 0.021 s. Code on screen run in d030_code.py: max_sum([2,1,5,1,3,2], 3) = 9; question answer 15.
