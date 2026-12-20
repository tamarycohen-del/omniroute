# Jaylen Brown — "Every time, he answered" (DRAFT v1, waiting for the owner; nothing recorded)

Goal: fix watch time (Deni 17.3 s avg of 55 s). Plan: ~43 s (shorter), name held back until line 11 (open loop),
re-hook at ~18 s (line 6), a new picture every ~2 s, numbers on screen, a list-recap ending + share line (Durant formula).
Narration: ONE Clancy take of the whole text (like Durant).

| # | Narration | On screen |
|---|-----------|-----------|
| 1 | Four thousand Celtics fans booed when Boston drafted him. | (action from frame 1) draft stage, crowd thumbs-down, BOO bubbles flying, shake. "4,000 FANS BOOED" |
| 2 | An NBA executive said he was "too smart" for the league. | GM on the phone, big quote card "TOO SMART" |
| 3 | In 2022, Boston reportedly offered him in a trade for Kevin Durant. | trade machine: his card → KD card, "ALMOST TRADED" |
| 4 | Then they gave him the biggest contract in NBA history at the time… and everyone said: overpaid. | "$304,000,000" counter, stamp "OVERPAID" |
| 5 | One year later, he guarded Luka Dončić for five games… and won Finals MVP. | defense on Luka, trophy drop "FINALS MVP 2024" |
| 6 | But the worst disrespect came after that. | hard cut to black, "WAIT." (re-hook) |
| 7 | Team USA needed one more player for the Olympics… and picked his own teammate instead. | USA roster board, last slot flips to "D. WHITE", his face sad |
| 8 | Then Jayson Tatum went down, and everyone said Boston was done. | Tatum on the floor (no gore), headlines "BOSTON IS DONE" |
| 9 | So he scored almost twenty-nine a night, the most of his career. | scoring montage, "28.7 PPG" counter |
| 10 | Booed. "Too smart." Almost traded. "Overpaid." Snubbed. | the 5 old headlines slam in one by one |
| 11 | And every single time… Jaylen Brown answered. | all 5 get stamped ANSWERED, he flexes |
| 12 | Send this to the one friend everyone doubted. | share line on screen |

## Facts (checked Dec 15 2026)
- 2016 draft, No. 3: ~4,000 fans at the TD Garden draft party booed; co-owner Grousbeck called it the worst reaction in his 14 years. (NESN, Boston.com)
- "Too smart": an anonymous NBA executive, overheard by Brown himself ("we're worried that he is just too smart, he asks too many questions"). (Yardbarker/Sportscasting, NBC Sports, CBS)
- July 2022: Boston reportedly offered Brown in Kevin Durant trade talks (reports, not confirmed by the team) -> "reportedly".
- July 2023: 5 years, ~$304M, richest deal in NBA history at the time. (PBS/AP, CBS, NBC Sports)
- 2024: Celtics beat Dallas 4-1; Brown Finals MVP + East Finals MVP, primary defender on Luka. (AP)
- July 2024: Team USA replaced Kawhi Leonard with Derrick White, not Brown. (CBS Boston, SI)
- May 2025: Tatum tore his Achilles; 2025-26 Brown 28.7 ppg (71 games), career high. (NBC Boston, ESPN, landofbasketball)

## Faces needed (owner, free Gemini, 3 moods)
Jaylen Brown (Celtics #7). Optional: Luka Dončić (Mavs #77). Tatum and KD faces already exist (tatum-teacher, durant-mvp).

## v2 proposal (owner, Dec 15: "his best friend killed himself, check it")
Checked: Trevin Steede, Brown's best friend since high school in Marietta, Georgia, died Nov 15, 2017, age 22. Widely reported
as a suicide (Boston Globe/NBC Sports Boston coverage via search; the family did not give details at the time, Brown asked for privacy).
Next night, Nov 16, 2017, vs Golden State: Brown played, scored 22 (Trevin's age), Boston won (14th straight); "RIP TLS" on his sneakers.
Safe-messaging: say "died by suicide", no method, no details; add a help line (988 in the US) in the description/caption.
Proposed change: replace line 3 (Durant trade) with:
3a. In 2017, his best friend Trevin died by suicide.
3b. The next night, Jaylen played anyway… and scored twenty-two. Trevin's age.
Recap line 10 -> Booed. "Too smart." Heartbroken. "Overpaid." Snubbed.
Share line 12 -> Send this to your best friend.

## v2 built (Dec 16, owner: "build the video itself, story style, our rules")
Final 13 lines = source_code/script_lines.json (Trevin lines in, Durant-trade line out, name held until line 12, share line "Send this to your best friend").
Draft: jaylen_draft_free_voice.mp4 (53.7 s, HD, free Edge TTS as ONE take, timing only). Jaylen's head is a plain drawn placeholder until the owner's Gemini sheet arrives.
Tatum + Derrick White heads: tatum-teacher cut, EDSR x4 (prep_faces.py). Help line for the post text: 988 (US) / ERAN 1201 (Israel).

## v3 (Dec 16) — new opening (owner's exact line) + hairline line after Trevin (not right after)
Lines in source_code/script_lines.json (14 lines). Preview built with the free voice: jaylen_preview_free_voice.mp4 (62.8 s; Clancy expected ~59 s).
NOT recorded with Clancy yet — waiting for the owner's approval of the exact text. Old Clancy 13-line take kept as assets/el/v0_clancy_13lines.mp3.

## FINAL (Dec 16) — owner: keep the Clancy take, re-record only the new opening (111 credits)
Voice = new opening (assets/el/v1_opening.mp3) + old Clancy take from line 2 (assets/el/v0_clancy_13lines.mp3), 'for the Olympics' cut out. Hairline line NOT in this version (owner asked to record only the opening). Hairline shot code kept in scratchpad. Video: jaylen_voice_only.mp4 (58.6 s).

## v4 FINAL (Dec 16) — hairline line added
Owner approved: "They even said he had the worst hairline ever." after the Finals MVP line, before "But the worst disrespect came after that." Recorded alone (Clancy, 46 credits, assets/el/v2_hairline.mp3) and spliced into the take. Long pauses tightened (no words cut) so it stays under 60 s. Video: jaylen_voice_only.mp4 (59.25 s). Previous audio kept as assets/el/v0_before_hairline.mp3.
