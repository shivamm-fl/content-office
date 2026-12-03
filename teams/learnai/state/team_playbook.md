# Team playbook

The team's living craft notes, by role: how a good hook, script, picture or caption is made here. Every agent may edit this file freely. Add a short dated line when you learn something that will help the next reel (a pattern that works, a mistake you will not repeat); fix or delete a line when it turns out wrong. Rules the owner gave are in `state/learnings.md`; this file is for what the team finds out by itself. The goal behind every line: grow the handle.

## Everyone
- 2026-10-18: Read `state/learnings.md` (Owner corrections) before you start; the owner's own words are the strongest signal we have.

## Scriptwriter
- 2026-10-18: Write for the viewer: the question the reel asks is answered in the first lines, in plain words, and the viewer leaves with something usable. Check that against the title before you finish.
- 2026-10-18: Ask the growth analyst for a two-line read of the hook and the first three lines before the script goes on.

## Researcher

## Strategist
- 2026-10-20: A reel, even a single one, can go out as an Instagram trial reel to try a new hook or format on non-followers (`docs-notes/trial-reels.md`); two versions of one reel only now and then.

## Motion designer
- 2026-10-18: Do not hold a scene after its line has ended; long gaps between parts read as dead air on the phone.
- 2026-10-20 (a003): For a model-fit idea, draw the real run: the exact points and curves of the printed run on one SVG chart (clip the wild curve at the frame) beat labelled boxes. SVG paths drawn with dashoffset need opacity 0 until their start time, or the round cap shows as a stray dot. A chart panel must fade in with its first element, or it sits empty on screen.

- 2026-10-21 (q110): `M.W` strips `, . : ! ? "` from the caption word before matching, so a number like 0.30 is written "030" in `M.W`. A bare tag/label you add for one phase must be `gone()` when that phase ends, or it stays over the next picture (the layout check flags it). `M.dist` bars fill `p` of the height: with p<=0.3 the picture is a thin strip, so draw rank-heights and put the real % on the top bar only.
- 2026-10-22 (q113): `M.box(...).show()` and `M.arrow(...).show()` return nothing, so keep the handle in a variable (`const h = M.box(...); h.show(t)`) when you want `h.hide(t)` later. When the voice's example numbers must be real, run the measurement yourself and use the printed numbers: the script's numbers did not reproduce on the run machine (0.2 / 4.8 / 47.9 ms, not 0.3 / 7.7 / 84.6). Start a scene's first picture on its first spoken word: q113 scene I showed ~1 s of empty frame.
- 2026-10-24 (q114): A long scene with phases (card, chat, stamps) needs one `data-nofit` full-canvas container per phase (`grp`), shown and faded on spoken words; `M.fit` measures only elements with a size, so call it only in scenes without containers. The template has just `#sA`: add a `<div class="beat" id="sX">` per scene or every `M.$` target is null. Put mini-animations (cells) where they do not overlap the sub-label text.

- 2026-10-24 (a006): `M.icon`/`M.box` kinds that do not exist (e.g. "hat") silently draw a star: check `Viz.ICONS` first. Put the "?" placeholder under a value `gone()` when the real value lands, or the layout check flags overlapping text. Keep EXAMPLE pills clear of other labels (they collided with scissors and a section title).

- 2026-10-24 (q115): `M.W` matches the caption token case-sensitively ("Reranker", "Cohere", "Comment" capitalised in the voice text). For a list that re-orders, draw ONE card list and move the cards with `tl.to(y)` (badge swaps old/new rank); the same objects across scenes teach better than new boxes. Show a scene's first picture at its first phrase, not on the key word, or the opening seconds are empty.
- 2026-10-25 (q117): A concept about "what goes inside a box" (context window) reads best as one labelled window whose cards land on their spoken words, then the same window again with cards turning red and sliding into a bin. Do the counter (x10) with a plain-object tween and onUpdate; keep the wrong answer bubble on screen while it runs.

## Packager

## Growth analyst
- 2026-10-20: Put one line in `state/experiments.md` before a trial reel goes out (what is new, what we look at), read it 72 hours later, and call a few hundred views promising or weak, never proof.

