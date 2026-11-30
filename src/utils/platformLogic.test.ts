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

test('resolveImagePresentation selects contain for logos/diagrams/screenshots and tuned cover positions for photos', async () => {
  const { MEDIA_ASSETS, resolveImagePresentation } = await import('../data/mediaAssets.ts');

  assert.equal(resolveImagePresentation(MEDIA_ASSETS.robloxLogo).fit, 'contain');
  assert.equal(resolveImagePresentation(MEDIA_ASSETS.robloxSectionLogo).fit, 'contain');
  assert.equal(resolveImagePresentation(MEDIA_ASSETS.vscodeLogo).fit, 'contain');
  assert.equal(resolveImagePresentation(MEDIA_ASSETS.vfxLogo).fit, 'contain');
  assert.equal(resolveImagePresentation(MEDIA_ASSETS.aaLogoArtwork).fit, 'contain');
  assert.equal(resolveImagePresentation('v4_tactical_arena_1795799827390.jpg').fit, 'contain');
  assert.equal(resolveImagePresentation('interest_game_world_1795787623002.jpg').fit, 'contain');

  const cyclotron = resolveImagePresentation(MEDIA_ASSETS.cyclotronPhoto);
  assert.equal(cyclotron.fit, 'cover');
  assert.match(cyclotron.positionClassName, /object-\[50%_36%\]/);

  const portrait = resolveImagePresentation(MEDIA_ASSETS.coastalPortrait);
  assert.equal(portrait.fit, 'cover');
  assert.equal(portrait.aspectClassName, 'aspect-[2/3]');
  assert.match(portrait.positionClassName, /object-\[50%_68%\]/);
});

test('Tactical FPS removes In Development status everywhere while preserving other projects statuses', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const vaultSrc = fs.readFileSync(path.resolve('src/data/gameVault.ts'), 'utf8');
  const robloxSrc = fs.readFileSync(path.resolve('src/data/roblox.ts'), 'utf8');
  const siteSrc = fs.readFileSync(path.resolve('src/data/siteContent.ts'), 'utf8');
  const robloxPageSrc = fs.readFileSync(path.resolve('src/pages/RobloxPage.tsx'), 'utf8');

  assert.doesNotMatch(robloxSrc, /status:\s*'In Development'/);
  assert.doesNotMatch(robloxPageSrc, /In Development/);
  assert.doesNotMatch(siteSrc, /status:\s*'In Development'/);
  assert.doesNotMatch(vaultSrc, /status:\s*'In Development'/);
  assert.doesNotMatch(vaultSrc, /dateLabel:\s*'In Development'/);

  assert.match(vaultSrc, /status:\s*'Coming Soon'/);
  assert.match(vaultSrc, /status:\s*'Archived Concept'/);
  assert.match(robloxSrc, /status:\s*'Archived Concept'/);
  assert.match(siteSrc, /status:\s*'Technical System Showcase'/);
  assert.match(robloxSrc, /Section B · Technical System Showcase/);
});
