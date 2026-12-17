# Devpost submission draft — Sky Defender: Booth Rush

Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3 (Event Mini Game)
Deadline: Jan 12, 2027, 11:00 am PT (Beijing Jan 13, 2027 03:00)

> Status 2026-12-17: draft ready, public repo + Pages live, demo video uploaded
> (https://youtu.be/LD6vAt8Q9DQ). Blocked on: real JetBrains/Junie usage record
> (TODOs below). Do not submit until filled.
> Note: earlier draft claimed WebStorm/Junie use — removed, not verified.

## Project name
Sky Defender: Booth Rush

## Tagline (one line)
A 60-second sky-defense booth game: catch the shards, dodge the glitches, chase the combo.

## Inspiration
Event booths need a game a fan can understand in 3 seconds and finish in a minute —
no tutorial, no install, no queue-killing rounds. Sky Defender turns "defend the sky"
into one-thumb play: move the ship, catch falling data shards, dodge glitch blocks,
and walk away with an instant rank to screenshot. Built for booth reality: instant
start, 60-second rounds, a screen that is never static between players.

## What it does
- Move your sky ship (←/→, A/D, or drag/touch) to catch data shards 💎 (+10) and
  rare golden shards ⭐ (+50); dodge glitch blocks 🟥 (−25, breaks combo, lose 1 of 3 lives).
- Combo multiplier up to x4; spawn rate and glitch chance ramp up across the minute.
- Booth-ready: idle attract mode auto-plays a demo between players; pause (P/button,
  auto-pause when tab hidden); fullscreen booth display (F/button); M mute;
  Space/Enter start; R instant restart for queue turnover.
- Instant feedback: floating +points popups, COMBO x2/x3/x4 milestone banner, screen
  shake + phone vibration on glitch hits, last-10-seconds countdown (red timer + tick),
  🏆 new-booth-record celebration, red LAST LIFE warning on the final heart.
- End screen: rank (Cadet → Sky Legend), Grade S/A/B/C/D, PERFECT RUN tag, caught/
  missed/dodged counts, accuracy, points-to-next-rank, copyable score line. Local
  top-10 booth leaderboard (localStorage), best score pinned in the HUD.

## How we built it
Vanilla JavaScript + Canvas, zero dependencies, no build step — runs from a static
page on any booth hardware. Game rules live in a pure `logic.js` module separated
from rendering, so scoring, combo, lives, difficulty ramp and ranks are unit-tested
headlessly (`node test.mjs` → `SELFTEST OK`, simulated good run 3210 = Sky Legend).
Sound is WebAudio-generated (no audio files); artwork is emoji sprites only —
original name and assets, no team logos or IP.

## JetBrains / Junie usage
TODO — REAL RECORD REQUIRED BEFORE SUBMITTING. JetBrains codes redeemed 2026-12-15
(All Products Pack + AI Ultimate), but no verified IDE/Junie session record exists
yet. Before submitting: open the project in a JetBrains IDE (e.g. WebStorm), use
Junie/AI Assistant for a real task (refactor, test generation, or a feature), then
replace this section with IDE + version, what Junie was asked, what it produced,
what was kept/changed, plus screenshots. Do not claim usage that did not happen.
Draft story skeleton: `AI-WORKFLOW.md`.

## Challenges we ran into
Balancing a 60-second difficulty curve so first-timers survive but pros chase x4
combos. Simulated runs in the test suite exposed score inflation; spawn/glitch
rates and rank thresholds were retuned from simulation data, not guesswork. Booth
constraints drove the rest: one-hand touch, readable HUD at a distance, auto-pause
on interruptions, attract mode so the screen never sits idle.

## Accomplishments we're proud of
A complete booth loop in two small files: attract → play → rank → leaderboard →
instant restart. Deterministic, unit-tested game logic with a simulated-run
benchmark, and a score line detailed enough (accuracy, pace, rates) to settle
booth bragging rights.

## What we learned
TODO — fill after the real JetBrains/Junie session (what the AI workflow actually
changed). Game-design lesson already earned: for a 60-second game, tuning from
simulated runs beats playtest vibes; rank thresholds need data.

## What's next
Online leaderboard + big-screen score wall, daily seeded runs so every visitor
plays the same sky, two-player versus mode on one screen.

## Built with
JavaScript, HTML5 Canvas, WebAudio, localStorage
TODO add JetBrains IDE / Junie only after real use.

## Try it out
https://jamorantai.github.io/sky-defender-booth-rush/
Repo: https://github.com/JamorantAi/sky-defender-booth-rush

## Video
https://youtu.be/LD6vAt8Q9DQ (72s, public, verified playable 2026-12-17)
