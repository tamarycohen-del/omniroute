# Wemby series, new direction (owner, Dec 24): Battleworld. Draft, NOT approved, not recorded

Replaces the Luka-trade and Brunson drafts below (kept as spares). Part 1 = the posted Wemby reel. Starts where Avengers: Doomsday ends: the escape pod crash-lands on Battleworld and an Iron Man steps out. Everything drawn by us: no film clips, no logos, no film music.

## Cast
Owner's picks: Donovan Mitchell = Spider-Man, Luka = Mister Fantastic, Shai = Thor, Anthony Edwards = Ant-Man, a Captain America, Jokic = Doctor Strange (maybe).
Proposed: LeBron = Iron Man, Steph = Captain America / Nomad (owner decides).

## Film / comics -> basketball
- Pod survivor who remembers the old world (film) -> LeBron: only active player from before Victor was born.
- Steve Rogers' choice is what cost Doom his family and started everything; Doom punishes him with memory, as the gladiator Nomad (film) -> Steph: the Paris 2024 final was the first of Victor's four lost finals, so he is the reason Victor did it.
- Reed, Doom's herald with no memory (film) -> Luka, "traded again", Victor's announcer.
- Doom's vault of frozen heroes (film) -> Mitchell. Thor killed by Doom (film), Thors as Battleworld's police (comics) -> Shai, now a ref.
- Ant-Man out of the fight (film) -> Edwards' real knee surgery. Real injuries only: never invent an injury for a real player.
- Sheriff Strange works for Doom but hides the survivors' raft (comics) -> Jokic, part 3.
- The final fight is Doom vs Reed (comics) -> Victor vs Luka one-on-one, part 3.