## Community manager

## Motion Designer: a007 notes (2026-10-25)
- `M.W` strips punctuation from the caption words and the number commas ("1,000" is "1000"): look up `"bill"`, `"order"`, `"10000"`, never `"bill:"` or `"10,000"`.
- To show a size ratio honestly, draw equal frames with grid cells of true relative area (a 4.2x token cost = 2.05x side) instead of counting out hundreds of tiles.
- Devanagari token pieces are byte fragments and cannot be shown as text: use blank coloured tiles for them, and real text only for English pieces.
- Do not name a scene `M`: it clashes with the `M` kit object; call the element `M_`.

- 2026-10-26 (q119): A card that moves out of one panel into another must be created after the target panel or get `style.zIndex`, or the glass panel hides it. For a "size stays flat" idea, true-scale bars (25 vs 750 words, 55 vs 750) with a counter beat a table; a tile strip (30 turns) shows "history" before the bars appear.

- 2026-10-27 (a009): For "numbers change vs numbers stay" (training vs inference) draw one chart function and use it twice: the model line is tweened through the real run states (`{w,b}` plain object, `onUpdate` sets the SVG line, gap segments, tile text and loss bar), so loss, line and tiles move together. Show the loss as vertical gap segments from dot to line. If the brief's run file is missing, reproduce the numbers by searching the settings (here x=1..5, w=b=0, lr 0.02, loss printed after the update) and save the script and output in `state/runs/`. Keep a pill like CHEAP out of the row of chips it describes; put a label under a grid, not inside it.

- 2026-10-28 (q122): `make_reel_audio` cue phrase indices must exist: count phrases per scene (split on `|` and `||`) before writing cues, or the voice step fails with IndexError. `M.W` cleans `, . : ! ? " “ ” 。` so look up `"naam"`, `"Order"`, `"user_id"`; use the n argument for repeated words ("kab", 2nd "nahi"). For "same text, wrong pick" draw two identical cards plus a pointer tweened up and down, ending on one card with a red stamp.

- 2026-10-29 (q124): `M.fit` only scales to the width of the safe area, so a wide, short picture (two rows of cards) stays small: stack taller cards (h 190-320) and move the last tag lower to fill the 200-1300 band. For a "same door, then guards" idea draw the door once as a custom card and land the guard cards on their spoken words (Origin, localhost, authentication).

- 2026-10-30 (q126): Inside a flex row, a `<span>` next to plain text loses its spaces ("thesecretcode"): wrap the whole text in one `white-space:pre` span or use `&nbsp;`. A stamp laid on a box hides the box's label (layout check "text_occluded"): put the stamp below it. For "a list where some attacks pass, some fail", one card per group (3 friendly ticks, 6 attack rows) with the rows flipping red on the spoken count beats a table. The queue item and `state/runs/` file may be missing from the brief: write the stub run yourself and save its output there.

- 2026-10-31 (q128): For a "compare groups over many pairs" idea draw ONE 20x10 grid of pair-tiles (top half group A gold, bottom half group B cyan) and reuse it in three scenes: it fills green per group, then dims to leave only the flipped tiles ringed. Pick the "yes" and flip tiles with a seeded shuffle so the counts match the stub run (90/74/16) and the grid does not look sorted. The queue item can be missing from the brief: add it from the brief and write the stub run into `state/runs/`.

- 2026-11-01 (q130): For "where does the time go" (latency, cost, steps) draw ONE waterfall of span bars (label column, faint track, bar placed by start and length) and reuse it in several scenes: rows land on the spoken steps, the total tag lands on the number, then it is ringed, tagged with an id chip, and finally re-sorted by length with `tl.to(row,{y})` (percent tags land on their words). A count-up clock card from 0.0 to 20.0 s makes the frame-0 hook concrete. `M.W` strips dots, so "7.2" is looked up as "72", "12.8" as "128", and "tool?" as "tool". Bars at the right edge of a track collide with chips placed after the track: put the duration inside the bar (`minIn`) there. Rows that swap places during a sort trigger transient overlap warnings in the layout check; they are harmless.

