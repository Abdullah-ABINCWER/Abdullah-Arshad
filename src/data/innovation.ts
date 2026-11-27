import { MEDIA_ASSETS } from './mediaAssets';

export const INNOVATION_CONTENT = {
  eyebrow: '03 · Innovation & Scientific Exploration',
  title: 'INNOVATION & SCIENTIFIC EXPLORATION',
  subtitle:
    'Understanding the principles behind the world, then exploring what can be built from them.',
  heroImage: MEDIA_ASSETS.cyclotronPhoto,
  heroImageAlt:
    'Historical laboratory photograph of researchers standing beside an electromagnetic cyclotron apparatus',
  heroCaption:
    'Reference study — Early electromagnetic cyclotron architecture illustrating the scale of magnetic poles and vacuum chamber geometry.',

  physicsSection: {
    eyebrow: 'Section A · Physics & First Principles',
    heading: 'Domains of Physical Inquiry',
    intro:
      'Studying how fundamental forces, fields, and mathematical relationships describe motion from subatomic paths to macroscopic engineering.',
    topics: [
      {
        index: '01',
        title: 'Electromagnetism',
        formula: 'F = q(E + v × B)',
        detail: 'How electric fields accelerate charge while orthogonal magnetic fields continuously curve trajectories.',
      },
      {
        index: '02',
        title: 'Magnetic Fields',
        formula: '∇ · B = 0',
        detail: 'Pole geometry, flux containment between opposing iron yokes, and field uniformity across a chamber.',
      },
      {
        index: '03',
        title: 'Motion of Charged Particles',
        formula: 'r = mv / (qB)',
        detail: 'Why orbital radius expands proportionally as momentum increases while angular cadence stays steady classically.',
      },
      {
        index: '04',
        title: 'Cyclotron Principles',
        formula: 'f = qB / (2πm)',
        detail: 'Synchronizing alternating electric potential across hollow D-shaped electrodes with magnetic deflection.',
      },
      {
        index: '05',
        title: 'Quantum Concepts',
        formula: 'E = hν · ΔxΔp ≥ ℏ/2',
        detail: 'Exploring wave-particle duality, discrete energy states, and how classical intuition gives way at small scales.',
      },
      {
        index: '06',
        title: 'Scientific Calculations',
        formula: 'E_k = ½ mv²',
        detail: 'Translating symbolic physics equations into concrete numerical orders of magnitude and unit checks.',
      },
      {
        index: '07',
        title: 'Experimental Physics',
        formula: 'Hypothesis → Model',
        detail: 'Evaluating physical assumptions carefully against constraints, safety margins, and observable behavior.',
      },
    ],
  },

  cyclotronFeature: {
    eyebrow: 'Section B · Featured Research',
    heading: 'EXPLORING THE CYCLOTRON',
    description:
      'An exploration of particle acceleration, magnetic fields and electromagnetic principles, combining theoretical research with a safe, low-voltage experimental demonstrator.',
    honestyNoticeTitle: 'Important Distinction: Low-Voltage Demonstrator vs. Real Particle Accelerator',
    honestyNoticeBody:
      'A real scientific cyclotron uses high vacuum chambers, multi-kilovolt RF oscillators, and intense magnets to accelerate subatomic ions to megaelectronvolt energies. Any physical build explored here is strictly a safe, low-voltage educational demonstrator designed to illustrate electromagnetic switching and circular motion geometry visually — never claiming real particle acceleration.',
    researchAreas: [
      {
        number: '01',
        title: 'Cyclotron Theory',
        summary:
          'Studying Ernest Lawrence’s resonance insight: instead of requiring one massive linear voltage drop, alternating polarity across two semicircular "dees" repeatedly adds energy on every half-turn.',
      },
      {
        number: '02',
        title: 'Magnetic-Field Principles',
        summary:
          'Examining how perpendicular magnetic flux turns linear velocity into circular orbits via the Lorentz force without performing work directly on the particle.',
      },
      {
        number: '03',
        title: 'Electromagnetism',
        summary:
          'Connecting coil current, core geometry, and timed electromagnetic pulses to understand phase synchronization between field switching and motion.',
      },
      {
        number: '04',
        title: 'Experimental Demonstrator Design',
        summary:
          'Planning a low-voltage, classroom-safe tabletop electromagnetic demonstrator architecture focused on clear physical intuition, insulated wiring, and safe observation.',
      },
      {
        number: '05',
        title: 'Calculations and Observations',
        summary:
          'Checking cyclotron resonance frequency, classical radius scaling, and kinetic energy relationships mathematically — keeping notebook slots ready for real observed measurements.',
      },
      {
        number: '06',
        title: 'Cyclotron Simulation',
        summary:
          'Interactive trajectory simulator allowing real-time tuning of magnetic field strength (B) and dee-gap boost alongside live classical proton resonance calculations.',
      },
    ],
  },

  otherInterests: {
    eyebrow: 'Section C · Engineering & Mathematical Curiosity',
    heading: 'Broader Technical Explorations',
    intro:
      'Supporting habits of mind connecting physical theory, structural design, and visual models — kept grounded without invented lab results.',
    pillars: [
      {
        index: 'A',
        title: 'Scientific Curiosity',
        detail:
          'Investigating how energy, fields, and conservation laws govern phenomena from electromagnetism to wave mechanics.',
      },
      {
        index: 'B',
        title: 'Engineering Exploration',
        detail:
          'Breaking ambitious apparatus concepts down into structural geometry, material constraints, power limits, and safe test stages.',
      },
      {
        index: 'C',
        title: 'Mathematical Problem-Solving',
        detail:
          'Using algebra, vectors, and dimensional analysis to verify whether an intuitive idea holds together quantitatively.',
      },
      {
        index: 'D',
        title: 'Experimental Learning',
        detail:
          'Building interactive software simulations and schematic diagrams to visualize equations dynamically before physical fabrication.',
      },
    ],
    editableObservationSlot: {
      title: 'Editable Research & Diagram Plate',
      caption:
        'Reserved slot in src/data/innovation.ts for future demonstrator schematics, CAD exports, or physical observation photos.',
      src: '/images/cyclotron-schematic-slot.png',
    },
  },
};