## Part 2: VICTOR MISSED ONE
Opening (now 9.8 s: guitar when LeBron opens his eyes at 7.3 (owner's final choice), no LEBRON. card; first timing below was 8.4 s, no narration, `wemby-battleworld/source_code/open.js`): our own version of the last scene of Avengers: Doomsday. Timed after the owner's own recording of the scene (Dec 24; 40 s there, 8.4 s here): the planet with a falling streak (0), red sunset with a dead tree, the ship hits (1.62) and tears the ground while the camera rises, one push through burnt trunks and smoke (3.0) to LEBRON SOLUTIONS (4.05) and on to the dusty glass (5.25), red lights first, then the sleeping face, eyes open (6.75), cut to black with LEBRON. (7.6-8.4). He stays inside, no Iron Man suit yet. Sound: our own effects only. The owner adds "Back in Black" himself: low at the start, louder when LeBron is seen, first guitar hit on the cut to black (7.6, as in the film), then out before the narration; maybe other music later. He wears a dark space suit with red panels, a thick ring collar, a seat harness, a JAMES 23 name tape, a chest life-support box with a hose and an EARTH 23 patch; one site only says "a red suit". Colours are dark, as in the film (`filmGrade`). The close-up uses the owner's big faces (lb_sleep, lb_woke; lb_calm is a spare), cleaned by `clean_big_faces.py`. In the film the shuttle also sends an emergency call (New Rockstars breakdown). Voice = free edge-tts with a radio filter (radio.py), effects = sfx.py. No film audio or music; the owner adds music himself ("Back in Black" plays in the film).
World look (owner: basketball idea, but it should look like Battleworld; `wemby-battleworld/source_code/world.js`): a rocky patchwork planet of different lands with burning borders, as in the comics; the seams of a basketball are canyons, and some lands are hardwood courts. The landing place (owner: close to where he lands at the end of the film) is `fieldBg`: a desolate field of dark stony soil, dust, cool blue on the left and warm fire glow on the right, a skid trench, and a half-buried hoop. Victor's area (`worldBg`): burnt-orange sky, a huge sun, a fortress with torches, a broken court in the rock. Use `bwPlanet` for the planet, `fieldBg` for the crash and `worldBg` for the other Battleworld scenes in parts 2 and 3.

The Steve Rogers link (Steph is the reason it all started) stays in the middle, not in the hook.

Narration after the opening:
1. Victor Wembanyama destroyed every world in the NBA. But he missed one man.
2. LeBron James. He was in the NBA before Victor was even born.
3. But now there's only one planet left. Victor's. And nobody on it remembers LeBron.
4. It has one rule. You play Victor one-on-one. You lose... you're his.
5. Shai lost. Game 7, on his own floor. So now he's a ref.
6. Luka leads the whole league in scoring. But he got traded. Again. Now he just announces Victor's name.
7. Spida once scored SEVENTY-ONE. So Victor keeps him frozen, like a trophy.
8. And Ant? Knee surgery. He hasn't played since October.
9. But one prisoner remembers everything. Steph.
10. Because Paris was the first final Victor ever lost. And Steph took that gold.
11. But tonight, his door opens. And Steph smiles.
12. "You're late."

On screen at the end (owner, Dec 24: no "PART 3" text): film-style metal title "NOW THERE ARE TWO", the answer to the opening "VICTOR MISSED ONE" (`endcard.js`, Cinzel font, OFL). Comment question: "Who should be Black Panther?"

Facts (checked Dec 24): LeBron is the last active player of the 2003 draft (wikipedia) and nobody from 2000-2002 is left (ESPN); he plays for Philadelphia this season (nba.com). Spurs 111-103 at OKC in Game 7, 2026 West finals (foxsports.com). Luka 1st in scoring, ~36 (talkbasket.net, Dec 21). Edwards: last game Oct 26, arthroscopy Oct 29 (nba.com), still out on the Dec 23 injury report; likely back mid-to-late January, so re-check before posting. USA 98-87 France, Steph 24 (olympics.com). General knowledge: Victor born Jan 4, 2004; Mitchell's 71 on Jan 2, 2023. Fiction: the ship, the planet, the ref, the trade, the frozen trophy, the last line.

## The captured heroes (owner, Dec 24: Victor captures the loser like in the film; only heroes Doom really holds in the film)
On screen: Victor beats Tatum's Hulk one-on-one, black smoke swallows him, he freezes in a green field, then the vault with eight heroes. Film details come from search summaries of articles (the pages are blocked here), and the articles do not fully agree: black smoke / dark vortex, "dozens of heroes hang frozen in green stasis".
- Owner (Dec 24): 8 people AT MOST, and he will not make faces for them. The eight, once each: Hulk = Tatum, Doctor Strange = Jokic (drawn face, no sheet needed), Winter Soldier = Durant (no glasses), Spider-Man = Mitchell, Sam Wilson = Jaylen Brown (suggestion), and three masks: Deadpool, Black Panther, Wolverine.
- Part 3 uses the same people, nobody new.
- Part 2, owner Dec 24: Shai is NOT a ref. Line is now "Shai lost. Game 7, on his own floor. So now he's in Valhalla." (`shai.js`). In part 3 he comes back FROM Valhalla.
- Part 2, owner Dec 24: the captives hang scattered all over the trophy room, never in a row.
- Wanda added as the ninth captive (owner, Dec 24): Caitlin Clark's face (`clk_neu`), `wanda.js`.
- Captives freeze in the move they were caught in (owner, Dec 24; `poses.js`). Described in post-release articles (search summaries): Spider-Man mid-swing, Strange about to cast (slashfilm.com/2348720), Sam charging in to save Torres, Bucky and Shuri charging into the smoke. Wanda casting: the owner named her, no article describes the pose. Hulk, Deadpool, Wolverine: no description found, left as they were.
- Every headline uses the end title's metal look (owner, Dec 24; `headline()` in endcard.js). Captions use the same font in a brighter, smoother version with a thick dark outline (`capWord()`), long lines split so words stay big; calendar, jersey, scoreboard and speech-bubble text stay as props.
- Line 3 is "only one world left. Battleworld." (owner), not "Victor's".
- Narration recorded Dec 24: Clancy (FLpz0UhC9a7CIfUSBo6S), eleven_v4, one take, 785 credits (4,390 left until mid-January). Owner approved the text ("תקליט"). `voice_el.py` keeps it as one continuous take and only shortens the silences, all by the same ratio (cutting line by line repeated the seams: owner heard doubled sounds and uneven gaps); shots and effects follow through `p2_warp.json`. Film = 59.3 s. The take is not in the repo.
- Opening: no song (hi-hats and guitar out), only the film's own sound (owner, Dec 24).
- Masks off already in part 2 (owner, Dec 24): Draymond Green = Deadpool with scars, mask in his hand (`dgw_neu`); Jamal Murray = Wolverine, sideburns (`jmw_neu`); A'ja Wilson = Black Panther (`ajw_neu`).
- New faces from the owner's sheet: Jokic as Strange (`jok_neu`), KD (`kdn_neu`), Jaylen Brown as Sam Wilson (`jbw_neu`).
- Black Panther is Shuri, drawn as a woman. She is in the lists of heroes taken by the black fog (tvtropes.org AvengersDoomsday, hercampus.com, slashfilm.com).
- How the capture works in the film: Doom's black fog swallows the heroes and sends them to his trophy room, where they hang in stasis. Ours: `wemby-battleworld/source_code/vault.js`.
- RENDER RULE: always render a full cut into a NEW empty folder. Drafts 4-7 had an old opening because stale frames were reused.
- Dropped, no source says Doom holds them: Loki, Gambit, Shang-Chi, Moon Knight, Vision, Hawkeye, Hercules, Star-Lord. Cyclops, Thor and Ant-Man die in the film.
Sources: slashfilm.com/2348720, superherohype.com/news/718293, tatlerasia.com (superheroes-captured-by-doctor-doom), hercampus.com (who-locked-doctor-doom-vault).
Drawn in `wemby-battleworld/source_code/heroes.js`.

## Part 2 on Instagram, first 12 hours (owner's screenshots, Dec 25)
272,664 views, 197,011 viewers, 14.7K shares (7.4%), 28.5K likes (14%), 2.8K reposts, 1.4K saves, 71 comments, 179 follows, skip rate 27.8%, average watch 20 s of 58. Part 1 had 5.2% shares and 90 follows from 274K.
Retention, read off the graph by eye: ~72% at 4 s, ~65% at 6 s, ~47% at 10 s, ~40% at 13 s, ~30% at 22 s, ~21% at the end. More than half leave in the first 10 s; after ~20 s almost nobody does.
So for part 3: a longer story is fine, but the first 10 s must be action and the twist, with no history lesson there.

Owner (Dec 25): the heroes are CAPTURED, never say "frozen"; Shai is introduced with Thor's title, King of Asgard.

## Part 3, DRAFT 4 (Dec 25). NOT approved, not recorded. Replaces draft 3 below
Owner asked: Shai = Rune King (clothes too), LeBron in Iron Man armour everywhere, add Brunson (many comments want him), the sorcerers GUARD the heroes (not capture again), a moment for everyone, and something tied to the story that gives Luka his memory back.
- The last game is a CHRISTMAS game (owner, Dec 25): snow, lights, trees (`XMAS` in p3.js). Real Dec 25, 2026 schedule: Spurs at Knicks noon ET (Victor vs Brunson, 19:00 Israel), Heat-Celtics, 76ers-Lakers (LeBron vs Luka), Thunder-Timberwolves, Nuggets-Warriors (foxsports.com, nbcnewyork.com).
- The pass is the key: Brunson (Cyclops, as in part 1; the one man Victor's side forgot) passes to his old Dallas teammate, and the ball brings Luka's memory back.
- `rune_eyes.py` paints the glowing eyes on Shai's approved sprites (`sgr_*`). Rune King = blue rune light in the eyes (looper.com, search summary); runes, gold trim and silver cuffs are our own design.
- Facts: Knicks beat the Spurs 4-1 in the 2026 Finals, 45 points for Brunson in Game 5, Finals MVP (espn.com, nba.com); NBA Cup final Dec 16, 2025: 124-113, Brunson 25 and tournament MVP (nbcnews.com, cbsnews.com). Luka and Brunson: Dallas teammates 2018-22 (general knowledge).

1. LeBron just lost to Victor. On purpose.
2. Because Victor's rule is simple. You lose, you're his.
3. So Victor locks him in the vault. With everyone he ever beat.
4. Big mistake.
5. Now LeBron is inside. And he breaks them all out. KD. Tatum. Spida.
6. And Shai? He walks out of Valhalla. As the Rune King.
7. But Victor just smiles. He has a team too. His sorcerers.
8. So, one last game. On Christmas Day. For every world in the NBA.
9. And it's a disaster. Shai goes at him alone. Blocked. Tatum. Blocked. LeBron. Blocked.
10. They're down twenty. So Steph calls timeout.
11. Remember Paris?
12. That night, Victor scored more than anyone. Twenty-six. And he still lost.
13. Because LeBron didn't fight him alone. He passed. Ten assists.
14. So now, they pass. And everyone gets a moment. Shai. Caitlin. A'ja. Spida. KD. Down one.
15. Ten seconds left. But the sorcerers guard everyone. Nobody's open.
16. Except, they forgot one man. The man who beat Victor in two finals.
17. Jalen Brunson.
18. He doesn't shoot. He finds his old teammate. Victor's own announcer.
19. Luka catches the ball. And he remembers everything.
20. He leads the league in scoring. So Victor jumps.
21. But Luka passes, too.
22. Steph. Just like Paris.
23. So every world comes back. And Victor finished second. Again.
24. But after Paris, he really said this.
25. I'm worried for the opponents.

## Part 3, DRAFT 3 (Dec 25): owner wants up to 1:30 and more story. NOT approved, not recorded. Replaces draft 2 below
1. LeBron just lost to Victor. On purpose.
2. Because Victor's rule is simple. You lose, you're his.
3. So Victor locks him in the vault. With everyone he ever beat.
4. Big mistake.
5. Now LeBron is inside. And he breaks them all out. KD. Tatum. Spida.
6. And Shai? The King of Asgard walks out of Valhalla.
7. But Victor just smiles. He has a team too. His sorcerers.
8. So, one last game. For every world in the NBA.
9. And it's a disaster. Shai goes at him alone. Blocked. Tatum. Blocked. LeBron. Blocked.
10. They're down twenty. So Steph calls timeout. "Remember Paris?"
11. That night, Victor scored more than anyone. Twenty-six. And he still lost.
12. Because LeBron didn't fight him alone. He passed. Ten assists.
13. So now, they pass. KD to Tatum. Tatum to Spida. Down ten. Down five. Down one.
14. Ten seconds left. But the sorcerers capture them all. Only Steph can move.
15. Then the announcer drops his mic. Luka. He finally remembers.
16. He leads the whole league in scoring. So Victor jumps.
17. But Luka doesn't shoot. He passes.
18. Steph. Just like Paris.
19. So every world comes back. And Victor finished second. Again.
20. But after Paris, he really said this. "I'm worried for the opponents."

## Part 3: THE FINAL PART (Dec 25). DRAFT 2, NOT approved, not recorded
Owner: LeBron and Steph gather a team, one last game against Victor and his sorcerers, then the NBA goes back to how it was. No part 4.
1. Nobody beats Victor one-on-one. Not even LeBron.
2. But Steph remembers the first time Victor fell. The Paris final.
3. That night, Victor scored more than anyone. Twenty-six. And he still lost.
4. Because LeBron didn't fight him alone. He passed. Ten assists.
5. And look who else was on that team. KD. Tatum.
6. Now they're both frozen in Victor's vault.
7. So LeBron breaks the glass.
8. And Shai? He walks out of Valhalla.
9. But Victor has a team too. His sorcerers.
10. And he blocks Shai. He blocks Tatum. He blocks LeBron.
11. Ten seconds left. Down one. Then his own announcer drops the mic.
12. Luka. He finally remembers.
13. He leads the whole league in scoring. So Victor jumps.
14. But Luka doesn't shoot. He passes.
15. Steph. Just like Paris.
16. So every world comes back.
17. And Victor finished second. Again.
18. But after Paris, he really said this.
19. I'm worried for the opponents.

- The question in the hook: how do you beat a man nobody beats one-on-one? Answer: a pass. It is also what really happened in Paris.
- On screen over the last shot: "Send this to a friend who never passes".
- Victor's team = faceless hooded sorcerers (no new faces needed). Spurs players would need new face sheets.
- White until he falls, then green. Shai comes out of Valhalla. The captives are part 2's nine, nobody new. Edwards is only in the Paris team picture.
- Replaced from draft 1: Shai as a ref, "He blocks everyone", "did you do this?".

Facts (checked Dec 24-25 in search results; the pages themselves are blocked here):
- Paris final Aug 10, 2024: USA 98-87. Victor 26, the game high (olympics.com, bleacherreport.com). LeBron 14 points and 10 assists (espn.com, yahoo). Steph 24, eight threes (nbcolympics.com). Durant 15; Tatum played 11 minutes (nbcsportsboston.com); Edwards 8 (sportskeeda, one source).
- Steph's last three came after Durant passed the ball back to him, over a double team (nbcsportsbayarea.com).
- After the final Victor said: "I'm learning, and I'm worried for the opponents in a couple years." Asked NBA or FIBA: "Everywhere." (cbssports.com, olympics.com). We use the first half only.
- Luka first in scoring: talkbasket.net, Dec 21. RE-CHECK on the day of recording and of posting.
- Fiction: the game, the score 111-110, the sorcerers, the vault, Valhalla.

Code: `p3.js` (bw.html?v=4&part=3), `p3_script.txt` -> `P3=1 python3 voice_free.py <out>` (free draft voice, writes p3_words.json), `p3_sfx.py`.

---

# "Wemby takes the league": a 3-part series (owner, Dec 24: 3 episodes). Drafts, NOT approved, not recorded

Part 1 = the Dec 20 Wemby (Doom) reel, already posted. The owner wants two more parts that continue it: part 2 = Luka, part 3 = Brunson (finale, no tease). Jokic is a spare, not in the series. The heart of each part is a true story; superheroes are an occasional special, not what the channel is known for.

Our own characters only, no trailer clips. The lines between Victor and Luka / Jokic at the end are our fiction; everything else is fact.

## Part 2: Luka
Title on screen: "HE DIDN'T BLINK". Share: a Lakers fan sends it to a Mavs fan. On screen at the end: "Send this to a Mavs fan". Comment question: "Who's the name?"

1. Victor Wembanyama came to destroy Luka Doncic. And Luka didn't even blink.
2. Because the worst night of his life already happened.
3. February 2025. Luka is the king of Dallas. Eight months earlier, he took them to the Finals.
4. He was even buying a house there.
5. But one night, he's almost asleep, and his phone rings.
6. He had to check if it was April Fools.
7. Dallas had traded him.
8. So two months later, he came back. In a Lakers jersey.
9. Dallas played a video of his best moments. And Luka cried.
10. But then the game started. And he gave them FORTY-FIVE.
11. So when Victor came to take his world, Luka just looked at him.
12. "You're late. They already took mine."
13. Then he gave Victor one name. An old friend. The one who took Victor's ring.
14. Follow. He's next.

Facts: "almost asleep", "had to check if it was April first": Doncic at the Lakers press conference (espn.com, abc7.com). House: his business manager said he was in the process of buying (Dallas Morning News, via si.com / therealdeal.com); "closed on it" is disputed, so we say "was buying". April 9, 2025: tribute video brought him to tears (USA Today via aol.com), 45 points, Lakers 112-97 (foxsports.com, espn.com). 2024 Finals with Dallas: general knowledge.

## Spare (not in the series): Jokic
Title on screen: "HE WAS ASLEEP". On screen at the end: "Send this to a friend who always wants to go home". Comment question: "Who beat Victor in the Finals?"

1. Victor Wembanyama found the one star who doesn't care that he's coming.
2. Nikola Jokic didn't even care about his own draft.
3. Forty names were called before his. And when they finally picked him, TV was showing a Taco Bell commercial.
4. But Nikola didn't miss it. He was asleep.
5. Back then, he drank three liters of Coke a day.
6. So nobody saw it coming. The lowest pick ever to win MVP.
7. Then he won the championship. Everyone was going crazy. And Nikola said:
8. "The job is done. We can go home now."
9. But they told him the parade was on Thursday.
10. "No. I need to go home." He had horse races on Sunday.
11. So when Victor came to take the whole league, Nikola asked him one question.
12. "Will it be over by Sunday?"
13. But the next one won't be that easy. He already beat Victor in the Finals.
14. Follow. He's next.

Facts: 41st pick, asleep (nba.com/nuggets), Taco Bell ad (businessinsider), three liters of Coke a day (foxsports.com; another source says a gallon), lowest pick to win MVP (guinnessworldrecords.com), "The job is done" / "No, I need to go home" / Sunday horse races (cbssports.com, bleacherreport.com). He did stay and loved the parade.

## Part 3: Brunson
Title on screen: "$113 MILLION". On screen at the end: "Send this to a Knicks fan". Comment question: "Would you give up $113 million for a ring?"

1. Victor Wembanyama took every world in the NBA. Except New York.
2. Because one man there already beat him. Jalen Brunson.
3. Dallas had him first, right next to Luka. But they waited too long to pay him. So he left for New York.
4. And there, he did something crazy.
5. If he waited one more year, he could get a hundred and thirteen million dollars MORE.
6. But he said no. So the Knicks could build a real team around him.
7. Two years later, he's in the Finals. Against Victor.
8. Game 4. The Knicks are down TWENTY-NINE. But they win by one.
9. So in Game 5, Jalen scores FORTY-FIVE. New York's first title in fifty-three years.
10. But now Victor is back. And he wants that ring.
11. Jalen just smiled.
12. "I gave up a hundred million dollars for this. You think I'm giving it to you?"

Facts: 2026 Finals Knicks 4-1; Game 4 107-106 from 29 down; Game 5 45 points, 94-90, first title in 53 years, Finals MVP (nba.com, wikipedia 2026_NBA_Finals, outlookindia.com). $156.5M signed in July 2024 instead of a possible $269M a year later = $113M less guaranteed (espn.com, foxsports.com). Dallas: his family says he was willing to sign in January 2022 and was not offered then; he later declined the offer (espn.com). Height and second round (33rd, 2018): general knowledge.
On screen over the last line: "ALWAYS 2ND" returns (callback to part 1). Luka and Brunson were Dallas teammates 2018-22 (general knowledge).
The last line is our fiction ("a hundred million" is rounded from 113).

## Victor's colour (owner, Dec 24)
- GREEN while he is still conquering (all of part 1, "destroyed every world" in part 2).
- GREEN also while he fights and captures them (rule, 1v1, vault, Shai's Game 7): that is how he takes over (owner's correction).
- WHITE after everyone is beaten: he turns white in a flash on the arena screen when Luka announces his name, then the frozen Spida room and the ending.
- GREEN again in flashbacks (2004 crib, Paris 2024). Part 3 stays white until he falls.
- Code: `inWhite` / `VW` in `p2.js`; heads cut by `white_hood.py` from the owner's white-hood sheet (`wbx_*.png`). Only the hood and cloak are white: jersey, arms and shoes stay exactly as before (owner: the sheet is just for the head). Covers (`thumbs.js`): part 1 green, part 2 white, 2160x3840.

## Part 1, YouTube cut (Dec 24)
- Same video and Instagram sound up to 54.8 s (it already says "December 11th"). New last line, Clancy, eleven_v4, 127 credits, owner approved: "So Victor came for him. He's beaten everyone now. Except one."
- Throne: owner's white-hood head (WBX), rest unchanged (`shots.js` v=5). Then the escape pod crash-lands under "now. Except one." up to the SOLUTIONS name on the hull; only the camera is rough, not the ship (`wemby-battleworld/source_code/tease.js`, bw.html?v=4&tease=1).
- Sound: `yt_sep.py` (takes the old voice out of the music) + `yt_sound.py`. 1799 frames, 59.97 s.

## YouTube, Dec 25
- Part 1 uploaded PUBLIC 08:13 UTC: https://youtube.com/shorts/mPHmyUExi2U (victor_part1_youtube.mp4, 59.97 s). Part 2 is scheduled for 21:45 Israel.
- LeBron armour (owner, Dec 25: "one to one like Iron Man, high level"): armor.js, full plate suit, only in part 3 (LK.armor). Heart-like reactor shape per Endgame suit (deseret.com); plate layout from general knowledge, own vector drawing. Part 2 frame 700 pixel-identical.
- Bronny (owner, Dec 25): after the win LeBron makes one last pass, to his son Bronny, and together they bring every world back (lines 23-27 of p3_script.txt; 90.7 s in the free voice). Fact: first father and son to play together in an NBA game, Oct 2024 (nba.com, abc7.com). Face sheet BRO and the 4 sorcerers (Castle, Harper, Vassell, Champagnie) still pending from the owner; Bronny is a stand-in until then.
- Tatum (owner, Dec 25: "more Hulk"): brute.js, huge bare muscular green body, torn purple trousers, bare feet, only in part 3; approved face untouched. Line 16 is now "But they forgot one man." Ending text unchanged (the "smoother ending" edit was a misheard message and was reverted).
- Sorcerers have faces (Dec 25, owner sheet: Castle, Harper, Vassell, Champagnie): sorcerers.js, green hooded cloak, hair visible, green eyes, SPURS jersey. The sheet came without Bronny: he is still a silhouette.
- Sorcerers rebuilt (Dec 25, owner: "cut the faces, real robes like in the film"): heads cut along the jaw, each in the film look of the Haazareth witches (written descriptions: hooded cloak, silver clasps and chains, neck armour, belt, silver gloves; green/gold/purple, 4th red from a poster). In the film they are masked; ours show faces on purpose. Sources: flickeringmyth.com (Hot Toys Haazareth Emerald), 9to5marvel.com, slashfilm.com/2351492.
- Ending changed (Dec 25, owner: Sentry wins it, not Bronny): Joel Embiid = the Sentry (70 on Victor, Jan 22, 2024; nbcsports.com). Victor remembers Paris and covers Steph, Steph throws the lob, Embiid lands from the sky and dunks it. Bronny only brings the worlds back. No faces yet for EMB and BRO (dark heads as placeholders). Draft voice, not recorded.
- Dec 25: no Bronny at all; LeBron, Steph, Luka and the Sentry bring the worlds back. The Victor quote ending was unclear to the owner, replaced: "And that's why LeBron lost on purpose. Because nobody beats Victor alone." (answers line 1).
- Dec 25: Sentry at full power = fire-like golden light over his whole body, flies up as a comet, then a dunk that breaks the hoop and throws Victor down. Holding up the world was tried and REJECTED by the owner. Victor wears the green cape in every old game (Paris, the 70). Chest details now follow the body when it leans.
- Part 3 openings (owner, Dec 25, asked for four of five ideas), `openings.js` + `open_sfx.py`, `bw.html?v=4&part=3&open=1..4`: 1 two fingers stop LeBron's dunk (recommended), 2 black fog swallows him and he wakes in the vault, 3 the steel mask is punched off and Victor is smiling, 4 "To me, my All-Stars". Waiting for the owner's pick. Film details come from articles, not from watching it.
- Embiid's face is in (owner's sheet 1 of 2, Dec 25): `emb_neu` for the 70 game, `emb_gold` / `emb_yell` for the Sentry; `face_cut.py` + `emb_clean.py` (narrow neck).
- Part 3 opening CHOSEN (owner, Dec 25): his recording of the real moment -> `open5.js` + `open5_sfx.py` (`&open=5`, 7.45 s before the narration): both seen from the side, LeBron flies in with the ball, "I swear, you will beg for hell long before I grant it", Victor stops the ball with two raised fingers, green blast, LEBRON LOST. Same shot order and timing as the film. Owner fixes: faces stay as they are (no talking mouth, no drawn brows or eyes), no mask, Victor never smiles here, the line is only heard; no lightning (that belongs to another hero) but palm beam, chest light and boot jets. His new sheets are in: angry LeBron `lba_*` (cut with `flat_cut.py`, rembg drops the white headband) and side-view Victor `vp_neu`; only the opening uses them. Film sound is mixed from his recording and is never committed. With it part 3 is ~97 s: 7 s must go.
- Part 3 song (owner's file, Dec 25; never committed): peak at 0:41 (exact beat 41.05) lands on the "THE SENTRY" flash (75.05 s without the opening), `p3_song.py`. Keep a version without the song for YouTube (over 60 s + a claimed song may be blocked there; not verified).
- Opening: Victor stands with his whole body in side view (`vSide`), owner fix. Song volume rule (owner): song from its own start (film 34.0 s, "Remember Paris?") at 65-70, 85 on the 0:41 peak, then back.
- Owner: "the song is not heard at all". Cause: the slowed song is nearly all bass, which phones do not play, and it only began at 34 s of the story. Now it runs from the first second, restarts so 0:41 hits the Sentry at 82.5 s, with less sub and more mids/highs, and its level is set in the 350-7000 Hz band (about 3 dB under the voice, about 2 dB over it on the peak).
- Part 3 recorded: owner "record it in ElevenLabs" (Dec 25). Clancy, eleven_v4, one take, text exactly p3_script.txt with a few mood tags, 1,631 credits (2,632 left until mid-January). `voice_p3.py` at 1.08 tempo, long silences pulled in, 1:37 in all. Luka still first in scoring on Dec 25. Film line at the opening left as it was.
- Owner: removed the "LEBRON LOST" block frame that popped up at 9 s. Instead one continuous shot like the film: green blast, LeBron flies backwards and slams into a rock (`rockHit` in open5.js), Victor small behind. Song 1 dB lower twice (UP=1.35).
- Song rule (owner): its build-up (0:25-0:41) may be heard only once, straight into the peak. `p3_song.py` now loops the verse on the beat (cuts at film 20.4, 38.6, 53.4 s) instead of restarting after the build-up.
- Owner: the song felt messy and had too little bass. Bass +8 dB (as in the original), the singer is separated and kept low under the narrator until the build-up, loops are whole pairs of lines (cuts at 15.7, 34.6, 53.4 s).
- Owner: Embiid no longer shoots in the 70-point flashback (it looked like a pass to himself); he stands facing Victor, ball in one hand.
- Owner: huddle added after Paris: "And Steph puts his hand in. All-Stars... assemble." (his line; recorded with Clancy, 71 credits; `p3_insert.py`, +4.03 s). Film is now 101.2 s; the song peak moved with the Sentry.
- Owner: the opening now has a basket behind Victor, so LeBron has something to dunk on. Real scale (rim 3.05 m against the bodies; `o5hoop` in open5.js), in the first shot, the jump, the flight and the blast.
- Owner approved part 3 (part3_el8). Then asked for a less slowed song: test version with the song 1.25x faster (`p3_song.py ... .67 .85 1.25`), same picture and levels.
- Owner: the faster song is good, but the sound is messy along the video. Clean mix (`CLEAN=1` for p3_sfx.py and p3_song.py): none of our own tuned pads under the song (they clashed with its key), 91 low hits -> 48, softer crowds, no singer under the narrator before the build-up, 4 song joins instead of 5, the film score under the opening line at half level. Song level unchanged.
- Dec 25: part 2 did not go up on YouTube (daily upload quota of the shared app was used up).
- Owner: a loop of one part is boring, a part may repeat once at most. Now nothing repeats: `p3_song_arrange.py` puts the 15 bars after the first chorus in front of the verse + build-up + peak (one join, at 0:57 of the film, on the beat). Run p3_song.py with CLEAN=1 SHIFT=<printed>.
- Owner: the earlier music (the part that repeats, song 1.25x, CLEAN mix) is good after all, back to it (no SHIFT). The sound of the two-finger stop 2.5 dB lower (4th argument of open5_sfx.py).
- Cover for part 3 ("LEBRON LOST ON PURPOSE", thumbs.js 3): LeBron in the Iron Man suit under white-hood Victor; no Embiid or Brunson, to keep the surprise.
- Cover for part 3 changed: LeBron under Victor looked like the cover of part 2. New one: LeBron in front with Shai, Tatum, KD, Steph and Mitchell, "ALL-STARS ASSEMBLE".

## Dec 27: part 2 Trial Reels, letter colours only (owner: "the hook stays, this video worked")
Three versions of the posted cut: red, gold + white, ice blue. Only titles and captions change (`PALS` / `setPal` in `endcard.js`, default = the posted film); rendered with `trial_colors.mjs` from the Dec 24 code, reel sound copied.
Same day (owner): the man who opens Steph's door stays a black shadow to the end, so viewers ask who it is (`WHO=1` in `trial_colors.mjs`, `shadowMan` in `p2.js`). The posted film is unchanged.
Instagram limited two of the colour trials ("looks like something you shared before"): colour alone is not a new video. Owner: two more with a real change, but NOT the opening. `trial_recut.py` makes them from the same recording: `door` (37.6 s, straight to Steph, ends on WHO OPENED THE DOOR?) and `prisoners` (44.9 s, Luka, Spida, Shai, Steph; the narrator never says LeBron). Both without music.

## Full film for YouTube (Jan 1, 2027)
- Owner: one full film out of the three parts, add linking scenes only if needed. First cut had none.
- 1 to 2: part 1 already ends on the crash, so part 2 starts at its frame 120 on the same hull shot (6-frame dissolve, looks like one shot). The second crash and the "VICTOR MISSED ONE" title are out. 2 to 3: owner said the straight cut felt empty, so there is a linking scene (`link.js`, `bw.html?v=4&part=3&open=5&link=1`, 8.6 s): out through the vault, Steph "You can't beat him alone.", LeBron "I know." (free Kokoro voices am_michael / am_fenrir; it sets up the last line), the suit closes around him, take-off, and Victor waiting in the exact framing of part 3's first shot. Sound: `link_sfx.py`, all our own.
- Sound: owner wants each part's own music. Two versions: with part 2's song (YouTube blocked that song on Dec 27) and without it. `tools/join_victor_parts.py`, run from the scratchpad.
- 3:44 and vertical: over 3 minutes, so a normal video and not a Short. Wide cover: `thumbs.mjs <out> 0`.
- Linking scene, owner (Jan 1): record it in ElevenLabs and run the music through it. Steph recorded: "You can't beat him alone." (Jacob L. - Action Hero, eleven_v4, 25 credits). LeBron "I know." (Nick - Deep, Warm & Confident, 7 credits) recorded later the same day. Music: part 3 enters its song at 6.187 s, so those first 6.19 s now play in the scene and run on into part 3; our own tuned bed is out.
- Owner (Jan 1): the "NOW THERE ARE TWO" title is out of the full film. Part 2 stops at 57.07 s, after "You're late.", and cuts to the two of them walking out. Full film now 3:43; part 3 begins at 2:01.
- Cover of the full film (owner, Jan 1): "THE END OF THE WORLD", and the title has to answer it: "LeBron Lost on Purpose to Save the World (Full Story)".
- Owner: the picture should fit the words, both players are not needed. Cover is now Victor by a breaking Earth under a burning sky, gold letters (`PAL=gold`, `thumbs.mjs <out> 0`).
- Final cover (owner): an incursion, two Earths crashing behind Victor, in the film colours (green, silver letters), not yellow. The breaking-Earth one is kept as `thumbBreak`.
- Final cover (owner): clearer incursion, more professional, the crash not green, space in the colour of space. `incursion_bg.py` computes two Earths with real coastlines, lava cracks and debris; `INC=<bg.png> HD=<heads> node thumbs.mjs <out> 0` adds Victor and the letters.
- Owner: the character in the centre. Victor in front, the two Earths crash above his head.
- Owner: letters like the superhero poster he sent. `BARE=1` renders the cover without letters, `tools/metal_title.py` adds THE END (scratched metal, green rim) and OF THE WORLD (green, between two rules). Fonts: Russo One and Oxanium (OFL, from npm @fontsource). No Marvel or Avengers logo.
- Owner: letters exactly like the poster. metal_title.py now draws every letter itself (tall, slanted, cut corners, huge hanging first letter, thin green rim, steel with scratches); the fonts are no longer used.
- Jan 1, 21:49: YouTube blocked the uploaded full film: Back In Black (SME) blocked globally, The End Of The World (UMG) only in 2 territories. New YouTube version: everything the same, but 1:01-1:53 has "Motherlode" by Kevin MacLeod (CC BY 4.0) on the old song's beat grid (90.85 bpm), entrance and loudness (`tools/swap_song.py`). We don't disguise songs to get past the detection. Credit needed in the description.

## Full film in 16:9 (Jan 1)
- Owner: the full film in the size of regular videos. Enlarging the vertical file cuts heads and captions, so every scene is drawn again on a wide stage: `tools/widen_victor.py <in.html> <out.html>` turns bw.html / wd.html into a 2560x1440 page (design y 62..1542, skies, crowds, ruins, snow, lights and the sunset plain run on to the sides; same timing).
- Pages: part 1 = wd.html `?v=3` frames 0-1643, `?v=5` 1644-1722, then bw.html `?v=4&tease=1` 0-75; part 2 = bw.html `?v=4` from 128 (film frame = n + 1665); link `&link=1`; part 3 `?v=4&part=3&open=5`.
- Part 3 as posted mixes page versions: frames 0-1657 = today's page; after that commit b5c656a (3dbb1f3 for old frames 2329-2472) with that commit's p3_words.json, frame number minus 121. Today's page gives different cuts there, so do not use it for the posted film.
- Delivered: victor_full_film_16x9.mp4 (3:43, 6680 frames, same sound as the Motherlode version). Joining the pieces: give each one its exact `duration` in the ffmpeg concat list, otherwise two frames share a time stamp.

### One lettering for the whole film (Jan 1)
Owner: captions and titles must be the same in the whole film. `tools/unify_victor_part1.py <bw.html> <widened wd.html> <out>` gives part 1 the metal EndTitle titles and the white/gold/green captions of parts 2 and 3. Scoreboards and ladders stay as they are. The posted vertical part 1 is not changed.

### No commercial song at all (Jan 1)
- The uploaded 16:9 film was "partially blocked" (the song of part 3), owner deleted it and asked for a version that should be fine. `tools/clean_part3_music.py` builds the linking scene and part 3 again from their song-free mixes, with "Magistar" by Kevin MacLeod (CC BY 4.0): one unbroken run from 1:53, its big hit (158.59 s) on the Sentry's flash (film 208.65 s). Parts 1 and 2 untouched, picture copied. Both tracks need credit in the description.
- Still from the film itself: the short spoken line at 2:01. YouTube never claimed it, but it is the only sound left that is not ours or licensed.