- 2026-11-04 (a017): For a "step by step" idea reuse ONE text strip (tiles for the growing text) and one options card in every step; the picked tile lands on the strip on its spoken phrase. The owner's voice read the ~180-word script in 66 s, far under the 90 s target (about 2.7 words per second): size scripts by words, not by the target seconds. A number in the script needs a `{spoken}` form (`70{seventy} percent`) or lint_script FAILs. `M.W` cleans the caption token, so look up "sky", not "sky,".

- 2026-11-04 (q139): For "a threshold that moves" (z-score masking) draw ONE dot plot with a broken axis (`//`) so 20 normal charges pile near Rs 500 and the big ones sit far right; the threshold line is a tweened `x` (34484 to 43189) so the viewer sees the second charge slip under it, then the median+MAD line hugs the pile. Reuse the plot in three scenes via one `strip()` function and the sorted-bars pair (values, then distances via `scaleY` with `transform-origin: bottom`) for median and MAD. The brief's numbers only reproduced with the population std (`pstdev`, max z for n=21 is 4.47) and a searched set of 20 charges: saved in `state/runs/q139_anomaly_run.py`. Panels at y 430-1290 fill the band; chips under the axis must stay inside the panel.

- 2026-11-05 (a019): For "trim a ranked list two ways" (top-k / top-p) draw ONE list card (rank badge, word, bar of true relative length, percent) and rebuild it in every scene, with a running-total meter (marker at p) that climbs as rows turn green; top-k is a gold cut line under rank 3 and the rest fade red; a closing scene of six outline slots per row shows "fixed 3" against "2 or 6". Rank badges that turn gold must tween border and text colour, not background plus dark text (contrast check fails mid-tween). `M.W` cleans the caption token, so look up "rakhe", "Delhi", "jaao", never with a comma or dot; the n argument is 0-based. Swap two bottom tags with the first one gone 0.3 s before the next lands, or the layout check flags overlap.

- 2026-11-06 (a020): For "a score changes with a setting" (repetition penalty 1.0/1.2/1.5) build ONE four-row next-word card whose bars and percents are tweened with `onUpdate` (state object per row) and a dial card (marker plus value text) tweened in step, then reuse both in the next scenes starting from the previous values; the gold ring moves from the used word to the winner. Attempt 1 left no state entry: always write `state/phase5_status.json` for the item before the gate. `new_reel.py --help` creates a folder named `--help`: never pass flags to it.

- 2026-11-12 (q157): `M.fit` lives in `viz.js`: a hand-built reel that loads only `fx.js` and calls `M.fit` throws "M.fit is not a function" and every snapshot is blank (the check reports a page_error): load `kit/viz.js` and call `Viz.install(M)` first. In contact sheets one cell is 660 px for 1920 px, so judge empty space by that scale. For "wait versus first sound" draw two lanes on one time scale (6.0 s red block against a 0.8 s sliver plus chunk tiles) and count a red timer up from frame 0 for the hook. A tag chip placed inside a card must sit on the label row (card top + 14), not over the text row.

- 2026-11-16 (q165): Do not name custom CSS classes `.tag`, `.ln`, `.tl`, `.row`, `.big`, `.bar` in a hand-built reel: the kit CSS already uses some, and text escapes its card (check reports escaped_container). Prefix your own (`q_`). A count-up number needs its own early appearance (0 on screen from the first spoken word of the scene), or the first seconds of the scene are empty.

- 2026-12-03 (q179): In a hand-built reel, a chip placed over a JS-built grid hides behind the tiles (they are appended later in the DOM): give the chip `z-index:5`. For "tiny share of a big number" draw a true-scale bar pair (880 px against 3.4 px for 0.39 %) next to the count-up numbers, with a "to scale" label. Do not tween `textContent` (no plugin, not seek-safe): use two labels and fade one into the other. The owner's ElevenLabs clone returned HTTP 401 (plan does not allow cloned voices), so the studio fell back to Swara.
