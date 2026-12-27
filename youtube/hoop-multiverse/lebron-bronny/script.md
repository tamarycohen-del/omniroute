# LeBron vs Bronny (Christmas Day 2026)

Owner chose it Dec 27. True story, no superheroes. Text approved and recorded Dec 27.

## Narration
1. LeBron was up twenty-three points. So why did he walk back in?
2. It was Christmas. His Sixers were destroying the Lakers.
3. But then a Lakers guard came off the bench. Bronny. His son.
4. For two years, they wore the same jersey. But in the entire history of the NBA, no father had ever played against his son.
5. So his coach yelled, "You need to go guard that guy out there."
6. LeBron checked back in. And he got the ball.
7. But Bronny was standing in front of him.
8. Over forty thousand career points... against his own kid.
9. He turned. He faded away.
10. And he missed.
11. The Sixers won by twenty-two. But after the game, LeBron gave a different score.
12. "One-zero... Bronny."

On screen over the last line: Send this to your dad. Debate question (caption): Did LeBron miss on purpose?

## Facts (read through search results; the sites are blocked here)
- 76ers 126, Lakers 104, Dec 25 2026, Los Angeles. First father and son to play against each other in the NBA (ESPN, ABC, Sky Sports).
- Bronny in with 5:48 left in the 4th; LeBron back in at 4:28 to 4:30 with Philadelphia up 114-91; 1:12 against each other; LeBron took the only shot, a turnaround fadeaway, and missed.
- Nick Nurse: "You need to go guard that guy out there." LeBron: "He got the stop", "1-0, Bronny."
- LeBron 24 points, 12 rebounds, 6 assists, number 23; Bronny number 9, 7 points. Bronny did not speak to reporters.
- Not known, so never claimed: that he missed on purpose.

## Film (v1, Dec 27)
- `source_code/film.js` (28 shots cut on the words), `build.py` -> `lb.html` (reuses the rig page of wemby-battleworld), `voice.py` (free temporary voice, Kokoro), `sfx.py` (own effects, no music), `full.sh` (render). 46.6 s.
- Faces: owner's sheets, cut with `tools/face_cut.py`, then `face_finish.py` (white headband put back, narrow soft neck, no red skin).
- The coach is only a shape, the dad and the boy at sunset are an illustration, not a real event.

## Animation pass (v3): Christmas set pieces, same story, words and faces
Bulb sign "UP 23" behind him; the game inside a snow globe; Bronny as a present; jerseys on the garland; 40,000 points fall as basketball ornaments; dad and boy become the players' shadows; fadeaway under a star; ball camera, the miss flies into the lens; flip board 1-0; ending pulls out of the same globe.

## Light pass (trial, off by default)
`QS='?fx=1' bash full.sh ...` adds light beams the players cut, a warm edge light on them, and snow with depth. Without it the film is the same as v3. The owner decides if we keep it.

## People (v5)
Nick Nurse (coach) replaces the black shape and says his own quote; Austin Reaves #15 replaces the generic Laker (Doncic did not play that night). Faces: owner's sheets.

## Recording and final (Dec 27)
Clancy (FLpz0UhC9a7CIfUSBo6S), eleven_v4, one take, 717 credits, 43.7 s film. `voice_el.py` keeps the take whole (three longer silences) and writes `lb_warp.json`; `render.mjs` and `sfx.py` use it, so shots and effects follow the new voice. Final render: `QS='?fx=1'`, frames 0-1311. No music (the owner adds it). Free ElevenLabs plan: needs attribution.
Caption question: Did LeBron miss on purpose?
