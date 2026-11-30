export interface ParsedRoute {
  base: string;
  param?: string;
  full: string;
}

const ROUTE_ALIASES: Record<string, string> = {
  '/projects': '/roblox',
  '/experiments': '/creative-lab',
  '/games': '/game-vault',
  '/journal': '/about',
};

export function resolveStartupRoute(): ParsedRoute {
  return { base: '/', full: '/' };
}

export function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { base: '/', full: '/' };
  }

  const rawBase = `/${segments[0].toLowerCase()}`;
  const base = ROUTE_ALIASES[rawBase] ?? rawBase;

  if (segments.length === 1) {
    return { base, full: base };
  }

  const param = segments.slice(1).join('/');
  return {
    base,
    param,
    full: `${base}/${param}`,
  };
}

export interface ContactFormFields {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormFields, string>>;
}

export const MIN_CONTACT_MESSAGE_LENGTH = 12;
export const MAX_CONTACT_MESSAGE_LENGTH = 2500;
export const MAX_CONTACT_NAME_LENGTH = 100;

export function validateContactForm(fields: ContactFormFields): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormFields, string>> = {};
  const trimmedName = fields.name.trim();
  const trimmedEmail = fields.email.trim();
  const trimmedMessage = fields.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  } else if (trimmedName.length > MAX_CONTACT_NAME_LENGTH) {
    errors.name = `Please keep your name under ${MAX_CONTACT_NAME_LENGTH} characters.`;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail) || trimmedEmail.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < MIN_CONTACT_MESSAGE_LENGTH) {
    errors.message = 'Please share a brief note of at least 12 characters.';
  } else if (trimmedMessage.length > MAX_CONTACT_MESSAGE_LENGTH) {
    errors.message = `Please keep your message under ${MAX_CONTACT_MESSAGE_LENGTH} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface CyclotronPhysicsReadout {
  cyclotronFreqMHz: number;
  maxKineticEnergyMeV: number;
  orbitalPeriodNs: number;
}

/**
 * Computes illustrative proton cyclotron parameters in a uniform magnetic field B (Tesla)
 * at a nominal extraction radius (meters) using classical Lorentz kinematics.
 */
export function computeCyclotronMetrics(
  magneticFieldTesla: number,
  extractionRadiusMeters = 0.28
): CyclotronPhysicsReadout {
  const q = 1.602176634e-19;
  const m = 1.672621923e-27;
  const b = Math.max(0.1, magneticFieldTesla);
  const r = Math.max(0.05, extractionRadiusMeters);

  const freqHz = (q * b) / (2 * Math.PI * m);
  const velocity = (q * b * r) / m;
  const energyJoules = 0.5 * m * velocity * velocity;
  const energyMeV = energyJoules / (q * 1e6);
  const periodNs = 1e9 / freqHz;

  return {
    cyclotronFreqMHz: Number((freqHz / 1e6).toFixed(2)),
    maxKineticEnergyMeV: Number(energyMeV.toFixed(2)),
    orbitalPeriodNs: Number(periodNs.toFixed(1)),
  };
}

export function filterVaultEntries<T extends { category: string }>(
  items: T[],
  category: string
): T[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

const ROUTE_ORDER: Record<string, number> = {
  '/': 0,
  '/roblox': 1,
  '/innovation': 2,
  '/game-vault': 3,
  '/creative-lab': 4,
  '/about': 5,
  '/contact': 6,
};

/**
 * Returns 1 for forward/drill-in navigation and -1 for backward/drill-out navigation
 * so page transitions align cleanly with the site's 01 -> 06 spatial index.
 */
export function getRouteTransitionDirection(
  prevRoute: ParsedRoute,
  nextRoute: ParsedRoute
): 1 | -1 {
  if (prevRoute.base === nextRoute.base) {
    if (!prevRoute.param && nextRoute.param) return 1;
    if (prevRoute.param && !nextRoute.param) return -1;
    return 1;
  }
  const prevIdx = ROUTE_ORDER[prevRoute.base] ?? 0;
  const nextIdx = ROUTE_ORDER[nextRoute.base] ?? 0;
  return nextIdx >= prevIdx ? 1 : -1;
}
