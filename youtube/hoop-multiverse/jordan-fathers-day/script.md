# Michael Jordan: Father's Day 1996 (v2, Clancy voice, waiting for the owner's review)

Hook question: why is he crying on the floor? Closed only on the last two words. Clancy (v1 used a free Edge voice), sound effects synthesised in `mix.py`, no music (the owner adds the song).

## Narration
1. [0.0s] Michael Jordan just won the title. So why is he crying on the floor?
2. [4.8s] The reason was hiding on the calendar.
3. [7.6s] Five years earlier, he won his first title. He cried that night too. But his dad was right next to him.
4. [13.7s] They won again. And again. But one month after the third title, his dad was gone.
5. [19.5s] So Michael quit basketball.
6. [21.3s] When he finally came back, he lost in the playoffs.
7. [24.5s] So the next season, the Bulls won 72 games. No team had ever done that.
8. [29.3s] In the Finals, they needed one more win. But they lost two in a row.
9. [33.8s] So it came down to Game 6. But he couldn't find his shot. He missed fourteen.
10. [39.1s] The Bulls won anyway. So Michael grabbed the ball, lay down on the floor, and cried.
11. [44.5s] It was his first title without his dad. And it was Father's Day.

On screen at the end: "Send this to someone who misses their dad". Debate question for the caption: "Which title meant the most to Jordan?"

## Facts
- Game 6, June 16, 1996 (Father's Day), Bulls 87, Sonics 75; Jordan 5-for-19 (14 misses); Bulls led 3-0, then lost Games 4 and 5: statmuse.com, wikipedia.org/wiki/1996_NBA_Finals
- He lay crying on the locker-room floor with the ball; "This is for Daddy": time.com, archive.seattletimes.com (June 17, 1996), ballislife.com
- 1991 title: in tears, his father beside him: chicago.suntimes.com (April 17, 2020)
- Father died July 23, 1993, about a month after the third title; first title since then was 1996: nba.com, time.com
- Back March 19, 1995 in number 45, back to 23 after Game 1 against Orlando, lost that series in six: cbssports.com, nba.com
- From general knowledge, not re-checked this time: third title June 20, 1993; retired Oct 1993; 72-10 was the record in 1996 (broken by the 73-win Warriors in 2016).
- The father is drawn only as a golden silhouette, no face. The locker room and arena are our own design, not copied from footage.

## Recording (Dec 23): Clancy (FLpz0UhC9a7CIfUSBo6S), eleven_v4, one take, 847 credits, 49.2 s. Owner said "תקליט" and asked for the KD / Victor settings.
Both used the default settings; KD used emotion tags, Victor none. This take follows KD: [intrigued] [softly] [serious] [sad] [excited] [emotional] [dramatic pause]. The take stays in the scratchpad.

## Build
`python3 el_voice.py <dir with take.mp3>` (or `voice_free.py <dir>`) -> `python3 build.py` -> cues from `window.sfx()` -> `python3 mix.py <dir>` -> `node render.mjs <out> <from> <to>`.
