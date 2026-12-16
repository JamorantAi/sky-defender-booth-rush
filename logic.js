// Sky Defender: Booth Rush - pure game logic (testable, no DOM)
export const GAME_SECONDS = 60;
export const TYPES = {
  shard:  { score: 10,  label: 'Data Shard' },
  golden: { score: 50,  label: 'Golden Shard' },
  glitch: { score: -25, label: 'Glitch Block' },
};

export function createState() {
  return { score: 0, combo: 0, bestCombo: 0, lives: 3, caught: 0, golden: 0, missed: 0, dodged: 0, timeLeft: GAME_SECONDS, over: false };
}

// Multiplier grows every 5 combo, capped x4
export function multiplier(combo) { return Math.min(4, 1 + Math.floor(combo / 5)); }

export function catchItem(state, type) {
  if (state.over || !TYPES[type]) return state; // ignore unknown item types
  if (type === 'glitch') {
    state.score = Math.max(0, state.score + TYPES.glitch.score);
    state.combo = 0; state.lives -= 1;
    if (state.lives <= 0) state.over = true;
  } else {
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.score += TYPES[type].score * multiplier(state.combo);
    state.caught += 1;
    if (type === 'golden') state.golden += 1;
  }
  return state;
}

export function missItem(state, type) {
  if (state.over || !TYPES[type]) return state;
  if (type === 'glitch') { state.dodged += 1; return state; } // dodging glitch is good, count it
  state.missed += 1; state.combo = 0;
  return state;
}

export function tick(state, dt) {
  if (state.over) return state;
  const step = Number.isFinite(dt) ? Math.max(0, dt) : 0; // negative/NaN dt must not rewind the clock
  state.timeLeft = Math.max(0, state.timeLeft - step);
  if (state.timeLeft <= 0) state.over = true;
  return state;
}

