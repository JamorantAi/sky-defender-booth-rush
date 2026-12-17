# Best AI-Powered Workflow Story — real Junie session record

## Real JetBrains Junie session (2026-12-17)
- Tool: **JetBrains Junie CLI 26.12.2**, run on a Linux cloud host against this
  project directory. JetBrains account: All Products Pack + AI Ultimate
  redeemed 2026-12-15 (no card bound).
- Exact prompt given to Junie:

> Review logic.js and test.mjs in this project for correctness edge cases an
> unattended booth demo could hit (bad inputs, boundary values, state after
> game over). Fix the single highest-value issue you find, add a regression
> test for it in test.mjs, and run `node test.mjs` to prove everything still
> passes. Do not change scoring values, rank thresholds, or the UI in
> index.html. Summarize: what you found, what you changed, and the test result.

## What Junie found and changed
Junie found that `catchItem` / `missItem` in `logic.js` treated inherited
object properties and non-string item types as valid items. Inputs such as
`constructor`, `toString`, `__proto__`, `null`, or a `Symbol` could be
misread as real item types and corrupt game state — exactly the kind of
bad-input edge case an unattended booth demo must survive.

Fix kept in full: both handlers now validate
`typeof type === 'string'` and
`Object.prototype.hasOwnProperty.call(TYPES, type)` before touching state,
and ignore anything else (including events after game over).

Junie also added regression tests in `test.mjs`:
- invalid inputs (`constructor`, `toString`, `__proto__`, `null`,
  `undefined`, `123`, `Symbol('shard')`, `['shard']`, `{}`) must return the
  original state unchanged for both `catchItem` and `missItem`;
- events after game over must not change the final state.

## Verification (independent)
- Junie ran `node test.mjs`: simulated good run **3210 Sky Legend**,
  `SELFTEST OK`, `ROBUSTNESS OK`.
- Muse independently re-ran `node test.mjs` after the session with the same
  result, reviewed the diff, and **kept all of Junie's changes — nothing was
  rejected or reworked**. Scoring values, rank thresholds, and the UI in
  `index.html` were not changed, as instructed.

## What AI did earlier (non-JetBrains)
- AI-assisted development of the game and pure `logic.js` module.
- AI-generated test simulations (simulated good run = 3210, Sky Legend) exposed
  score inflation; rank thresholds were retuned from data, not guesswork.
- AI helped draft Devpost copy; all feature claims verified against the running
  game and `node test.mjs`.

## Lesson
The valuable part was not code generation speed — it was an adversarial
review pass. A human playtest would never feed `__proto__` into a catch
handler; Junie, asked specifically about unattended-demo edge cases, went
straight for inherited-property and non-string inputs, fixed the guard in
both handlers, and locked it in with regression tests. Constraining the
task ("single highest-value issue", "do not change scoring/rank/UI") kept
the change small, reviewable, and safe to keep whole.
