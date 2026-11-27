import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGeometricAnchors,
  buildHarmonicTrails,
  generateDigitalField,
  stepDigitalField,
} from './digitalField.ts';

test('generateDigitalField produces deterministic mobile and desktop digital constellations', () => {
  const desktopA = generateDigitalField({ isMobile: false, seed: 1234 });
  const desktopB = generateDigitalField({ isMobile: false, seed: 1234 });
  const mobile = generateDigitalField({ isMobile: true, seed: 1234 });

  assert.equal(desktopA.particles.length, desktopB.particles.length);
  assert.ok(desktopA.particles.length > 1400);
  assert.ok(mobile.particles.length < desktopA.particles.length);
  assert.deepEqual(desktopA.particles[0], desktopB.particles[0]);
});

test('buildHarmonicTrails and buildGeometricAnchors produce bounded geometry', () => {
  const trails = buildHarmonicTrails();
  const anchors = buildGeometricAnchors(false);

  assert.ok(trails.length >= 6);
  assert.ok(anchors.length >= 20);
  for (const trail of trails) {
    assert.equal(trail.points.length, 4);
  }
  for (const anchor of anchors) {
    assert.ok(Math.hypot(anchor.x, anchor.y) <= 0.561);
  }
});

test('stepDigitalField keeps nodes bounded and smoothly responds to cursor deflection', () => {
  const scene = generateDigitalField({ isMobile: false, seed: 42 });
  const target = scene.particles[0];
  const initialX = target.x;

  stepDigitalField(scene.particles, {
    time: 1.5,
    dt: 0.016,
    pointerX: initialX + 0.02,
    pointerY: target.y + 0.02,
    pointerActive: true,
  });

  const delta = Math.hypot(target.x - target.homeX, target.y - target.homeY);
  assert.ok(delta <= 0.09);
  assert.notEqual(target.x, initialX);
});
