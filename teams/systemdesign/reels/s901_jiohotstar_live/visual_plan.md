# Visual plan: s901 JioHotstar, 6.5 crore live (extra, not a series day)

Idea in one line: 65.2 million viewers at once (ICC): 6 s segments mean 1 crore+ requests a second; CDN edges serve copies, adaptive bitrate drops quality instead of stalling, servers are added before the match (a new one needs ~90 s), extras switch off; cacheable APIs get their own CDN route.
Mute test: ICC line, video -> city copies, 6 s segment strip and phones, "1 crore+ requests har second", origin -> edges -> lakhs of dots, a live screen going 1080p -> 360p and blurring, a viewer spike vs late and pre-scaled server lines, two toggles switching off, same-for-all vs per-user columns.

| Scene | Picture |
|---|---|
| A | Frame 0 "6.5 crore log, ek hi match"; ICC sentence with 65.2 million highlighted; "load kaise jhela?" |
| B | VIDEO node -> 4 city nodes, copy tiles fly in; 3 racks + 3 green racks before the crowd |
| C | live video bar splits into six 6 s segments; three phones pull segments; 6.5 crore / 6 s = 1 crore+ requests a second; one server shakes, "nahi jhelega" |
| D | ORIGIN -> Mumbai, Delhi, Chennai edges; tile goes origin -> Mumbai once; 18 Mumbai dots light; "karodon? nahi", "origin tak: ginti ki requests" |
| E | LIVE screen 1080p, quality ladder, net bar drops red, next segment 360p, blur, "video rukta nahi", "adaptive bitrate" |
| F | Graph: viewers spike at match start, late servers ~90 s behind (red gap), pre-scaled servers before; "scale = abhi kitne log"; recommendations / personalization toggles off; "match chalta rahe" |
| G | SABKE LIYE SAME (video, live score) -> CDN alag raasta; HAR USER ALAG (login, list) -> servers fresh |
| H | Interview answer rows |
| I | live score: cache karoge? kitne seconds? Comment karo |
