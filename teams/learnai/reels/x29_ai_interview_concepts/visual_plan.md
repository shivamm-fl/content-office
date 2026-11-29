# Visual plan: x29 AI engineer interview, 18 concepts

Idea in one line: a hook, then 18 dense concept cards (~1 s each, one per spoken name) that people pause and save, then "comment AI" for the PDF.
Format reference (format only): instagram.com/reel/DgSKHgETA__. Topic list, wording and design are ours (Learnvora navy/gold, built from concepts.json in reel-lab/briefs/x29).

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes (at least six words) | On-screen labels (1-3 words each) | Built with (helper names or custom) |
|---|---|---|---|---|
| A | AI engineer interview dene ja rahe ho? Pehle ye 18 concepts pakke kar lo. | Big hook text at frame 0, 18 dim concept tiles light up gold one by one | AI ENGINEER, INTERVIEW, 18 concepts | custom tiles, tl.to stagger |
| B-S | one concept name each (Tokenization ... aur LoRA) | One concept card: title, one-line meaning, 4-box flow with the key step in gold, 4 numbered how-it-works rows, source footer; area label and 18-step progress bar on top | concept title, area, NN / 18 | custom card from concepts.json, show() stagger |
| T | Poori PDF chahiye, interview questions ke saath? Comment karo "AI", PDF seedha DM mein. | Big "AI" keyword, two real PDF pages fan in, DM card slides in | PURI PDF, COMMENT, "AI", DM mein | show(), PDF page renders |

Captions are hidden on the cards (the card title is the spoken word); they show on the hook and the CTA.
