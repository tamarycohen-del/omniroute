# WE WEAR 8 — contest film (AI-video contest, deadline Jan 15 2027, 23:59 Israel)

Judging: creativity 40%, execution 30%, connection to the theme and to Deni 30%. Views do not count.
Rules that shape the film: 10-60 s, 9:16, at least 1080p; no NBA/team/league or superhero-brand names, logos or looks; plain or Turbo jersey with 8;
no real person except Deni; no line that sounds like a real quote of his; no unlicensed music; made mostly with generative AI and labelled as AI; new, not submitted elsewhere.

## A. "SEVEN STRANGERS" (recommended, the sample in source_code/) ~32 s

The contest's own 8 is drawn broken into 7 pieces that lock together. So: 7 pieces, 7 strangers, and who is the eighth?
The music tells the same story: each stranger plays one note of the scale. Seven notes hang in the air. The kid is the eighth note, and it resolves.

| time | picture | text on screen |
|---|---|---|
| 0.0 | Deni flies up, fingertips almost on the star | HE WAS THIS CLOSE / TO THE STAR |
| 2.3 | close on the chest: the 8 cracks and bursts into 7 pieces | HIS 8 BROKE |
| 4.1 | he falls, 7 pieces rain on the city | SEVEN PIECES FELL / ON THE CITY |
| 6.5 | alone on a street court, no light on the chest | WITHOUT IT / HE COULDN'T FLY |
| 8.7 | one person per second finds a piece, a number counts 1 to 7 | A BAKER · A FISHERMAN · A GRANDMOTHER · A BUS DRIVER · A DRUMMER · A STUDENT · A CRANE WORKER |
| 15.3 | they come to the court, the pieces fly to his chest | SEVEN STRANGERS / BROUGHT IT BACK |
| 17.1 | the pieces shake and will not lock | BUT IT DIDN'T HOLD |
| 18.6 | a kid walks up and pushes them together: the 8 locks | UNTIL A KID / PUSHED IT TOGETHER |
| 21.6 | the windows of the whole city light up as one giant 8, he takes off through it | THE WHOLE CITY / LIT UP |
| 24.2 | he dunks the ball into the star | (none) |
| 26.6 | all of them, seen from behind, an 8 lights on each back | SEVEN STRANGERS / + ONE KID |
| 28.7 | the kid and Deni side by side | THAT MAKES 8 / WE WEAR 8 |

## B. "EIGHT PASSES" ~25 s, one shot with no cuts

HE NEEDS ONE GOOD PASS → a ball flies from hand to hand through the country: a kid on the beach, a baker, a bus window,
a rooftop, a fishing boat, a train, a grandmother → EIGHT PEOPLE TOUCHED THIS BALL → Deni catches it in the air and dunks → HE NEVER JUMPS ALONE.

## C. "THE KID WHO DREW AN 8" ~30 s

EVERYONE LAUGHED AT HIS SHIRT (a white shirt with an 8 drawn in marker) → THE NEXT DAY, ONE FRIEND HAD ONE TOO → a class, a street, a stadium
→ Deni walks out, and his shirt is drawn with a marker as well → HE WEARS IT TOO.

## Faces wanted (the owner makes them in Gemini, attach one of our approved face sheets as the style)

1. Deni:
> Flat cartoon illustration, same drawing style as the attached image. Deni Avdija, basketball player, black headband. Three heads in one row, front view: neutral, big smile, sad. Head and neck only, plain light grey background, very high resolution.

2. The seven strangers and the kid (invented people):
> Flat cartoon illustration, same drawing style as the attached image. Eight invented people, two rows of four, front view, head and neck only: a baker, a fisherman, a grandmother, a bus driver, a drummer, a student, a crane worker, a 7 year old boy. Each one smiling softly. Plain light grey background, space between the heads, very high resolution.

## Files
- `source_code/w8.js` all shots, drawn on the rig of `wemby-battleworld/source_code/bw.html`
- `source_code/render8.mjs` stills and video; `source_code/score8.py` original score and effects, fully synthesised, no samples
- The contest's creator kit (their 8, logo, font) is NOT in the repo; pass it with KIT= and STRIPS= (the 7 outlines of `TURBO-8-strips-white.svg`).

## D. "THIS SHOT IS STUCK" (film 2, direct: makes people vote) 29.4 s, `source_code/stuck.js`, sound `score_stuck.py`, render with FILM=2

