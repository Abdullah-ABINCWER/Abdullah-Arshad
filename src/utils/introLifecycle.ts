export type IntroStage = 1 | 2 | 3 | 4 | 5 | 'done';

export interface IntroBootOptions {
  search?: string;
  reducedMotion?: boolean;
}

export const INTRO_STAGE_TIMINGS_MS: Record<Exclude<IntroStage, 'done'>, number> = {
  1: 520,
  2: 780,
  3: 920,
  4: 1350,
  5: 560,
};

/**
 * Determines the opening sequence start state on document boot.
 * Intentionally avoids localStorage/sessionStorage so every fresh browser load
 * or preview toolbar refresh replays the opening sequence cleanly from Stage 1.
 */
export function resolveInitialIntroStage(options: IntroBootOptions = {}): IntroStage {
  if (options.reducedMotion) {
    return 'done';
  }
  if (options.search) {
    try {
      const params = new URLSearchParams(options.search);
      if (params.get('autostart') === '1') {
        return 'done';
      }
    } catch {
      // Ignore malformed query strings and play normally
    }
  }
  return 1;
}

export function getNextIntroStage(stage: IntroStage): IntroStage {
  switch (stage) {
    case 1:
      return 2;
    case 2:
      return 3;
    case 3:
      return 4;
    case 4:
      return 5;
    case 5:
    case 'done':
    default:
      return 'done';
  }
}
