# "About us" video (owner, Dec 16): extra post, follow + share + a goal
Status: DRAFT, waiting for owner approval. Nothing recorded.
Page now: IG multivers_hoops 125 followers / 38 posts; YouTube 198 subs / 41 videos / 75,923 views.
Note: IG bio and YouTube description still say "NBA what-ifs". The videos are now doubt-and-comeback stories, so update them before this post goes up.

## Draft script (~25 s, about 420 characters, so about 420 ElevenLabs credits with Clancy)
| # | Narration | On screen |
|---|---|---|
| 1 | Jaylen got booed. Lin got cut. Rose got hurt. | Fast cuts from our own videos: the boos, Lin cut, Rose's knee (no gore). Each name slams in. |
| 2 | Every story on this page is about a player nobody believed in. | Grid of our characters, one by one. |
| 3 | And honestly? This page is the same. | Hard cut to black, small phone with our profile. |
| 4 | Our videos get over a hundred thousand views… but almost nobody follows us. | Durant reel with a views counter running to 125,383, then hard cut to the profile: 125 followers in red. |
| 5 | But every night, we post a new story about someone who proved them wrong. | Clock 21:45 + quick montage of finished videos. |
| 6 | Our goal: one thousand followers. | Progress bar 125 → 1,000 fills toward the goal. |
| 7 | If you've ever been doubted… follow, and send this to a friend. | Follow button pressed, paper plane (share) flies out. No end card. |

## Edit v2 (Dec 17, "make it look really professional")
- Zoom-blur transition on every new line (snap from 112% + slide + short flash), slow camera push-in on every shot, push-in inside each clip card, light film grain.
- Rose clip cropped so the old "WHAT IF" title never shows. No white flash on frame 1; the hook text is up from frame 1.
- "Honestly?" no longer sits on a black empty screen; the views counter moved out of the IG bottom zone.
- Ending: confetti on FOLLOW, 125 → 126 followers, then the paper plane flies to a friend, "SENT ✓".
- Free SFX synthesized in code (`sfx_mix.py`, cues from `window.sfx()` in au.html), at about half the voice level. No music (owner adds it).

## v3 (Dec 17): script audited with the content-principles skill, then a director review
| # | v2 | v3 (why) |
|---|---|---|
| 2 | Every story on this page is about a player nobody believed in. | Every story here? Nobody believed in them. (12 → 7 words; ends on a question) |
| 4 | Our videos get over a hundred thousand views… but almost nobody follows us. | One of our videos got 125,000 views. (owner Dec 17: say the round number; the screen counts to 125,383) |
| 4b | (same line) | But only 125 people follow us. (specific; its own beat, hard cut) |
| 5 | But every night, we post a new story about someone who proved them wrong. | Every night, we post a new comeback story. (14 → 8 words) |
Lines 1, 3, 6 and 7 are unchanged; 7 keeps the owner's exact CTA.

Director review (scores before → after):
- frame-0 4→5
- specificity 3→5
- hierarchy 3→4 (the big number was shown twice; now it is shown once)
- craft 3→4 (the phone zoom cropped the name)
- rhythm 4 (the Durant clip froze; it is now slowed so it plays the whole line)
- motion 4
- sound 4
- tells 5

The free voice is 29.1 s. Output: about_us_v3_principles.mp4. v2 is still about_us_free_voice.mp4.

## Voice (Dec 17): ElevenLabs Drew (q0IMILNRPxOgtBTS4taI), eleven_v4, 1 take, 334 credits
- Owner picked #46 from the free 52-voice preview reel. The text is exactly the 8 v3 lines.
- `assets/el/drew_v1.mp3` (26.9 s) + `drew_v1_words.json`. `source_code/drew_timing.py` times the video to the take's own pauses.
- Output: `about_us_drew.mp4` (28.4 s) uses the current v3 edit. The owner's plan for Dec 18 is to redo the editing and animation together, properly.

## v7 (Dec 21): new numbers + Kobe / KD / Duncan
IG on Dec 20: 184 followers, 43 posts, 390,322 total views (top: KD 142,288).
New Drew take (eleven_v4, 1 take, 203 credits) for lines 1-3; lines 4-6 reuse drew_v1 (17.55 s on), placed 0.95 s later.
1. 390,000 views. Less than 200 followers. Something's wrong here.
2. Kobe was down 18. KD's mom went to bed hungry. Tim Duncan said no to the NBA… twice.
3. Every story here? They didn't quit. And neither do we.
4. Every night, we post a new comeback story.
5. Our goal: one thousand followers.
6. If you've ever been doubted… follow, and send this to a friend.
On screen: 390,322 VIEWS / ONLY 184 FOLLOWERS (glowing from frame 0), header 43 posts / 184 → 185. Source: source_code/au_ig7.src.js. 29.2 s.

## v8 (Dec 21): the first About Us (v6) again, only new numbers
Owner: v7 (Kobe/KD/Duncan) got more views but 0 follows vs 22 for v6, deleted. Back to v6, same words, same edit.
New Drew take (eleven_v4, 1 take, 72 credits) replaces lines 4-5: "One of our videos got 142,000 views. But less than 200 people follow us."
On screen: 142,288 views (KD reel), 184 followers → 185, 43 posts, goal bar from 184. Black IG dark mode, no tint/grain, 4K. Source: source_code/au_ig8.src.js.

## v9 (Dec 21): v8 + new numbers, 3 caption-colour versions for Trial Reels
Followers passed 200 (204 at 12:21), so "less than 200" was no longer true. Owner approved the exact lines, new Drew take (eleven_v4, 1 take, 69 credits):
"One of our videos got 145,000 views. But barely 200 people follow us." (replaces lines 4-5; the rest reuses the drew_v1 take, placed 0.45 s later as in v8).
On screen: 145,000 views, 204 followers → 205 after the tap, 43 posts, goal bar from 204, caption "BUT BARELY 200 PEOPLE".
Three versions from one source (source_code/au_ig9.src.js): original colours (white/gold), ?cap=red, ?cap=yellow. Only the caption colour differs. Black IG dark mode, 4K, 28.83 s.

## v10 (Dec 21): v9 with the Wemby/Victor reel and the new numbers (owner: "exactly the same as the one we uploaded, new numbers, the other video")
Same edit as v6/v8/v9; only: the Durant tiles are the Wemby reel ("4 FINALS", frames in the scratchpad, never committed), 275,000 views, 249 followers (250 after the tap), goal bar from 249, caption "BUT BARELY 250 PEOPLE", 43 posts.
New Drew line (needs the owner's go on the exact text, ~70 credits): "One of our videos got 275,000 views. But barely 250 people follow us." Source: source_code/au_ig10.src.js (?cap=red|yellow as in v9). Test frames checked; no voice yet, so no render.
Recorded (owner pre-approved recordings, Dec 21): Drew, eleven_v4, one take, 83 credits, 8.05 s. Voice = drew_v1 up to 10.45 s + the new take + drew_v1 from "Every night" placed 1.26 s later (O = 1.26, DUR 29.66). Cues: views 12.45, but 15.41, 250 at 16.29, follow us 17.57. Wemby tile frames: 4.8 s of the Wemby reel (ABSOLUTELY to 4 FINALS), scratchpad only. Output: 3 videos 2160x3840, 29.67 s (orig / red / yellow caption colours).
