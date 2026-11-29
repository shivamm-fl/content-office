# Visual plan: s031 Eviction, LRU vs LFU (Day 31)

Idea in one line: a cache with 3 slots is full; we watch which key leaves under LRU (oldest read) and LFU (lowest count) on the same reads, then see LFU's stuck-key weakness and decay.

Simulation checked in python before drawing (3 slots, reads Home Home Home B C D E Home): LRU evicts Home on D, B on E, then Home is a MISS; LFU evicts B on D, C on E (tie on count 1, older first), then Home is a HIT (count 4). Closing question A B C A D under LRU evicts B (not revealed in the reel).

| Scene | Spoken (short) | The picture: what is drawn, what moves, what changes | On-screen labels (1-3 words each) | Built with |
|---|---|---|---|---|
| A | cache bhar gaya, kise nikaloge? | three filled slots flash red FULL, a new key drops in above them with a gold "?" | CACHE FULL, NEW, ? | custom slots |
| B | cache = copy, memory limited, eviction, next read goes to DB | slots fill and a memory bar reaches 100 %; an old key slides out (EVICTION); its next read travels to a DB node, red SLOW | MEMORY 100%, EVICTION, DB, SLOW | slots, bar, node |
| C | LRU = least recently used | three keys with "last read" times (2 s, 5 min, 2 h); the 2 h key turns red and drops out; loop arrow "read now → read again" | LRU, least recently used, last read, OUT | custom |
| D | the LRU run | read strip Home×3, B, C, then D, E, then Home lights word by word; slots ordered oldest→newest; D pushes Home out, E pushes B out; Home read → MISS → arrow to DB; "popular key gone" | oldest, newest, REPORT, MISS, DB | slots, read strip |
| E | LFU = least frequently used, same reads | slots with count badges ×3 ×1 ×1; D replaces B (lowest count), E replaces C; Home read → ×4, HIT | LFU, count, lowest count, HIT | slots, badges |
| F | LFU weakness: yesterday's viral reel, decay, Redis 1 min | slot with "viral reel" count rolls to 1,000,000 and stays (gold lock); new reels cycle in and out of the other slots; DECAY chip, the count falls; small note Redis decay 1 min (default), Source: redis.io; EXAMPLE pill | viral reel, today: 0 reads, new reels, DECAY, every 1 min | slots, count |
| G | when which | two lanes: LRU with a bar chart of a few hot keys + DEFAULT badge; LFU with hot keys held while a stream of one-time scan keys passes by | LRU, DEFAULT, LFU, hot keys, one-time scan | lanes |
| H | interview answer | six answer cards land on the spoken parts | INTERVIEW ANSWER | cards |
| I | question | 3 slots · LRU; reads A B C A D light up; "D → who leaves?"; Comment karo | 3 SLOTS, LRU, who leaves? | read strip |