Deni's shot hangs one inch above the rim and he cannot finish it. Only votes can. A fan can vote once a day, so the next ball sticks again and the film loops.

| time | text on screen |
|---|---|
| 0.0 | THIS SHOT / IS STUCK |
| 1.9 | ONE INCH / SHORT |
| 3.3 | 23 POINTS A NIGHT · 7 REBOUNDS · 6 ASSISTS (he pushes, it will not move) |
| 6.1 | AND IT / DIDN'T MOVE |
| 7.6 | LAST YEAR / 2.2 MILLION / VOTES → AND HE STILL / DIDN'T START / THE ALL-STAR GAME |
| 10.7 | BECAUSE THIS SHOT / ISN'T HIS → IT'S YOURS (points at the viewer) |
| 13.7 | 1-7: A BAKER / VOTED ... |
| 17.9 | IT NEEDS / ONE MORE |
| 19.4 | NUMBER 8 / IS YOU (a thumb taps VOTE, the ball drops) |
| 23.7 | VOTE DENI / FOR ALL-STAR / EVERY SINGLE DAY / UNTIL JANUARY 19 |
| 27.2 | BECAUSE TOMORROW / IT'S STUCK AGAIN |

Facts (searched Dec 25, 2026; the pages themselves could not be opened here, search excerpts only; check again before submitting):
- 2026-27 averages: 23.3 / 7.4 / 6.3 (RotoWire), 24.0 / 7.2 / 6.2 after 25 games (Hoopsnightly, Dec 19). On screen: 23, 7, 6.
- 2026 fan vote: over 2.2 million votes, seventh (JTA, Feb 1 2026); he was in as a reserve, picked by the coaches (ESPN, Hoops Rumors).
- 2027 voting: Dec 15 to Jan 19, one ballot a day; votes count three times on Dec 25, Dec 29, Jan 5, Jan 12, Jan 18 (NBA.com, Yahoo).

## E. "ONE LINK" (film 3, a story for everybody, narrated) 41.6 s, `source_code/link.js` + `arena3.js` (three.js), render with FILM=3

One link travels from a street poster to the whole world, and he walks out on the All-Star floor.

| time | narration | picture |
|---|---|---|
| 0.1 | One girl in Tokyo... scanned a poster. | neon street, phone scans the QR on the poster |
| 3.3 | She had never met him. But she voted. | ballot: search DENI, pick, submit, vote counted |
| 5.7 | So she sent the link to Paris. | send to a friend |
| 7.3 | Paris put it in a story. Rio tapped it. | Paris chat, then a story; Rio taps it |
| 9.95 | And by morning... it was everywhere. | phones multiply |
| 12.2 | Most of them have never been to his country. | 3D globe, arcs city to city |
| 14.95 | So why him? | dark close-up |
| 16.1 | Because nobody from there had ever been an All-Star. Then... he was. | kid at sunset, then the hero |
| 20.4 | And everybody loves a long shot. | long shot past the moon, swish |
| 22.6 | Last year, he finished seventh. | ranking, seventh |
| 24.5 | This year, the goal... is one. | he climbs to number one (the goal, not a claim) |
| 27.5 | He'll walk out there alone. | 3D arena: tunnel, then the shoe lands |
| 32.1 | But he didn't get there alone. | crane shot around him |
| 38.9 | Your turn. | drone up over the floor, the shot becomes the next poster, a new phone |

Voice: Kokoro-82M, voice af_heart (Apache-2.0), `voice_link.py`. Score and effects: `score_link.py`, fully synthesised, no samples. Land dots: Natural Earth (public domain). three.js: MIT.
The ballot screen is generic on purpose (no league name or logo). The QR holds only the text "WE WEAR 8 - VOTE DENI", not a link.

## F. "2 A.M." (film 4, a true story about him; script waiting for approval)

Test clip (13.2 s): lines 1-3 plus "But nineteen months later... he was an All-Star." Human figure instead of the flat rig, for this film only.