// Spawn interval shrinks as time runs out (difficulty ramp), floor 0.35s
export function spawnInterval(timeLeft) {
  const t = Math.max(0, Math.min(GAME_SECONDS, Number.isFinite(timeLeft) ? timeLeft : GAME_SECONDS));
  return Math.max(0.35, 0.9 - (GAME_SECONDS - t) * 0.009);
}
// Glitch probability rises from 15% to 35%
export function glitchChance(timeLeft) {
  const t = Math.max(0, Math.min(GAME_SECONDS, Number.isFinite(timeLeft) ? timeLeft : GAME_SECONDS));
  return 0.15 + (GAME_SECONDS - t) / GAME_SECONDS * 0.20;
}
export function pickType(rand, timeLeft) {
  if (rand < glitchChance(timeLeft)) return 'glitch';
  if (rand > 0.93) return 'golden';
  return 'shard';
}
export function rank(score) {
  if (score >= 2500) return 'Sky Legend';
  if (score >= 1500) return 'Booth Champion';
  if (score >= 800) return 'Shard Hunter';
  if (score >= 400) return 'Rookie Pilot';
  return 'Cadet';
}
// Next rank above the current score, for a "one more run" booth nudge.
export function nextRank(score) {
  const tiers = [[400,'Rookie Pilot'],[800,'Shard Hunter'],[1500,'Booth Champion'],[2500,'Sky Legend']];
  for (const [need, name] of tiers) if (score < need) return { name, need: need - score };
  return null; // already Sky Legend
}
// Catch accuracy as a whole percent; no attempts yet counts as 100.
export function accuracy(state) {
  const total = (state.caught||0) + (state.missed||0);
  return total ? Math.round(state.caught / total * 100) : 100;
}
// Letter grade for the end screen / share line, by final score.
export function grade(score) {
  if (score >= 2000) return 'S';
  if (score >= 1200) return 'A';
  if (score >= 700) return 'B';
  if (score >= 350) return 'C';
  return 'D';
}
// Perfect run: caught something, missed nothing, never hit a glitch (all 3 lives left).
export function isPerfect(state) {
  return (state.caught||0) > 0 && !(state.missed||0) && state.lives === 3;
}
// Seconds survived this run (full 60 if the timer ran out).
export function survivedSeconds(state) {
  return Math.max(0, Math.min(GAME_SECONDS, Math.round(GAME_SECONDS - (state.timeLeft ?? GAME_SECONDS))));
}
// Average points earned per catch (combo efficiency readout); 0 before any catch.
export function pointsPerCatch(state) {
  return state.caught ? Math.round(state.score / state.caught) : 0;
}
// Catches per minute of survived time (booth pace readout); 0 before any catch/time.
export function catchesPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.caught && secs ? Math.round(state.caught / secs * 60) : 0;
}
// Share of all catches that came in the best streak (%); 0 before any catch.
export function bestComboRate(state) {
  return state.caught ? Math.round((state.bestCombo||0) / state.caught * 100) : 0;
}
// Golden shards as a share of all catches (%); 0 before any catch.
export function goldenRate(state) {
  return state.caught ? Math.round((state.golden||0) / state.caught * 100) : 0;
}
// Glitch dodge rate (%): dodged vs all glitches met (dodged + hits taken); 0 if none met.
export function dodgeRate(state) {
  const hits = Math.max(0, 3 - (state.lives ?? 3));
  const total = (state.dodged||0) + hits;
  return total ? Math.round((state.dodged||0) / total * 100) : 0;
}
// Scoring pace (points per minute of survived time); 0 before any score/time.
export function pointsPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.score && secs ? Math.round(state.score / secs * 60) : 0;
}
// Miss rate (%): missed shards vs all shard attempts (caught + missed); 0 if none.
export function missRate(state) {
  const total = (state.caught||0) + (state.missed||0);
  return total ? Math.round((state.missed||0) / total * 100) : 0;
}
// Regular shards as a share of all catches (%); 0 before any catch.
export function shardRate(state) {
  return state.caught ? Math.round(Math.max(0, state.caught - (state.golden||0)) / state.caught * 100) : 0;
}
// Glitches dodged per minute of survived time; 0 before any dodge/time.
export function dodgesPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.dodged && secs ? Math.round(state.dodged / secs * 60) : 0;
}
// Shards missed per minute of survived time; 0 before any miss/time.
export function missesPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.missed && secs ? Math.round(state.missed / secs * 60) : 0;
}
// Golden shards caught per minute of survived time; 0 before any golden/time.
export function goldenPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.golden && secs ? Math.round(state.golden / secs * 60) : 0;
}
// Regular shards caught per minute of survived time; 0 before any regular catch/time.
export function regularPerMinute(state) {
  const secs = survivedSeconds(state);
  const regular = Math.max(0, (state.caught||0) - (state.golden||0));
  return regular && secs ? Math.round(regular / secs * 60) : 0;
}
// Shard attempts (caught + missed) per minute of survived time; 0 before any attempt/time.
export function attemptsPerMinute(state) {
  const secs = survivedSeconds(state);
  const attempts = (state.caught||0) + (state.missed||0);
  return attempts && secs ? Math.round(attempts / secs * 60) : 0;
}
// Glitch hits taken per minute of survived time; 0 before any hit/time.
export function hitsPerMinute(state) {
  const secs = survivedSeconds(state);
  const hits = Math.max(0, 3 - (state.lives ?? 3));
  return hits && secs ? Math.round(hits / secs * 60) : 0;
}
// Best combo streak length per minute of survived time; 0 before any combo/time.
export function comboPerMinute(state) {
  const secs = survivedSeconds(state);
  return state.bestCombo && secs ? Math.round(state.bestCombo / secs * 60) : 0;
}
export function shareText(state) {
  const acc = (state.caught||state.missed) ? `, ${accuracy(state)}% accuracy` : '';
  const gold = state.golden ? `, ⭐x${state.golden}` : '';
  const dodged = state.dodged ? `, dodged ${state.dodged} glitches` : '';
  const perfect = isPerfect(state) ? ', PERFECT RUN' : '';
  const survived = state.timeLeft != null && survivedSeconds(state) < GAME_SECONDS ? `, survived ${survivedSeconds(state)}s` : '';
  const ppc = state.caught ? `, ${pointsPerCatch(state)} pts/catch` : '';
  const cpm = catchesPerMinute(state) ? `, ${catchesPerMinute(state)} catches/min` : '';
  const bcr = state.caught && state.bestCombo ? `, best streak ${bestComboRate(state)}% of catches` : '';
  const gr = state.caught && state.golden ? `, ${goldenRate(state)}% golden` : '';
  const dr = state.dodged ? `, ${dodgeRate(state)}% glitch dodge rate` : '';
  const ppm = pointsPerMinute(state) ? `, ${pointsPerMinute(state)} pts/min` : '';
  const mr = state.missed ? `, ${missRate(state)}% miss rate` : '';
  const sr = state.caught && state.golden ? `, ${shardRate(state)}% regular shards` : '';
  const dpm = dodgesPerMinute(state) ? `, ${dodgesPerMinute(state)} dodges/min` : '';
  const mpm = missesPerMinute(state) ? `, ${missesPerMinute(state)} misses/min` : '';
  const gpm = goldenPerMinute(state) ? `, ${goldenPerMinute(state)} golden/min` : '';
  const rpm = regularPerMinute(state) ? `, ${regularPerMinute(state)} regular/min` : '';
  const apm = attemptsPerMinute(state) ? `, ${attemptsPerMinute(state)} attempts/min` : '';
  const hpm = hitsPerMinute(state) ? `, ${hitsPerMinute(state)} glitch hits/min` : '';
  const cbpm = comboPerMinute(state) ? `, ${comboPerMinute(state)} best-combo/min` : '';
  return `I scored ${state.score} in Sky Defender: Booth Rush (Grade ${grade(state.score)}, ${rank(state.score)}, best combo x${state.bestCombo}${acc}${gold}${dodged}${perfect}${survived}${ppc}${cpm}${bcr}${gr}${dr}${ppm}${mr}${sr}${dpm}${mpm}${gpm}${rpm}${apm}${hpm}${cbpm})! Can you beat me at the booth?`;
}
