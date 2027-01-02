# Music library (legal, free)

All by Kevin MacLeod, incompetech.com, Creative Commons By Attribution 4.0: commercial use allowed, **credit required in the caption**. The tracks are not in the repo; the full catalogue with links is at `https://incompetech.com/music/royalty-free/pieces.json`.

Credit line: `Music: "<title>" by Kevin MacLeod (incompetech.com). Licensed under CC BY 4.0: creativecommons.org/licenses/by/4.0`

Moods come from the composer's own tags. "Big moment" = the second where the track jumps after a quiet part (measured, not heard).

| Mood | Track | Big moment | Used in |
|---|---|---|---|
| Comeback / drama | Long Road Ahead | 33.67 s, after near silence | Klay part 1, option 1 |
| Comeback / drama | Hero Down | 137.17 s, slow rise | |
| Triumph | Heroic Age | | Deni WE WEAR 8 (owner's choice) |
| Triumph | Magistar | 158.59 s, sharp | Klay part 1, option 2 |
| Triumph | Undaunted | 80.89 s | |
| Tension | Movement Proposition | 108.61 s | Klay part 1, option 3 |
| Tension | Interloper | 53.08 s | |
| Tension | Hitman | 51.94 s | |
| Sad | Touching Moments Two - Higher | | Durant MVP |
| Sad | Bittersweet, Lasting Hope | | |
| Funny | Sneaky Snitch, Fluffing a Duck, Monkeys Spinning Monkeys | | |

## How to use it
`tools/music_hit.py` puts the big moment on a WORD of the film, stops the music on the bad moment, brings it back as a build-up, and keeps it 11 dB under the voice. Example: `klay-941/script.md`.

## Rules taken from the "how AI edits my videos" reel (Dec 31 2026)
- Music is chosen by the mood of the script, and its peak lands on the film's peak.
- From the next film on: shots, effects and music are tied to words (`word#n+offset` in the words file), not to seconds, so a new voice moves everything with it.
- Not taken: the reel's paid software and its commercial songs (they get blocked on YouTube).
