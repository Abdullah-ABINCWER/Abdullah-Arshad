export type HeroViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface ArchitecturalMetrics {
  mode: HeroViewportMode;
  width: number;
  height: number;
  vanishingX: number;
  vanishingY: number;
  horizonY: number;
  apertureX: number;
  apertureWidth: number;
  apertureTop: number;
  apertureBottom: number;
  monolithX: number;
  bayLeftX: number;
  bayTopY: number;
  midWallX: number;
  midWallTopY: number;
  finCount: number;
}

export function resolveHeroViewportMode(width: number): HeroViewportMode {
  if (width < 768) return 'mobile';
  if (width < 1120) return 'tablet';
  return 'desktop';
}

/**
 * Computes a Y coordinate along a 1-point perspective plane converging toward (vx, vy)
 * given a horizontal screen coordinate x and an anchor point (anchorX, anchorY).
 */
export function perspectiveEdgeY(
  x: number,
  anchorX: number,
  anchorY: number,
  vanishingX: number,
  vanishingY: number,
  depthScale = 1
): number {
  const dxAnchor = anchorX - vanishingX;
  if (Math.abs(dxAnchor) < 1) return anchorY;
  const ratio = (x - vanishingX) / dxAnchor;
  const clampedRatio = Math.max(0.05, ratio);
  return vanishingY + (anchorY - vanishingY) * (1 + (clampedRatio - 1) * depthScale);
}

export function computeArchitecturalMetrics(
  width: number,
  height: number
): ArchitecturalMetrics {
  const safeW = Math.max(320, width);
  const safeH = Math.max(480, height);
  const mode = resolveHeroViewportMode(safeW);

  if (mode === 'mobile') {
    const horizonY = Math.round(safeH * 0.79);
    const apertureX = Math.round(safeW * 0.885);
    const apertureWidth = 10;
    return {
      mode,
      width: safeW,
      height: safeH,
      vanishingX: Math.round(safeW * 0.66),
      vanishingY: Math.round(safeH * 0.36),
      horizonY,
      apertureX,
      apertureWidth,
      apertureTop: Math.round(safeH * 0.085),
      apertureBottom: horizonY,
      monolithX: apertureX + apertureWidth,
      bayLeftX: Math.round(safeW * 0.62),
      bayTopY: Math.round(safeH * 0.145),
      midWallX: Math.round(safeW * 0.755),
      midWallTopY: Math.round(safeH * 0.11),
      finCount: 3,
    };
  }

  if (mode === 'tablet') {
    const horizonY = Math.round(safeH * 0.77);
    const apertureX = Math.round(safeW * 0.835);
    const apertureWidth = 16;
    return {
      mode,
      width: safeW,
      height: safeH,
      vanishingX: Math.round(safeW * 0.62),
      vanishingY: Math.round(safeH * 0.42),
      horizonY,
      apertureX,
      apertureWidth,
      apertureTop: Math.round(safeH * 0.08),
      apertureBottom: horizonY,
      monolithX: apertureX + apertureWidth,
      bayLeftX: Math.round(safeW * 0.56),
      bayTopY: Math.round(safeH * 0.14),
      midWallX: Math.round(safeW * 0.69),
      midWallTopY: Math.round(safeH * 0.1),
      finCount: 4,
    };
  }

  // Desktop 1440px+ full architectural pavilion composition
  const horizonY = Math.round(safeH * 0.755);
  const apertureX = Math.round(safeW * 0.745);
  const apertureWidth = 24;
  return {
    mode,
    width: safeW,
    height: safeH,
    vanishingX: Math.round(safeW * 0.56),
    vanishingY: Math.round(safeH * 0.43),
    horizonY,
    apertureX,
    apertureWidth,
    apertureTop: Math.round(safeH * 0.075),
    apertureBottom: horizonY,
    monolithX: apertureX + apertureWidth,
    bayLeftX: Math.round(safeW * 0.44),
    bayTopY: Math.round(safeH * 0.14),
    midWallX: Math.round(safeW * 0.575),
    midWallTopY: Math.round(safeH * 0.095),
    finCount: 5,
  };
}
