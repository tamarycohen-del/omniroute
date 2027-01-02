"""Download a public reel / short from a link. Run INSIDE the Composio remote workbench
(instagram.com and googlevideo.com are blocked in the Claude container), then pull the file back
with: curl -sL -o <out>.mp4 <s3_url printed below>.

Tested Dec 17 2026:
  Instagram  -> kkinstagram.com redirect (Telegram UA) gives the direct cdninstagram mp4. Backup:
                uuinstagram.com/videos/<code>/1. yt-dlp / GraphQL / embed need login there.
  YouTube    -> pip yt-dlp[default] + --js-runtimes node (node is preinstalled in the workbench).
  TikTok / X -> yt-dlp (same command).
Reference clips are for studying the edit only: keep them in the scratchpad, never commit them.
"""
import os, re, subprocess, sys
import requests

URL = "PASTE_LINK_HERE"
OUT = "/home/user/dl"; os.makedirs(OUT, exist_ok=True)
TG = {"User-Agent": "TelegramBot (like TwitterBot)"}
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

def instagram(url):
    code = re.search(r"instagram\.com/(?:[^/]+/)?(?:reel|reels|p|tv)/([A-Za-z0-9_-]+)", url).group(1)
    for mirror in (f"https://www.kkinstagram.com/reel/{code}/", f"https://www.uuinstagram.com/videos/{code}/1"):
        loc = requests.get(mirror, headers=TG, timeout=25, allow_redirects=False).headers.get("location", "")
        if "cdninstagram" in loc or "fbcdn" in loc:
            v = requests.get(loc, headers=UA, timeout=180)
            if v.ok and v.headers.get("content-type", "").startswith("video"):
                p = f"{OUT}/{code}.mp4"; open(p, "wb").write(v.content); return p
    raise RuntimeError("no mirror returned a video")

def ytdlp(url):
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "-U", "yt-dlp[default]"], capture_output=True, timeout=200)
    o = subprocess.run([sys.executable, "-m", "yt_dlp", "-f", "b[height<=1080]/b", "--js-runtimes", "node",
                        "-o", f"{OUT}/%(id)s.%(ext)s", "--print", "after_move:filepath", url], capture_output=True, text=True, timeout=300)
    if o.returncode: raise RuntimeError(o.stderr[-500:])
    return o.stdout.strip().splitlines()[-1]

path = instagram(URL) if "instagram.com" in URL else ytdlp(URL)
res, err = upload_local_file(path)  # workbench helper
print(path, os.path.getsize(path), err or res["s3_url"])
