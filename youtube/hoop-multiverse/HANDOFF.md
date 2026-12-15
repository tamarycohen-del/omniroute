# Multiverse Hoops — handoff for a new session (read this first)

Owner speaks Hebrew (reply in Hebrew; he is male). Branch: `claude/happy-newton-la11y6`.
This file replaces the old "what if / who's next" concept in README.md: the channel now makes EMOTIONAL NBA STORY shorts.

## Standing rules (owner)
- Publishing: vertical shorts at 21:45 Israel. YouTube channel UCZfAUpE88vp9EUA2ESHk0KA, Instagram user 17841467947584023 (Composio accounts: youtube + instagram).
  Never upload private to YouTube. Upload PUBLIC and only after the owner's explicit OK. Lately the owner uploads to both apps himself:
  give him a voice-only mp4 (he adds the music) + title, description and a first comment to paste.
- YouTube version must be <= 60 s (music can't be added after 60 s). Instagram can be longer.
- Content: no gore, no end card, no "what if", not interactive. 7-step story structure. The hook starts with ACTION in our animated style
  (a slow real clip as the opening killed the Curry reel). Facts must be researched with sources; fix mistakes even if late.
- On-screen text: Anton with a drop shadow (style-1). Keep text out of the IG bottom description zone and the right-side buttons.
- Faces: the owner makes them himself in free Gemini (sheets in each video's assets/ref/). Never change an approved face.
- Money: nothing costs money beyond ElevenLabs. No paid image/video APIs, no paid Composio instant tools (incl. ScrapeCreators),
  no Higgsfield/Sandcastles/Pozy etc. No Google Drive. Don't use ElevenLabs for music.
- HARD RULE: never record ElevenLabs narration without the owner's approval of the EXACT text. Narrator: Clancy
  (voice FLpz0UhC9a7CIfUSBo6S, model eleven_v4, one take per line). Free drafts: edge-tts en-US-AndrewMultilingualNeural.
- Music: only legally free music with credit (CC BY / NCS). Never alter copyrighted songs to dodge copyright.
- Repo is public: no personal photos, no raw third-party clips (NBA footage, reference reels) — scratchpad only. Never put API keys in chat.
- Overnight: work without approvals, skip blocked things, report in the morning.
- Scheduled learning sessions run at 10:17 and 23:17 Israel (owner asked; see learning_log.md for the method and all past lessons).

## What works (from learning_log.md)
- Family / parent sacrifice stories + a share line naming a person ("Send this to the person who sacrificed for you") — Durant: 119K IG views, 410 shares.
- Pinned first comment that asks to tag a person ("Tag the person who would bet their future on you 👇❤️").
- Lin (66.8 s) has our best IG avg watch (30.6 s) — long emotional stories hold; reach is the problem, so make the first 2 s louder.

## Pipeline (see lin-sanity/ as the latest full example)
script_lines.json -> narration (assets/el/) -> whisper_words.py (faster-whisper small.en + name prompt) -> voice.py (lines.json, words.json, voice.wav)
-> build.py (rig from tatum-teacher + shots.js) -> render.mjs in 6 parallel chunks -> ffmpeg encode with loudnorm -14 LUFS.
Faces: prep_faces.py (rembg isnet-general-use; set each sheet's chin line by eye on a grid so beards are not cut).
YouTube <=60 s cut: lin-sanity/short/ (same takes, squeezed pauses, one repeated line dropped).

## Current state (Dec 15 2026)
- Lin "Linsanity": done and posted (IG 66.8 s, YT 59.2 s cut). Kobe/Calderon faces fixed.
- Next video: owner is choosing between (1) LeBron & his mom Gloria, (2) Westbrook & best friend Khelcey Barrs, (3) Ja Morant & his dad Tee.
  Research every fact before writing the script; the owner approves the script, then sends faces.
