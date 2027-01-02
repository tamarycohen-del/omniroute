# Lonnie Walker — publish log
Status (Dec 20 22:16 Israel): RE-UPLOADED PUBLIC with the IG sound (owner's order): https://youtube.com/shorts/QdEuQh9WCcw — upload response: public / uploaded. First comment NOT posted yet (API quota exceeded); post after 10:00 Israel or the owner posts it.
Status: PUBLISHED on YouTube Dec 19 09:03 UTC (11:03 Israel), PUBLIC: https://youtube.com/shorts/uvUJPs_JSKQ
- Audio = the owner's own IG reel mix (Clancy voice + IG library song), taken from the file he sent (IG download was blocked by 429). The IG file's audio ran 0.43 s late vs the picture; shifted back so the voice matches our original sync (checked by cross-correlation: 0 ms off at 30 s and 50 s). Loudnorm −14 LUFS.
- Watch for a Content ID claim (licensed IG song), like Jaylen.
- First comment posted: "Candle stay lit." 🕯️ Which player's comeback should we tell next?
- Instagram: the OWNER posted it himself (https://www.instagram.com/reel/DhG6tU3o3U7/). Do NOT post to Instagram.
- How the file got to Composio without the public repo: in the workbench, POST {BACKEND_URL}/api/v3/tool_router/internal/presigned_url {"operation":"upload"} → PUT the mp4 from here to the upload_url (r2.cloudflarestorage.com is allowed) → use the returned key as s3key in YOUTUBE_UPLOAD_VIDEO.

## Dec 20 21:45 Israel — scheduled re-upload (voice-only) FAILED
- File reached Composio storage fine, but YouTube refused the upload: 429 "Video Uploads per day" quota exceeded on Composio's shared Google project (not our channel). Nothing was posted. The quota resets at midnight Pacific (10:00 Israel).
- Then the owner asked to upload today with the IG sound: lonnie_yt_igsound.mp4 went up fine → QdEuQh9WCcw (public). The comment and the status check hit the API quota (403).
