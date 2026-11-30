import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeArchitecturalMetrics,
  perspectiveEdgeY,
  resolveHeroViewportMode,
} from './heroArchitecture';

test('resolveHeroViewportMode classifies desktop, tablet, and mobile breakpoints', () => {
  assert.equal(resolveHeroViewportMode(390), 'mobile');
  assert.equal(resolveHeroViewportMode(767), 'mobile');
  assert.equal(resolveHeroViewportMode(768), 'tablet');
  assert.equal(resolveHeroViewportMode(1024), 'tablet');
  assert.equal(resolveHeroViewportMode(1120), 'desktop');
  assert.equal(resolveHeroViewportMode(1440), 'desktop');
});

test('computeArchitecturalMetrics maintains non-overlapping left-to-right spatial hierarchy', () => {
  for (const [w, h] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    const m = computeArchitecturalMetrics(w, h);
    assert.ok(m.bayLeftX < m.midWallX, `bayLeftX < midWallX for ${w}x${h}`);
    assert.ok(m.midWallX < m.apertureX, `midWallX < apertureX for ${w}x${h}`);
    assert.ok(m.apertureX < m.monolithX, `apertureX < monolithX for ${w}x${h}`);
    assert.ok(m.monolithX < m.width, `monolithX < width for ${w}x${h}`);
    assert.ok(m.horizonY > m.apertureTop && m.horizonY < m.height);
  }
});

test('desktop and tablet layouts keep primary headline corridor clear of primary aperture light shaft', () => {
  const desktop = computeArchitecturalMetrics(1440, 900);
  assert.ok(desktop.apertureX >= desktop.width * 0.72);
  assert.ok(desktop.bayLeftX >= desktop.width * 0.42);

  const tablet = computeArchitecturalMetrics(768, 1024);
  assert.ok(tablet.apertureX >= tablet.width * 0.8);

  const mobile = computeArchitecturalMetrics(390, 844);
  assert.ok(mobile.apertureX >= mobile.width * 0.86);
});

test('perspectiveEdgeY converges smoothly toward vanishingY near vanishingX', () => {
  const vx = 800;
  const vy = 380;
  const yOuter = perspectiveEdgeY(1050, 1050, 90, vx, vy, 0.35);
  const yInner = perspectiveEdgeY(860, 1050, 90, vx, vy, 0.35);
  assert.equal(yOuter, 90);
  assert.ok(yInner > yOuter && yInner < vy, 'receding top edge slopes down toward horizon/vanishingY');
});
