# Michael Jordan: Father's Day 1996 (v1, free voice, waiting for the owner's review)

Hook question: why is he crying on the floor? Closed only on the last two words. Free Edge voice (Andrew), sound effects synthesised in `mix.py`, no music (the owner adds the song).

## Narration
1. [0.0s] Michael Jordan just won the title. So why is he crying on the floor?
2. [3.9s] The reason was hiding on the calendar.
3. [6.2s] Five years earlier, he won his first title. He cried that night too. But his dad was right next to him.
4. [12.1s] They won again. And again. But one month after the third title, his dad was gone.
5. [17.3s] So Michael quit basketball.
6. [19.3s] When he finally came back, he lost in the playoffs.
7. [22.1s] So the next season, the Bulls won 72 games. No team had ever done that.
8. [27.5s] In the Finals, they needed one more win. But they lost two in a row.
9. [31.7s] So it came down to Game 6. But he couldn't find his shot. He missed fourteen.
10. [36.2s] The Bulls won anyway. So Michael grabbed the ball, lay down on the floor, and cried.
11. [41.3s] It was his first title without his dad. And it was Father's Day.

On screen at the end: "Send this to someone who misses their dad". Debate question for the caption: "Which title meant the most to Jordan?"

## Facts
- Game 6, June 16, 1996 (Father's Day), Bulls 87, Sonics 75; Jordan 5-for-19 (14 misses); Bulls led 3-0, then lost Games 4 and 5: statmuse.com, wikipedia.org/wiki/1996_NBA_Finals
- He lay crying on the locker-room floor with the ball; "This is for Daddy": time.com, archive.seattletimes.com (June 17, 1996), ballislife.com
- 1991 title: in tears, his father beside him: chicago.suntimes.com (April 17, 2020)
- Father died July 23, 1993, about a month after the third title; first title since then was 1996: nba.com, time.com
- From general knowledge, not re-checked this time: third title June 20, 1993; retired Oct 1993; back March 1995 in number 45, lost to Orlando in the playoffs; 72-10 was the record in 1996 (broken by the 73-win Warriors in 2016).
- The father is drawn only as a golden silhouette, no face. The locker room and arena are our own design, not copied from footage.

## Build
`python3 voice_free.py <dir>` -> `python3 build.py` -> cues from `window.sfx()` -> `python3 mix.py <dir>` -> `node render.mjs <out> <from> <to>`.
