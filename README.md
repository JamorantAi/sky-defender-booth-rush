# Sky Defender: Booth Rush

**Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3 (Event Mini Game)**
Deadline: Jan 12, 2027, 11:00 am PT (Beijing Jan 13, 2027 03:00). Prize pool $25,000; category winner $6,000 + GDC trip, runner-up $2,000, bonus AI workflow story $1,000.

## The game
A 60-second booth game anyone can play in one try — no tutorial needed:
- Move your sky ship (←/→, A/D, or drag/touch) to catch falling **data shards** 💎 (+10) and rare **golden shards** ⭐ (+50)
- Dodge **glitch blocks** 🟥 (−25, breaks combo, lose 1 of 3 lives)
- Combo multiplier up to x4; spawn rate and glitch chance ramp up over the minute
- End screen gives a rank (Cadet → Sky Legend) and a copyable score line for bragging / leaderboard photos at the booth

Designed for a Cloud9 event booth: instant start, one-hand touch play, 60-second rounds keep the queue moving, big readable HUD with the booth best score always on screen. Pause with P/button (auto-pauses when the tab is hidden), fullscreen booth display with F/button, M to mute, and Space/Enter to start from the keyboard, R to restart instantly at any time (booth queue turnover). Idle attract mode auto-plays a demo so the booth screen is never static. Floating +points popups show every catch/mistake at a glance, with a COMBO x2/x3/x4 milestone banner when the multiplier levels up, plus screen shake + phone vibration on glitch hits, and a last-10-seconds countdown (red timer + tick each second) for booth urgency, and a 🏆 new-booth-record celebration (banner + fanfare) when a player beats the pinned best score. The end screen also shows caught (incl. ⭐ golden count)/missed/dodged-glitch counts and catch accuracy, ⭐ golden count, dodged-glitch count and a Grade S/A/B/C/D letter rating plus a PERFECT RUN tag for a flawless run and survived-seconds for an early game over and average points-per-catch, catch pace (catches/min) and best-streak share of catches (also in the copyable score line) for a quick skill readout, plus how many points to the next rank (a one-more-run nudge for the booth queue), the HUD combo readout shows the live points multiplier (x2/x3/x4 pts) once it kicks in, and the lives readout turns red with a LAST LIFE warning on the final heart.

## Run
Open `index.html` in any browser (or serve the folder: `python3 -m http.server`). No build, no dependencies, original name/artwork (emoji sprites only).

## Test
`node test.mjs` → `SELFTEST OK` (scoring, combo multiplier, lives, difficulty ramp, ranks, simulated run).

## JetBrains tools used
Built/developed with JetBrains IDE (WebStorm) + AI Assistant/Junie workflow — see `AI-WORKFLOW.md`.
> Honest note for submission: fill in the exact IDE + Junie/AI usage actually performed before submitting; do not claim usage that did not happen.

## Files
- `index.html` — game (canvas, keyboard + touch)
- `logic.js` — pure, testable game logic
- `test.mjs` — self-test
- `SUBMISSION.md` — Devpost description draft
- `AI-WORKFLOW.md` — bonus prize story draft
- `LICENSE` — MIT

## Next before submitting
1. Publish public GitHub repo (JamorantAi) + GitHub Pages demo link
2. Record ≤3 min demo video (YouTube, public) — script ready in `VIDEO-SCRIPT.md` (2026-12-15)
3. Optional polish: sound, Cloud9-blue theme pass — original assets only, no team logos/IP (booth leaderboard localStorage top-10 done 2026-12-15)
4. Submit on Devpost before deadline
- Share line also reports golden-shard rate (`goldenRate`, % of catches) and glitch dodge rate (`dodgeRate`, dodged vs all glitches met).
- Share line also reports scoring pace (`pointsPerMinute`, pts/min of survived time) miss rate (`missRate`, % of shard attempts missed), regular-shard share (`shardRate`), dodge pace (`dodgesPerMinute`, dodges/min of survived time), miss pace (`missesPerMinute`, misses/min of survived time), golden pace (`goldenPerMinute`, golden/min of survived time), regular pace (`regularPerMinute`, regular/min of survived time), and attempt pace (`attemptsPerMinute`, attempts/min of survived time).
- Share line also reports glitch-hit pace (`hitsPerMinute`, hits/min of survived time).
- Share line also reports best-combo pace (`comboPerMinute`, best streak/min of survived time).
