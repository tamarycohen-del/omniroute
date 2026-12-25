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
