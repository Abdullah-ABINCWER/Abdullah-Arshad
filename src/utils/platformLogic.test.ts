import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeCyclotronMetrics,
  filterVaultEntries,
  getRouteTransitionDirection,
  parseHashRoute,
  resolveStartupRoute,
  validateContactForm,
} from './platformLogic.ts';

test('resolveStartupRoute always returns HOME destination', () => {
  assert.deepEqual(resolveStartupRoute(), { base: '/', full: '/' });
});

test('parseHashRoute normalizes V3 routes and maps legacy routes cleanly', () => {
  assert.deepEqual(parseHashRoute(''), { base: '/', full: '/' });
  assert.deepEqual(parseHashRoute('#/roblox'), { base: '/roblox', full: '/roblox' });
  assert.deepEqual(parseHashRoute('#/game-vault/tactical-fps'), {
    base: '/game-vault',
    param: 'tactical-fps',
    full: '/game-vault/tactical-fps',
  });
  assert.deepEqual(parseHashRoute('#/projects'), { base: '/roblox', full: '/roblox' });
  assert.deepEqual(parseHashRoute('#/experiments'), {
    base: '/creative-lab',
    full: '/creative-lab',
  });
  assert.deepEqual(parseHashRoute('#/games'), { base: '/game-vault', full: '/game-vault' });
});

test('validateContactForm rejects empty or malformed fields and passes valid drafts', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    topic: 'General',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Abdullah Reader',
    email: 'reader@example.com',
    topic: 'Roblox Systems',
    message: 'Interested in collaborating on a game systems prototype.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const tooLong = validateContactForm({
    name: 'Abdullah Reader',
    email: 'reader@example.com',
    topic: 'Roblox Systems',
    message: 'x'.repeat(2501),
  });
  assert.equal(tooLong.valid, false);
  assert.ok(tooLong.errors.message);
});

test('computeCyclotronMetrics scales frequency linearly with magnetic field B', () => {
  const lowB = computeCyclotronMetrics(1.0);
  const highB = computeCyclotronMetrics(2.0);

  assert.ok(lowB.cyclotronFreqMHz > 14 && lowB.cyclotronFreqMHz < 16);
  assert.ok(Math.abs(highB.cyclotronFreqMHz - lowB.cyclotronFreqMHz * 2) < 0.05);
  assert.ok(highB.maxKineticEnergyMeV > lowB.maxKineticEnergyMeV * 3.9);
});

test('filterVaultEntries filters by category accurately', () => {
  const sample = [
    { slug: 'a', category: 'Browser Playable' },
    { slug: 'b', category: 'Roblox Experiences' },
  ];

  assert.equal(filterVaultEntries(sample, 'All').length, 2);
  assert.equal(filterVaultEntries(sample, 'Browser Playable').length, 1);
  assert.equal(filterVaultEntries(sample, 'Roblox Experiences')[0].slug, 'b');
});

test('getRouteTransitionDirection reflects spatial order and drill-in depth', () => {
  const home = parseHashRoute('#/');
  const roblox = parseHashRoute('#/roblox');
  const robloxSlug = parseHashRoute('#/roblox/tactical-fps');
  const lab = parseHashRoute('#/creative-lab');

  assert.equal(getRouteTransitionDirection(home, roblox), 1);
  assert.equal(getRouteTransitionDirection(lab, roblox), -1);
  assert.equal(getRouteTransitionDirection(roblox, robloxSlug), 1);
  assert.equal(getRouteTransitionDirection(robloxSlug, roblox), -1);
});