1. At 2 a.m., he woke up to a phone full of messages.
2. His team had traded him in his sleep.
3. Four years. Gone before he opened his eyes.
4. And on draft night, eight teams had already passed on him.
5. But he flew across the world, and started again.
6. And nineteen months later, he was an All-Star. The first his country ever had.
7. But in the fan vote, he finished seventh. So this year, the goal is one.
8. So somebody in Tokyo scans a poster. Somebody in Paris sends the link. Somebody in Rio taps a story.
9. So he can walk onto that floor as number one.
10. One night, a phone took his team away. Tonight, yours can give him the whole world.

Facts: traded June 26, 2024 (US time), asleep at home in Israel, woken around 2 a.m. (accounts differ on who woke him); drafted 9th in 2020; named an All-Star Feb 1, 2026; seventh in the West fan vote. The messages on the phone screen are illustrative. Sources: OregonLive, TalkBasket, Yahoo, SI, JTA, ESPN. Recheck before submitting.

Human figure: `source_code/human/1_prep.py`, `2_head.py`, `3_parts.py` build the body, head and clothes; `man3.js` animates it; `wake.js` is the film. Run with `FILM=4 HUMAN=<folder with human.json, tx_*.png and bvh/>`.
Credits: MakeHuman base mesh (CC0), CMU Graphics Lab motion capture (free to use), Kokoro-82M voice (Apache-2.0), three.js (MIT). All sound is synthesised in `score_wake.py`.

Owner's correction (Dec 25): the human 3D figure was wrong. He wants the channel's own animation, only a little better looking. The test was redrawn on the original rig: `source_code/night.js` (render with FILM=5; same narration and score). Better light, blinking, breathing; natural colours, no purple tint. `man3.js`, `wake.js` and `human/` are not used.

## G. "EIGHT DOORS" (owner: 50-60 s). Replaces the 2 a.m. story, whose story and room he disliked

Look: the channel's own 2D figure with the owner's new faces (`source_code/faces/`, 7 moods). `doors.js` (0-11 s: round hall, nine doors), `doors2.js` (11-59.4 s: the gold door, hands, crowd, arena), FILM=6. Voting, poster, ranking and arena shots are reused from `link.js`. Sound is free: `voice_doors.py` (Kokoro), `score_doors.py` (synth).

Eight doors closed on him in one night. / Eight teams said no. / The ninth said yes. / But four years later, that door closed too. / He was asleep when it happened. He woke up traded. / So he stopped knocking. / Nineteen months later, he was an All-Star. The first his country ever had. / But in the fan vote, he finished seventh. / So this Christmas, there's one door left. Number one. / He pushed. It didn't move. / Because he can't open it. But you can. / A girl in Tokyo scanned a poster. A friend in Paris opened a link. A grandmother in Rio tapped a story. / Every vote is one more hand on the door. / Ten hands. A thousand. The whole world. / Until it opens. / Eight doors closed on him. / You can open this one. Vote Deni.

The door is a picture, not a claim: "number one" is the goal of the vote, not a result. The voters are invented. Facts and sources: section F. The last shot leads back into the first one (loop).

Owner (Dec 25): the 8 on the jersey was too big (now two thirds of the size); Christmas added, because the star on the tree is an All-Star too: garlands, bows, lights, snow, two trees by the gold door, red hats in the crowd, sleigh bells. Voters, trees and hall are drawn by our own code.

Owner (Dec 26): parts are good, but he does not like the opening with the doors. New opening proposed, stills only (`source_code/gift.js`, 0-16.3 s): he is the present nobody picked. "Eight teams picked a present, and left this one. / The ninth took him home. / Four years later, they returned him. / So he opened the box himself." Not approved yet; the narration, sound and last shot still belong to the door opening.

## H. Version 3: "The Present Nobody Picked" (59.4 s, Dec 26)
Built on owner notes: no doors opening; a hanukkiah in the film; a tree with real needles, shadows and matching light.
`FILM=6` + `source_code/gift.js` (0-16.3 s and 54.5-59.4 s; the middle stays), `voice_gift.py`, `score_gift.py`.

> Eight teams picked a present... and left this one. / The ninth took him home. / But four years later... they returned him. / He was asleep when it happened. / So he stopped waiting to be picked... and opened the box himself.
> Nineteen months later, he was an All-Star. The first his country ever had. / But in the fan vote, he finished seventh.
> So this Christmas, there's one more thing to open. Number one. / He pushed. It didn't move. / Because he can't open it. But you can.
> A girl in Tokyo scanned a poster. / A friend in Paris opened a link. / A grandmother in Rio tapped a story. / Every vote is one more hand on the door. / Ten hands. A thousand. The whole world. / Until it opens.
> Eight teams left him under the tree. / You can pick him. Vote Deni.

