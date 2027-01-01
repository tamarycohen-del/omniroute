# Klay Thompson, 941 days (two parts, true story)

Owner chose it Dec 28 2026 ("another video with a promise for the next episode"). Part 1 was recorded in ElevenLabs on Dec 31 2026 at the owner's request (one take, voice Clancy, eleven_v4, 774 credits; the take itself is not in the repo). v3 = the same film with the free Kokoro voice.

## Part 1: "Two minutes"
1. Klay Thompson just tore his knee in the NBA Finals. So why is he walking back out?
2. Game six. If the Warriors lose tonight, it's over.
3. And Kevin Durant is already out. So Klay takes over.
4. Twenty-eight points. And it's only the third quarter.
5. But then he goes up for a dunk... and lands wrong.
6. They help him off the floor. But there's a rule.
7. If he doesn't shoot his free throws, he can't come back in.
8. So he turns around. And the whole arena loses its mind.
9. First one. Good. Second one. Good.
10. Thirty points. The last two, on a torn ACL.
11. But Klay didn't think he was done. He told his coach he just needed two minutes.
12. It took nine hundred and forty-one days.
13. And what he did next might shock you. Part two.

On screen at the end: Send this to a Warriors fan. Caption question: Would you have let him back in?

### Final (Jan 1 2027)
Line 13 recorded at the owner's request (ElevenLabs, Clancy, eleven_v4, 37 credits; "Part two" is cut from the first take). On screen: WHAT DID HE DO NEXT? / PART 2 / SEND THIS TO A WARRIORS FAN. Paid off in part 2 by the dunk (the move that tore his knee). 52.5 s, 1575 frames. Two versions: with Long Road Ahead (credit needed) and without music.

### Shorter cut (Jan 1)
Owner: cut the long moments without content, about 6 s. `trim.py` removes 14 silent pieces, each ending on a shot change (6.1 s): 46.4 s, 1392 frames. The flight of both free throws and the fall stay.
Owner: **no music unless he asks for it, or it is very clear he wants it; when in doubt, ask first.** The final has no music.

### Faces (owner's sheets, Jan 1)
Part 1: Danny Green (`dg_*`, Raptors #14), Jordan Bell (`jb_*`, #2) and Jonas Jerebko (`jj_*`, #21) help him off. Ready for part 2: Jarrett Allen (`ja_*`), Lamar Stevens (`ls_*`).

## Part 2: "Forty seconds" (draft, so the promise is kept)
1. Klay Thompson waited nine hundred and forty-one days to play again. He needed forty seconds.
2. In 2019 he tore his left knee. So he sat out the whole season.
3. He was almost back. But in November 2020, his other leg went. The Achilles.
4. So he started again. From zero. Another year.
5. January ninth, 2022. They finally call his name.
6. And everyone knows what Klay does. He shoots threes.
7. But the first time he scores, it isn't a three.
8. He drives. Straight at the rim. The same place his knee tore.
9. Forty seconds in. Good.
10. But he wasn't done. Later that night, he went up for a dunk. Again.
11. And this time... he landed.
12. Five months later, he was a champion. Again.

## Facts (read through search results)
- June 13 2019, Game 6, Raptors won 114-110 and the series 4-2. Fouled by Danny Green, 2:22 left in the 3rd, torn left ACL. He made both free throws (85-80) and finished with 30.
- About halfway to the locker room he turned around; the arena went wild. The rule: a fouled player who leaves without shooting cannot return (SF Chronicle, The Ringer). Kerr: he asked for a "two-minute rest" (SFGate, SI).
- Durant ruptured his Achilles in Game 5. Warriors were scheduled to wear the dark "The Town" uniform, Raptors red (SportsLogos, a schedule from before the series).
- Return: Jan 9 2022, 941 days, first basket a driving floater about 40 seconds in, later a one-handed dunk, 17 points, 96-82 win over Cleveland (CBS, ABC7, NBA.com). Achilles: November 2020. Title: June 2022.
- Part 2: the first basket came over Jarrett Allen (NBC Bay Area); the dunk at 2:56 left in the first half, with Lamar Stevens and Lauri Markkanen defending (AP caption, Marin IJ).
- To check before part 2 is recorded: whether the floater was his first shot attempt (we only say first time he scores).

## Film
`source_code/film.js` (31 shots cut on the words), `build.py` -> `kl.html` (reuses the rig page of wemby-battleworld), `voice.py` (free voice), `voice_el.py` (puts the ElevenLabs take on the film's phrase times and re-times the captions), `sfx.py` (own effects, no music), `full.sh`.
Heads: the owner's sheets (Klay 5 moods, Curry 3, Kerr 2), cut with `face_finish.py` (colour key on the flat grey, neck cut along the jaw). He is always seen from the front.

ElevenLabs free plan: no commercial licence, and the description needs `Voice: elevenlabs.io`.

## Music (Dec 31 2026, option 1 used in the final)
Legal tracks from `../MUSIC_LIBRARY.md`, credit needed in the caption. Strong part 0-18.28 s, silence from "wrong" until 24.96 s, build-up, hit on the second "Good" (34.24 s):
`music_hit.py <track> <hit s> kl_words.json voice.wav mix.wav out.wav hit=Good.#2-0.06 stop=wrong.#1+0.04 back=So#3-1.3`
1. Long Road Ahead, 33.67 (recommended: almost silent just before the shot). 2. Magistar, 158.59. 3. Movement Proposition, 108.61.
