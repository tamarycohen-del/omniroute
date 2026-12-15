# Deni Avdija — "Nothing special" (draft v2, waiting for owner approval of exact text)

Reference (owner, Dec 15): TikTok @sunslegacy "does Deni Avdija deserve to be an all star" — 282.6K views, 31.3K likes, 1.5K reposts.
Its story: role player → slipped from 4th to 9th → "pretty good, nothing special" in DC → trade to Portland → huge numbers
→ "the entire NBA was wrong" → best player on a playoff-push team. 33 s narration + 27 s highlight montage.
Owner: "almost copy it" (content), opening = "from being a role player to being called the Jewish LeBron". Our animated style, our narrator.

## Lines (~48–52 s)
1. From a role player… to LeBron James calling him an All-Star.   [hook — owner let me pick; true version of 'Jewish LeBron']
2. Deni Avdija was supposed to go top five in the 2020 draft.
3. He slipped all the way to number nine.
4. In Washington, they said the same thing every year: pretty good… nothing special.
5. His rookie season? It ended in a wheelchair, with a broken ankle.
6. And in 2024, Washington traded him away… to Portland.
7. And then… it happened.
8. Twenty-four points. Seven rebounds. Seven assists. Every night.
9. Portland fans started chanting… M-V-P.
10. In 2026, Deni became the first Israeli ever to play in an NBA All-Star Game.
11. And LeBron James? He said: "He's an All-Star."
12. He said Washington must be kicking themselves.
13. The whole NBA was wrong about Deni Avdija.
14. Pretty good… nothing special. Right?   [loop back to line 4]

On screen: "ROLE PLAYER → ?" · "#4 → #9" · "NOTHING SPECIAL" · "24 · 7 · 7" · "M-V-P!" · "1ST ISRAELI ALL-STAR" · "THEY WERE WRONG".
Pinned comment idea: "Tag someone everyone said was 'nothing special' 👇🔥"

## Fact check
- No. 9 pick 2020, highest-drafted Israeli; many mocks had him top-5 — nba.com/wizards, JTA, CBS.
- Hairline fracture right ankle, Apr 21 2021 vs Warriors, left in a wheelchair, season over — ESPN, SI.
- 2024: Wizards → Trail Blazers (Wikipedia infobox; trade June 2024).
- 2025-26: 24.2 pts, 6.9 reb, 6.7 ast (RealGM) → "24 / 7 / 7" is rounded; alt wording "almost seven assists".
- MVP chants vs Rockets — SI (Blazers On SI).
- 2026 All-Star, first Israeli to play in the All-Star Game — Wikipedia, i24, JewishBoston.
- LeBron: "I believe he's an All-Star… exceptional basketball"; on Mind the Game podcast: Wizards "kicking themselves" — ynet, SI.
- ⚠️ "Jewish LeBron": NOT found as a documented nickname (only fans comparing his build to LeBron). Options:
  (a) keep "to being called the Jewish LeBron" (social-media talk, unverified);
  (b) "to being compared to LeBron";
  (c) "to LeBron James calling him an All-Star" (fully true).

## Faces needed (owner makes in Gemini, 3 moods): Deni Avdija (Wizards + Blazers), LeBron James (we only have old-style LeBron faces).

## v1 video (Dec 15): deni_draft_free_voice.mp4 — 52.97 s, 1440x2560 HD
- Owner: "make the video without the sound yet, just do it well" + Lin looked low-res -> HD pipeline:
  faces upscaled x4 with EDSR super-resolution before cutting (prep_faces.py), canvas 1440x2560 (same 1080x1920 design coords),
  no film grain (it turned to blocks after IG/YT compression), JPEG 0.97 frames, x264 crf 15 -tune animation.
- Narration in this file is a FREE Edge TTS draft (timing only). Clancy takes go to assets/el/d0..d13.mp3, then voice.py + render.
