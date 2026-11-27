import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSymmetricalRightWings,
  buildTreeBranches,
  generateEcosystemScene,
  stepParticles,
} from './particleEcosystem';

test('generateEcosystemScene produces desktop and mobile scaled particle populations', () => {
  const desktop = generateEcosystemScene({ isMobile: false, seed: 42 });
  const mobile = generateEcosystemScene({ isMobile: true, seed: 42 });

  assert.ok(desktop.particles.length > 1500, 'Desktop scene should contain dense multi-layered particles');
  assert.ok(mobile.particles.length < desktop.particles.length * 0.6, 'Mobile scene should be lighter than desktop');

  const layers = new Set(desktop.particles.map((p) => p.layer));
  assert.ok(layers.has('back'));
  assert.ok(layers.has('mid'));
  assert.ok(layers.has('front'));
  assert.ok(layers.has('trunk'));
  assert.ok(layers.has('spore'));
});

test('tree branches and symmetrical right wing contours are non-empty and properly bounded', () => {
  const branches = buildTreeBranches();
  const wings = buildSymmetricalRightWings();

  assert.ok(branches.length >= 10, 'Tree should contain trunk, roots, and branching limbs');
  assert.ok(wings.length >= 15, 'Wings should contain rim, primary, secondary, and cellular veins');

  for (const curve of wings) {
    assert.equal(curve.points.length, 4, 'Each wing curve must have 4 cubic bezier points');
    for (const [x] of curve.points) {
      assert.ok(x > 0, `Right wing curve control point x=${x} must stay on positive half-plane for mirror symmetry`);
    }
  }
});

test('stepParticles preserves organic silhouette and reacts gently to pointer without exploding', () => {
  const scene = generateEcosystemScene({ isMobile: false, seed: 99 });

  for (let frame = 0; frame < 60; frame++) {
    stepParticles(scene.particles, {
      time: frame * 0.016,
      dt: 0.016,
      pointerX: 0.05,
      pointerY: -0.1,
      pointerActive: true,
    });
  }

  for (const p of scene.particles) {
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), 'Particle coordinates must remain finite');
    const dist = Math.hypot(p.x - p.homeX, p.y - p.homeY);
    const maxAllowed = p.layer === 'spore' ? 0.081 : 0.049;
    assert.ok(dist <= maxAllowed, `Particle drifted ${dist} beyond leash ${maxAllowed}`);
  }
});
