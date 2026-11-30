import { MEDIA_ASSETS } from './mediaAssets';

export const INNOVATION_CONTENT = {
  eyebrow: '03 · Innovation & Science',
  title: 'CURIOSITY INTO ENGINEERING.',
  subtitle:
    'Exploring electromagnetism, cyclotron resonance, quantum principles, and safe low-voltage educational demonstrator design.',
  heroImage: MEDIA_ASSETS.cyclotronPhoto,
  heroImageAlt:
    'Historical laboratory photograph of researchers standing beside an electromagnetic cyclotron apparatus',
  heroCaption:
    'Reference archive — Early electromagnetic cyclotron illustrating magnetic pole geometry and chamber scale.',

  physicsSection: {
    eyebrow: 'Section A · Physics & Inquiry',
    heading: 'Fundamental Principles Explored',
    intro:
      'Tracing how fundamental laws of electromagnetism, motion, and energy scale from symbolic equations into engineering demonstrators.',
    topics: [
      {
        index: '01',
        title: 'Electromagnetism',
        formula: 'F = q(E + v × B)',
        detail: 'How electric fields accelerate charge across gaps while perpendicular magnetic fields bend particle paths.',
      },
      {
        index: '02',
        title: 'Cyclotrons',
        formula: 'f = qB / (2πm)',
        detail: 'Synchronizing alternating potential across two semicircular dees with steady classical cyclotron frequency.',
      },
      {
        index: '03',
        title: 'Magnetic Fields',
        formula: '∇ · B = 0',
        detail: 'Containment across opposing iron yokes, flux density, and gap uniformity.',
      },
      {
        index: '04',
        title: 'Physics & Orbital Motion',
        formula: 'r = mv / (qB)',
        detail: 'Why spiral radius expands cleanly with speed while classical rotation period remains constant.',
      },
      {
        index: '05',
        title: 'Quantum Concepts',
        formula: 'E = hν · ΔxΔp ≥ ℏ/2',
        detail: 'Investigating discrete quantum states, wave-particle behavior, and limits of classical intuition.',
      },
      {
        index: '06',
        title: 'Engineering & Calculations',
        formula: 'E_k = ½ mv²',
        detail: 'Checking orders of magnitude, dimensional consistency, and apparatus constraints quantitatively.',
      },
      {
        index: '07',
        title: 'Scientific Experiments',
        formula: 'Theory → Safe Model',
        detail: 'Designing low-voltage demonstrators and numerical models carefully bounded by safety and physics.',
      },
    ],
  },

  cyclotronFeature: {
    eyebrow: 'Section B · Cyclotron Exhibition Study',
    heading: 'EXPLORING THE CYCLOTRON',
    description:
      'An ongoing investigation of cyclotron resonance, magnetic deflection, and electromagnetic engineering — pairing mathematical study with a safe, low-voltage educational demonstrator concept.',
    honestyNoticeTitle: 'Important Distinction: Low-Voltage Demonstrator vs. Real Particle Accelerator',
    honestyNoticeBody:
      'True scientific cyclotrons rely on deep vacuum chambers, high-power RF oscillators, and intense magnetic yokes to accelerate subatomic ions to megaelectronvolt energies. Any physical apparatus studied here is strictly a safe, low-voltage educational demonstrator illustrating circular timing and electromagnetic switching visually — never claiming real ion acceleration.',
    researchAreas: [
      {
        number: '01',
        title: 'Cyclotron Theory',
        summary:
          'Studying how repeated low-voltage kicks across a central gap accumulate kinetic energy step-by-step instead of requiring one extreme static potential.',
      },
      {
        number: '02',
        title: 'Magnetic Deflection',
        summary:
          'Examining why a uniform magnetic field exerts force perpendicular to velocity, curving motion cleanly without changing instantaneous speed.',
      },
      {
        number: '03',
        title: 'Electromagnetic Timing',
        summary:
          'Connecting coil current, switching polarity, and synchronization phase between alternating electric fields and trajectory radius.',
      },
      {
        number: '04',
        title: 'Low-Voltage Demonstrator Design',
        summary:
          'Scoping an insulated, tabletop educational demonstrator focused purely on visible electromagnetic timing principles and safe operation.',
      },
      {
        number: '05',
        title: 'Mathematical Checks',
        summary:
          'Calculating classical proton cyclotron frequency, period, and extraction kinetic energy scaling as field strength B changes.',
      },
      {
        number: '06',
        title: 'Live Trajectory Simulation',
        summary:
          'Adjust magnetic flux (B) and dee-gap drive interactively below to observe spiral expansion and real-time classical readouts.',
      },
    ],
  },

  otherInterests: {
    eyebrow: 'Section C · Broader Scientific Inquiry',
    heading: 'Engineering & Mathematical Thinking',
    intro:
      'Connecting physics equations to structural constraints and interactive simulation tools.',
    pillars: [
      {
        index: 'A',
        title: 'Electromagnetism & Fields',
        detail: 'Understanding field superposition, flux geometry, and Maxwell relationships visually.',
      },
      {
        index: 'B',
        title: 'Engineering Constraints',
        detail: 'Translating big ideas into realistic dimensions, heat/power limits, and safe test builds.',
      },
      {
        index: 'C',
        title: 'Mathematical Problem-Solving',
        detail: 'Validating hypotheses with vectors, calculus intuition, and unit sanity checks.',
      },
      {
        index: 'D',
        title: 'Interactive Simulation',
        detail: 'Using software canvases to test how parameters alter behavior before touching hardware.',
      },
    ],
    editableObservationSlot: {
      title: 'Low-Voltage Coil Timing Schematic',
      caption:
        'Educational demonstrator concept — illustrating alternating coil polarity and safe low-voltage switching principles.',
      src: '',
    },
  },
};
