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

export function validateContactForm(fields: ContactFormFields): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormFields, string>> = {};
  const trimmedName = fields.name.trim();
  const trimmedEmail = fields.email.trim();
  const trimmedMessage = fields.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please share a brief note of at least 12 characters.';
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
