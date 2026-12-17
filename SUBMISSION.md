# Devpost submission draft — Sky Defender: Booth Rush

Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3 (Event Mini Game)
Deadline: Jan 12, 2027, 11:00 am PT (Beijing Jan 13, 2027 03:00)

> Status 2026-12-17: draft ready, public repo + Pages live, demo video uploaded
> (https://youtu.be/LD6vAt8Q9DQ), real Junie CLI session recorded
> (AI-WORKFLOW.md). Ready for Devpost submission; editable until deadline.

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
Tooling Explanation — **JetBrains Junie CLI 26.12.2**, real session on
2026-12-17 against this project (JetBrains All Products Pack + AI Ultimate
redeemed 2026-12-15). Exact prompt: "Review logic.js and test.mjs in this
project for correctness edge cases an unattended booth demo could hit (bad
inputs, boundary values, state after game over). Fix the single
highest-value issue you find, add a regression test for it in test.mjs, and
run `node test.mjs` to prove everything still passes. Do not change scoring
values, rank thresholds, or the UI in index.html."

What Junie produced: it found `catchItem`/`missItem` treated inherited
object properties and non-string types (`constructor`, `toString`,
`__proto__`, `null`, `Symbol`) as valid items, which could corrupt state.
It guarded both handlers with `typeof type === 'string'` +
`Object.prototype.hasOwnProperty.call(TYPES, type)`, added invalid-input
and after-game-over regression tests to `test.mjs`, and verified
`node test.mjs` → simulated good run 3210 Sky Legend, SELFTEST OK,
ROBUSTNESS OK. We independently re-ran the tests, reviewed the diff, and
kept all of Junie's changes — nothing rejected. Scoring, ranks and UI were
untouched, as instructed. Full record: `AI-WORKFLOW.md` in the repo.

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
From the real Junie session: the highest-value AI pass was adversarial, not
generative. Asked about unattended-booth edge cases, Junie attacked inputs
no playtester would try — inherited properties and non-string item types —
found a state-corruption bug, fixed it in both handlers, and locked it in
with regression tests. Constraining the task to one issue and forbidding
scoring/rank/UI changes made the result small enough to verify and keep
whole. Game-design lesson also earned: for a 60-second game, tuning from
simulated runs beats playtest vibes; rank thresholds need data.

## What's next
Online leaderboard + big-screen score wall, daily seeded runs so every visitor
plays the same sky, two-player versus mode on one screen.

## Built with
JavaScript, HTML5 Canvas, WebAudio, localStorage, JetBrains Junie CLI

## Try it out
https://jamorantai.github.io/sky-defender-booth-rush/
Repo: https://github.com/JamorantAi/sky-defender-booth-rush

## Video
https://youtu.be/LD6vAt8Q9DQ (72s, public, verified playable 2026-12-17)
