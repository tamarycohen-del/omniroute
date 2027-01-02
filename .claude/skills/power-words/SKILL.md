---
name: power-words
description: Power Word Hunter for Multiverse Hoops (free version of the Kallaway/Sandcastles workflow). Builds or refreshes the power word bank from the top NBA story shorts, and suggests power words (with 5-10 variations each) for any topic, hook, title or script. Use when asked for power words, a stronger hook/title, or to refresh the bank.
---

# Power Word Hunter (free)

Bank: `youtube/hoop-multiverse/power_words.md`. Nothing here may cost money (owner's rule): no Sandcastles, no ScrapeCreators, no paid Composio tools.

## Mode A: suggest (default)
Input: a topic, hook, title or full script.
1. Read the bank.
2. For each part (hook 0-3 s, promise 3-5 s, re-hook 25-30 s, ending, on-screen question, title) suggest the best-fitting power word or phrase, plus 5-10 variations each, written for THIS story.
3. Mark the 1 you recommend per part and why (which source video / which of our results it comes from).
4. Facts must stay true: a power word never changes a fact. No gore.
5. Never record narration from suggestions: the owner approves the exact text first.

## Mode B: refresh the bank (every ~2 weeks, or when asked)
1. Composio `YOUTUBE_SEARCH_YOU_TUBE` with account `youtube_toona-citric` (free API quota; keep the `youtube_hoist-rumble` quota for publishing), `order: viewCount`, `videoDuration: short`, `maxResults: 50`, recent `publishedAfter`. Queries: "nba story #shorts", "nba player sad true story shorts", "nba untold story shorts", plus the current topic. Each search = 100 quota units; max 4 per day.
2. `YOUTUBE_GET_VIDEO_DETAILS_BATCH` (snippet, statistics) and keep the top 30 by views.
3. In the Composio workbench: `pip install youtube-transcript-api`, then `YouTubeTranscriptApi().fetch(id, languages=['en'])` (free; some videos have transcripts disabled).
4. Use only NARRATED story shorts for phrasing (skip interview clips and music edits); titles of all of them count.
5. Pull the hook (first ~15 words), re-hook and ending phrases; add new ones to the right section of the bank with the source and its views; add our own channel's winners from the stats.
6. Commit the updated bank.