- Hanukkiah: the shamash burns from frame 0 (as on a real one); each of the eight teams that takes another present lights one candle.
- Trees: about 5,200 painted fir twigs placed one by one (3,000 on each tree in the gold hall).
- Finale: eight hands that took other presents at the start now all reach for him.
- Ending with his brand (owner request): "Eight teams left him under the tree. / So he brought ice cream. Turbo. / You can pick him. Vote Deni." The five official TURBO tubs come unchanged from the contest kit (`KIT=.../05_Products`, not in the repo). `finale.js`, 54.3-59.9 s. No opened lid (packaging may not be altered) and he is never "returned" inside a tub (the brand may not be shown negatively).
- Jersey (owner request): team name ALL STAR over the 8, and the campaign's own All-Star star (PHX 27, `KIT=.../08_AllStar`, unchanged, not in the repo) where the league patch would sit. The real NBA / All-Star Game logo is not used: rule 5.6 forbids it.

## I. Version 4: "He Kept Walking" (51.5 s)
Owner: version 3 was not creative enough; wants Turbo and aura; "start with the draft announcement"; TURBO on his back instead of the name, and at one moment he points at it with both thumbs.
Files: `aura.js` (`AURA=1 FILM=6`), `voice_aura.py`, `score_aura.py`. The announcer is an invented voice and the text is ours: no real draft recording (contest rules: no real footage, no other real people).

> [announcer] With the ninth pick... Deni Avdija! / Ninth. Eight teams had already said no. / He kept walking. / Four years later... they traded him while he slept. / He kept walking. / Nineteen months later... All-Star. The first his country ever had. / He kept walking. / Then came the fan vote. Seventh. / He stopped. / Because the last step isn't his. It's yours. / Tokyo. Paris. Rio. Every vote... one more gear. / [announcer] TURBO! / Sixth. Fourth. Second. First. / Now... walk him in. / [announcer] Number eight! Deni Avdija! / Vote Deni.

One idea: he walks; every "no" makes the ice-blue aura bigger and the eight teams smaller. At seventh he stops and it nearly goes out. The votes turn it orange: he turns round, thumbs at his back, the TURBO logo (official file, unaltered) lights up. The draft announcement comes back in the arena.

## J. Version 5 (proposed Dec 26): "His Choice"
Owner on version 4: walks oddly (fixed: `stride()` in aura.js), does not like the film, wants a story about his choice.
Story: as a boy he had a back injury, stopped playing for about a month, thought about quitting, was talked into going on (Israel Hayom article/21678370; BlazersEdge 102902; Hillel interview). Read as search excerpts only; the pages are blocked here, recheck before submitting. Other people stay unnamed and unseen (contest rule: no other real people). One object: the ball on the floor. First two choices are his, the third is the viewer's.

> This kid just stopped playing basketball. / His back hurts. The older boys are tougher. It's too much. / A month goes by. No ball. / He's thinking about quitting. But someone at home asks him not to. / So he has to choose. / He picks up the ball. / Years later... [announcer] With the ninth pick... Deni Avdija! / But four years in, they traded him while he slept. / The ball is on the floor again. / He picks it up. / Nineteen months later... All-Star. The first his country ever had. / But in the fan vote, he finished seventh. / And this time, the choice isn't his. It's yours. / [announcer] TURBO! / He chose basketball. Now choose him. Vote Deni.


## K. Version 5, "His Choice" (built, 59.9 s)

Films: `source_code/choice.js` (AURA=2), voice `voice_choice.py`, sound `score_choice.py`. One ball on the floor three times: the boy picks it up, the man picks it up, and the third time the world does.

One 8 on our own jersey joins the three places he played: a block 8 cut in three leaning parts, yellow with a blue edge, white with red stripes and three navy stars, red with a black stripe, with a thin gap in the jersey colour between them. Colours only, no team names or logos (rule 5.6). Not cleared with the organisers; ask office@raito.ai if in doubt.

Spoken lines (free Kokoro voices; lines in slashes are phonemes):

