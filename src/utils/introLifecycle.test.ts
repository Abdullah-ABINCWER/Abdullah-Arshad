import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getNextIntroStage,
  INTRO_STAGE_TIMINGS_MS,
  IntroStage,
  resolveInitialIntroStage,
} from './introLifecycle';

test('resolveInitialIntroStage always returns 1 on normal document loads (no storage suppression)', () => {
  assert.equal(resolveInitialIntroStage({}), 1);
  assert.equal(resolveInitialIntroStage({ search: '', reducedMotion: false }), 1);
  // Repeated calls simulate repeated full document refreshes
  assert.equal(resolveInitialIntroStage({ search: '?preview=1', reducedMotion: false }), 1);
});

test('resolveInitialIntroStage respects autostart=1 and prefers-reduced-motion', () => {
  assert.equal(resolveInitialIntroStage({ search: '?autostart=1', reducedMotion: false }), 'done');
  assert.equal(resolveInitialIntroStage({ search: '', reducedMotion: true }), 'done');
});

test('getNextIntroStage progresses deterministically through stages 1..5 to done', () => {
  let stage: IntroStage = 1;
  const visited: IntroStage[] = [stage];

  for (let i = 0; i < 6; i++) {
    stage = getNextIntroStage(stage);
    visited.push(stage);
  }

  assert.deepEqual(visited, [1, 2, 3, 4, 5, 'done', 'done']);
  const totalMs =
    INTRO_STAGE_TIMINGS_MS[1] +
    INTRO_STAGE_TIMINGS_MS[2] +
    INTRO_STAGE_TIMINGS_MS[3] +
    INTRO_STAGE_TIMINGS_MS[4] +
    INTRO_STAGE_TIMINGS_MS[5];
  assert.ok(totalMs > 2000 && totalMs < 6000);
});
