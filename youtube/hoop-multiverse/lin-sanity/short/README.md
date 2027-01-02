YouTube cut (59.2 s, under the 60 s music limit): lin_youtube_60.mp4.
Same approved Clancy takes, no new recording. make_short_audio.py squeezes pauses (<=0.24 s, 0.18 s between lines)
and drops "He slept on his brother's couch." (the hook already says it). Re-time: whisper_words.py + game-winner merge,
then `TAIL=2.0 python3 voice.py` with script_lines_short.json. Files here are the short versions; the main folder keeps the IG (66.8 s) version.