- With the ninth pick...
- /dˈɛni ɑvdˈiːjɑ!
- But this almost never happened.
- Years earlier, this kid stopped playing basketball.
- His back hurt. The older boys were tougher. It was too much.
- For about a month... no ball.
- He thought about quitting. But someone at home asked him not to.
- So they brought him ice cream. / He ate it. / TURBO! (owner's words, without "imagine". It did not happen in real life: ask the organisers whether that is fine. The pack is the real chocolate tub drawn in our style; logo, texts and badge come from the kit picture, unchanged. Ask office@raito.ai whether a drawn pack is fine)
- So he had to choose.
- He picked up the ball.
- And the ninth team picked him.
- But four years later... they traded him while he slept.
- So he picked it up again.
- Nineteen months later... All-Star. The first his country ever had.
- But in the fan vote, he finished seventh.
- And this time, the choice isn't his. It's yours.
- Turbo!
- He chose basketball. Now... choose him.
- /nˈʌmbɚ ˈeɪt! dˈɛni ɑvdˈiːjɑ!
- /vˈOt dˈɛni.
- (over the phones, from version 4) Tokyo. Paris. Rio. Every vote, one more gear.

## L. Version 6: real places
Same story, words and timing as section K. New pictures: the draft hall (his face from frame 0, picks 1 to 9 on the screen), a neighbourhood court in Israel for all three "ball on the floor" moments, his bed for the trade, a rainy city / gym / full arena for "nineteen months later", people voting in the street for "seventh". Heads from behind and the boy's face are the owner's drawings (faces/hb_*.png). The boy eats the ice cream on camera. "Avdija" is now one word in the narration. Code: places.js + choice.js.

## M. Ice cream line (owner's wording)
"He ate it. And it turned into a turbo." The announcer no longer shouts "Turbo!" there; the logo lands on the word "turbo" of the sentence. The beat is 3.9 s; one second of silence was cut elsewhere, so the film stays 59.9 s.

## N. The code in the Tokyo shot is real
It opens the official ballot, https://vote.nba.com (voting closes Jan 19, 2027). The phone zooms in on it so a viewer can pause and scan. Check by decoding frames of the finished video. Open point for the organiser: does a code that leads to the league's site fit rule 5.6 (no league names or logos)? No league name or logo is on screen.

## O. His season (owner's request) and the new faces
- After "seventh": "So he took his team to the playoffs. Twenty-three points, seven rebounds, six assists... a night." On screen: 41 POINTS IN ONE GAME (play-in win over Phoenix, April 14, 2026, which clinched the No. 7 seed), then 23 / 7 / 6.
- Averages on Dec 26, 2026: 23.4 / 7.5 / 6.4 over 28 games, rounded down. RECHECK on the day it is submitted.
- Cut to keep 59.9 s: "It was too much", the calendar month, the silent 6-4-2-1 montage.
- The boy's four eating faces are the owner's drawings (faces/hb_open, chew, choc, det). In the last shot he holds one drawn tub; no product photos.
Sources: nba.com/news/trail-blazers-suns-play-in, portlandtribune.com (Apr 15, 2026), hoopsnightly.com and deniavdija.com (averages; read as search excerpts only).

## P. The onions joke and the tub's size (owner's requests)
- Right before the end: "He chose basketball. He even chose onions on pizza. Now... choose him." It is true and a known meme: in his team's "Would You Rather" topping video (March 2025) he picks onions over every other topping (ESPN's TikTok clip, nba.com/blazers video page; search excerpts only).
- Room came from short silences, so the film stays 59.9 s.
- The tub is now a real 250 ml size next to a hand and a head, in all three shots.

## Q. "So he woke up." (owner asked for something other than picking the ball up again)
- "They traded him while he slept. So he woke up." On screen: his face in bed, the eyes open, then he stands in blue fire and the TRADED stamp breaks in two.
- The ball is now picked up once by the boy, and at the end it rolls to the viewer.

## R. v15: fixes after the 1-10 rating (everything but the music)
- Voice: new expressive narrator (Chatterbox, MIT, local, free). Pitch movement 4.4 vs 3.3 semitones for the old voice. Lines are cut at their pauses so each phrase lands on its caption. Announcer unchanged.
- Movement: a real jump shot, rebound and pass on 23 / 7 / 6; the walk has more weight; standing poses breathe.
- Pace: 0.4 s moved from the All-Star TV shot to the averages. Length still 59.9 s.
- Second version: the same story as anime clips (Agnes, free, up to 12 s each). First test = the first 12 s of the film. One clip, then the owner decides.

