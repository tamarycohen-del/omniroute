# Multiverse Hoops — handoff for a new session (READ THIS FIRST, then learning_log.md)

A new session does not remember the old chat. Everything important is here. Last updated Dec 15 2026 (evening, session 2). New-session checklist: EVERYTHING_OWNER_SAID.md chapter 0.
FIRST read `EVERYTHING_OWNER_SAID.md` (everything the owner told me, by topic). Word-for-word: `OWNER_MESSAGES.md`; full chat (his + mine): `CONVERSATION.md`.
Branch: `claude/happy-newton-la11y6` (commit + push there; the stop hook wants a clean git status).
Note: this repo is PUBLIC — this file holds work preferences only, no private details.

## 1. About the owner (how to work with him)
- Speak Hebrew, short and clear. He is male (use masculine Hebrew). He often writes fast from the phone with typos
  and voice-to-text ("אילבן לאבס" = ElevenLabs, "קומפוסיו" = Composio, "קובים" = Kobe) — read the intent.
- He is the creative director: he decides the story angle, the hook, the song and approves scripts. Give him
  2-3 options with the hook line shown, recommend one, then do what he picks. Don't flood him with long explanations.
- He cares a lot about: (1) emotion — "people must FEEL something so they stay"; (2) true facts ("I don't want anything
  wrong here") — research and cite; (3) polish — he notices bad face cuts, heads too big, flat chins, boring animation,
  text in the wrong place. Check frames yourself (contact sheet + face close-ups) BEFORE sending.
- He gives precise wording changes, e.g. "don't write 'it was her retirement savings', write 'she told him… it was her
  retirement savings'". Use his wording exactly.
- He hates being asked for permission all the time (Composio prompts annoyed him a lot). Act without asking on
  routine steps; ask only for: ElevenLabs text approval, spending, public uploads, plot/story decisions.
- He sometimes goes to sleep and wants work to continue alone: skip anything blocked, report in the morning.
- He likes to guess-then-check: once he asked me to GUESS a video's stats before pulling them (fun, keep it).
- He sends reference links (YouTube Shorts, IG reels, a 15-min documentary) to show a story or a layout. Use the story
  and the style, never their audio/footage in our video unless he explicitly asks (and then max 2-3 s).
- He makes the faces himself in the free Gemini app and sends 3-mood sheets (neutral / happy / sad). When a new video
  needs people, give him ONLY the list of names he needs to make (he asked: "names only").
- He uploads to Instagram (and lately YouTube too) himself from the phone and adds the music in the app.
  He then asks for: Instagram caption (title + description in ONE block), YouTube title and description SEPARATELY,
  and a first comment to paste/pin — each in its own copy box.
- Music: he picks trending emotional songs himself (used: "Boys Don't Cry" on Durant, "Impostor Syndrome" on Lin).
  I don't add copyrighted songs. He wanted a faster song "like Boys Don't Cry" for Curry.
  YouTube app may not show a volume slider when adding a song; he found it himself.

## 2. Standing rules
- Publishing time 21:45 Israel. Never upload private to YouTube; public only, only after his explicit OK.
  The old 21:45 auto-publish and morning-autopilot scheduled tasks are DISABLED (autopilot week ended Dec 12).
- YouTube version <= 60 s (a song can't be added after 60 s). Instagram can be longer.
- No gore, no end card, no "what if", not interactive. 7-step structure (hook, promise, cut every ~2 s, proof number,
  twist, short on-screen line, loop/close). Hook = ACTION in our animated style from frame 1.
- On-screen text: Anton + drop shadow. Instagram layout (his reference reel "Everything has a space on screen"):
  keep text out of the bottom description zone and away from the right-side buttons; captions around y 1240 of 1920.
- Don't change an approved face. Face fixes only when he asks, and only that face.
- Money: nothing beyond ElevenLabs. No paid image/video APIs, no Composio Gemini, Higgsfield, Sandcastles, Pozy,
  ScrapeCreators or paid Composio instant tools. No Google Drive. Never ElevenLabs for music ("don't waste my credits").
- HARD RULE: never record ElevenLabs without his approval of the EXACT text. Show the lines + credit estimate first.
  Narrator Clancy (voice FLpz0UhC9a7CIfUSBo6S, eleven_v4, one take per line, ~1 credit per character).
  Free drafts: edge-tts en-US-AndrewMultilingualNeural (retry loop; it drops connections).
- Music must be legally free (CC BY / NCS) if I add it; I refused to alter copyrighted songs to dodge copyright.
- Public repo: no personal photos, no raw third-party clips (keep in scratchpad). Never ask for API keys in chat.

## 3. What works / what failed (numbers in learning_log.md)
- WIN: Durant "The Real MVP" — mom's sacrifice + MVP speech, share line "Send this to the person who sacrificed for you".
  ~120K IG views, 6.1K likes, 410 shares, 373 saves. Hook: "He thanked EVERYONE for 23 minutes… then he looked at one woman"
  (he wanted the mom hidden as a silhouette in the hook to keep the mystery).
- Lin "Linsanity" (Dec 14): best avg watch ever (30.6 s on IG) but small reach so far. Pinned comment:
  "Tag the person who would bet their future on you 👇❤️".
- FAIL: Curry "Too Small" opened with 14 s of real MVP-speech footage -> 170 views, 14 s avg watch. Never open slow.
- Tatum (teacher said NBA dream not realistic) and Jordan did ~2-3K. Story without a family/sacrifice core = small.
- Trend: family / parent / sibling moments keep winning on big channels too (Bronny 4.5M, LaMelo & Lavar 1.4M).
- He only wants to learn from WINNERS (millions of views), not small videos.

## 4. Tools and tricks that work here
- Composio accounts: youtube_hoist-rumble (channel UCZfAUpE88vp9EUA2ESHk0KA), instagram_cathy-sattle (IG user 17841467947584023).
  IG numbers: INSTAGRAM_GET_IG_USER_MEDIA + INSTAGRAM_GET_IG_MEDIA_INSIGHTS (views, reach, likes, comments, saved, shares,
  ig_reels_avg_watch_time) in COMPOSIO_REMOTE_WORKBENCH. YouTube API quota runs out fast — read the public channel page instead.
- Downloads: elevenlabsusercontent.com and YouTube are blocked in the container. In the Composio workbench: requests / yt-dlp,
  then upload_local_file and `curl -L` the backend.composio.dev link here.
- Winners scan: `curl -A "Mozilla/5.0" https://www.youtube.com/@<handle>/shorts` and parse
  `shorts-shelf-item-<id>","accessibilityText":"<title>, N million views`.
- Composio still asks permission: a cloud session reads .claude/settings.json ONLY when it has one repository; ours had two
  (omniroute + ponytail). Fix: start the session with omniroute only, and/or Auto mode in the mode dropdown.
- Instagram reels ALSO download in the workbench: python -m yt_dlp -f "mp4/best" <reel url> (worked Dec 15). So download
  reference links yourself; don't ask the owner to download.
- Scheduled learning sessions (10:17 + 23:17 Israel, trig_01PwCkuqTdAvvV6mG46bbtH1) fire into the ORIGINAL session session_013waGN2ARspf4yShZssZUe5 (owner chose to stay there Dec 15; session 2/3 tasks deleted).
  In a new session they won't arrive unless that task is pointed at the new session.

## 5. Video pipeline (lin-sanity/ is the newest full example)
script_lines.json -> narration (assets/el/) -> whisper_words.py (faster-whisper small.en, initial_prompt with names,
HF_HUB_DISABLE_XET=1, feed numpy PCM) -> merge split words ("game-winner") so the count matches the script ->
voice.py (lines.json, words.json, voice.wav; TAIL env) -> build.py (Tatum rig + LOOKs + shots.js -> lin.html) ->
render.mjs in 6 parallel chunks (wait for build first) -> ffmpeg encode with loudnorm -14 LUFS -> voice-only mp4.
- Faces: prep_faces.py — rembg isnet-general-use, read each sheet's chin line on a grid (beards/goatees must not be cut
  flat; that was the Kobe/Calderon bug), faceW = ear width x 0.85, headK 0.92. Mom figure: mom() in lin-sanity shots.js.
- Big moments need real animation (he said the scoring part must not be "boring and low-effort"): counters that run,
  +2/+3 pops, shake, slow-mo arc, BANG on the exact spoken word (time it with WT(word, line)).
- YouTube <=60 s cut: lin-sanity/short/ (same takes, pauses squeezed, one repeated line dropped).

## 6. Current state (Dec 15 2026, evening)
- Lin done and posted (IG 66.8 s, YT 59.2 s). Kobe + Calderon faces fixed after posting.
- Next video: owner said "I'll come with another idea, wait" — WAIT for his idea. Backup ideas if he returns to them:
  (1) LeBron & mom Gloria (school days missed — sources say 82/83/~100, verify), (2) Westbrook & Khelcey Barrs ("KB3", "Why not?"),
  (3) Ja Morant & dad Tee. Research every fact, script, approval, then faces (names only).
- He re-sent the McKeaveney layout reel (already applied); asked him for the right link.
