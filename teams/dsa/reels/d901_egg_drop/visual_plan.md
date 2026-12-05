# Visual plan: d901 Egg drop puzzle (extra, not a series day)

Idea in one line: 2 eggs, 100 floors: binary search needs 50 worst case, steps of 10 need 19, shrinking steps 14, 13, 12 ... keep every path at 14 (14+...+1 = 105 >= 100), and the DP recurrence generalises it.
Mute test: a 100-floor building with marks, eggs falling and cracking, counters 50 and 19, a stacked bar chart that goes from uneven (10..19) to flat (14), the sum 105 vs 91, x(x+1)/2 >= 100, a two-branch DP tree.

| Scene | Picture |
|---|---|
| A | Frame 0 "100 manzil, sirf 2 ande"; GfG table row (Two-Egg Problem, Google, Microsoft); building, two eggs, "kitne drops?", red ? floor |
| B | Broken egg card splits in two halves, intact egg card; "worst case mein bhi pakka"; pause bars + "apna number comment karo" |
| C | Mark 50, egg falls and cracks, "1 anda bacha", cyan fill climbs 1..49 with counter, 50 drops; "galti unlimited" vs "sirf 1 anda tod sakte" |
| D | Marks every 10, 100 red, 91..99 cyan, 19 drops, "behtar: 50 se 19", "sabse kam? nahi" |
| E | Stacked columns first egg (violet) + second egg (cyan): 10..19 uneven; fix: 12 columns 14, 14 ... 14, 12 with a gold line "har raasta: max 14" |
| F | Marks 14 (green), 27, 39; "maan lo 27 par toota": 39 dims, egg cracks at 27, 15..26 cyan, 2 + 12 = 14 |
| G | Step boxes 14 13 12 ... 1 = 105; 13 + ... + 1 = 91; x(x+1)/2 >= 100, x = 14 |
| H | DP: 1 drop -> toota (e-1, d-1) / bacha (e, d-1); F(d,e) = F(d-1,e-1) + F(d-1,e) + 1 |
| I | Interview answer rows |
| J | 3 ande, 100 manzilen: kitne drops? Comment karo (answer 9, egg_check.py) |