## S. v16: another kid (owner: "bring everything but the faces to 10, do idea 2, then the music")
- **New ending.** After the onions: "Tonight, another kid wanted to quit. Then he saw Deni. So he kept playing." (v17, owner: a boy, and the line must say Deni is why he went on.) A boy, seen only from behind, walks away from the ball in the same framing as his childhood gym. A screen lights up with Deni in the arena, his fists go up, his hands take the ball. Then he and Deni walk into the light together: "Now... choose him." It replaces the wide arena shot.
- **Opening.** A ribbon under the name, "THE KID WHO ALMOST QUIT", tells people who don't know him what the film is about.
- **Design.** Richer gym (panels, wall bars, pennants, light shafts, floor lines) and bedroom (shelf with cups, string lights, rug, moonlight). Cut flashes are capped so frames no longer wash out white. Every frame gets a soft bloom and a little contrast.
- **Movement.** He throws his arms open when he wakes up and drops his head at the seventh place.
- **Pace.** About 4.5 s of slack was cut to make room; still 59.9 s.
- **Music.** Same score and sync points, now played by sampled instruments (`orchestra.py`: FluidR3 GM soundfont by Frank Wen, MIT licence, through fluidsynth): strings, basses, brass, choir, piano, taiko, cymbals. One theme, A-D-E-F#, returns each time somebody chooses the ball.
- Faces untouched.

## T. v18: movement pass (video-director fix cards; nothing else changes)
One action with a meaning for each near-static shot. Same story, voice, music, faces and length.
- Old gym: his head sinks and the ball rolls after him. The second boy's ball does the same (rhyme).
- Back pain: he flinches on each hit and puts a hand on his back.
- Older boys: they shove him from side to side, three times.
- Bedroom: he sighs, looks up at the light, reaches for the ball as it rolls to him.
- Two ways out: he looks at the exit, then at the ball, then reaches for it.
- He picks up the ball, tosses it and catches it.
- Traded: he turns over in his sleep.
- Into the light: Deni and the boy look at each other; the boy dribbles.
Rig: `window.BP` (aura.js) lets a figure seen from behind lean, sink its shoulders, turn its head and use an arm.

## U. v19: Tel Aviv instead of Rio (owner)
Voice, caption and picture: the Tel Aviv beach front (towers, white blocks, palms, umbrellas) behind the phone. `window.CITY3` in choice.js; the older films keep Rio.
"He finished **only** seventh." (owner), voice and caption.

## V. v20: the onions move (owner approved)
The joke now follows his averages: "...a night. He even chose onions on pizza. But this time, the choice isn't his. It's yours." The ending goes straight from "He chose basketball" to the kid who wanted to quit.

## W. v21: new faces (owner sheet, Dec 26)
prd = "A night"; win = the All-Star TV and the kid's TV; wor = the seventh place. The fourth (wet eyes) was tried on the end card and looked sad next to the product, so the end keeps the smile.

## X. v22: new faces for everyone (owner's nine sheets, Dec 27)
Curly hair for Deni and for the boy, front and back. All sheets share one framing, so `face_cut_1024.py` cuts them by fixed coordinates and the moods line up. neu, det, hap, joy, shut and the four boy faces are the owner's; "surprised" and "worried" are small warps of neu; win = joy, prd = hap. The backs of the heads are ours: his curls over the old back.
`rig.html` is a fixed copy of the figure page (the shared one changed for the Wemby films and broke this film). Story, voice, music and timing did not change.

v23: the backs of the two heads are now the owner's own sheets (Deni and the boy).

## Y. Cinematic light (from the owner's three.js brief, drawn in 2D: `fx.js`)
Story, faces, timing, camera and sound did not change. Switches: `LOOK=beams,shadow,refl,fog,dust,grain,rim` (default all), `LOOK=0` = the film without it.
Taken: light beams that the actor cuts, real shadows on the floor, polished floors that reflect, low haze, floating dust with depth inside the beams, wood fibres, edge light in the colour of the place.
Left out because the film has no such thing or it would hurt: terrain, trees, snow, 3D materials, collapse, 16:9 / 24 fps. Nothing is drawn over the Turbo tub shots.

## Z. v25: we see his face (owner: "too many shots look at him from behind, people want to see Deni"; he did not like the body from behind)
Same story, voice, music, captions, light and length. About 19 seconds that showed Deni or the boy from behind are now from the front.
- `front.js`: a real front body for the boy (two-bone arms and legs, weight from leg to leg, hands with fingers), standing, walking and sitting. The old body was the back view with a face on it.
- `kid_moods.py`: sad and "ouch", small warps of the owner's own drawings of the boy.
- The boy lets the ball go and walks to us; flinches and holds his back; is pushed around; sits with his chin in his hands; turns to the open door and puts a hand on the ball; looks at the exit, then at the ball; dribbles to us.
- Deni jumps with joy at the ninth pick, dribbles hand to hand in the arena, loads up and bursts into TURBO, and at the end hands the ball to the next boy ("Now... choose him").
- `dribble_sfx.py`: soft bounces for the new dribbles on top of the finished mix.
Still from behind on purpose: the children in front of the TV and the next boy (he has no face drawing).

## Final: ElevenLabs narration (owner approved, Dec 30)
Clancy (FLpz0UhC9a7CIfUSBo6S), eleven_v4, one take, 994 credits. The picture is v25, untouched: `voice_el.py` cuts the take into 41 phrases and puts each on its caption (largest speed-up 7%); `EL=<dir> score_choice.py` mixes them with our score, then `dribble_sfx.py`. 59.9 s, 1080x1920, -14.1 LUFS, peak -1.9 dBFS. The code in the Tokyo shot was decoded in 32 frames in a row.
Averages rechecked Dec 30: 22.6 / 7.5 / 6.3 before the 34-point game of Dec 29, so 23 / 7 / 6 holds. The organisers had not answered the open questions (drawn tub, the code's address, the 8's colours) when it was posted.

## v26 (owner, Dec 30): the boy's neck, and things that are really Deni's
- **Neck.** The drawing of the head is cut on its own jaw line (`JAW` in front.js) and the neck is one soft shape from jaw to shoulders: it bends with the head, the jaw's shadow slides on it, two tendons stretch. Faces untouched. The old neck was a slab stuck to the head.
- **The throttle.** On "Turbo!" he does his real celebration, twisting a motorbike throttle; the needle of a rev counter jumps to a red 8 on each twist. `rev_sfx.py` adds two short synthesised revs to the finished mix.
- **The boy's room.** A small TV with a pixel basketball game and a controller: he learned English from video games and cartoons, and the nickname comes from the turbo button of a basketball game (teammates' accounts differ on who said it first). No brand is shown.
- Two finished files, same picture: ElevenLabs voice, and the free voice (allowed for commercial use, as rules 5.6 and 10.1 ask).
Sources (search excerpts): oregonlive.com Dec 2025, basketballnetwork.net, blazersedge.com Sep 2024.

**v27 (owner):** a longer breath before "So they brought him ice cream" (about 0.4 s instead of almost none), so the line starts on the picture of the tub. Length unchanged, 59.9 s.

## Licensed music options (Dec 30, owner to choose)
`MUS=<cut.wav> score_choice.py ...` silences every note and beat of our own score, keeps the effects and lays a licensed track under the voice. `music_cut.py` picks the start so that the track's accents fall on the film's big moments, and stops it for the onions.
All by Kevin MacLeod (incompetech.com), Creative Commons By Attribution 4.0, commercial use allowed, **credit required in the caption**: "Heroic Age" (recommended), "Rynos Theme", "Long Road Ahead". The tracks themselves are not in the repo.
Risk: rule 10 lets the brand reuse the film on TV and in shops, where a credit is hard to show. Our own score needs no licence.

**Chosen by the owner: "Heroic Age"**, from 27.86 s of the track. Final files: v4, both voices, picture identical to v3. The credit line goes in the caption.

## Contest cover
`node render8.mjs <dir> t -1` draws it: the kid and the man, both in the 8, "HE ALMOST QUIT" / "WE WEAR 8". All text sits inside the 3:4 crop of the profile grid.

## 4K
`RES=2160 OUTW=2160 CRF=20 node render8.mjs ...` draws the same film at 2160 x 3840: the figure canvas is twice as fine, glows, blurs and haze scale with the picture. Without RES the old 1440 canvas is used.
