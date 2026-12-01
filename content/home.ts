/**
 * Home page content for the 6-section layout.
 */

export const hero = {
  headlineLine1: 'THE QUANTUMX',
  headlineLine2: 'FOUNDATION.',
  tagline:
    'Building the foundations of the post-quantum era.',
} as const;

export const technology = {
  heading: 'TECHNOLOGY',
  paragraph:
    'We believe technology is not just a tool but a language. At QuantumX Foundation, open collaboration and accessible education are the keys to building a quantum future that benefits everyone.',
} as const;

export const capabilities = {
  branches: [
    {
      number: '01',
      title: 'QuantumX Technology',
      description: 'Tools and infrastructure for the post-quantum era.',
      products: [
        { label: 'QxACE', href: '/projects/qxace' },
        { label: 'QxQuark', href: '/projects/qxquark' },
        { label: 'DsynQ', href: '/projects/dsynq' },
        { label: 'QuantumX Vault', href: 'http://qxvault.quantumx.technology/' },
      ],
    },
    {
      number: '02',
      title: 'QuantumX School',
      description: 'Open, accessible education and research for everyone.',
      products: [
        { label: 'QuantumX School', href: 'https://quantumx.school/' },
        { label: 'Quantum Research & Roadmap', href: 'https://roadmap.quantumx.school/' },
        { label: 'Qubit Database', href: 'https://qubit.quantumx.technology/' },
        { label: 'Quantum Vulnerability System', href: 'https://vulnerable.quantumx.technology/' },
      ],
    },
    {
      number: '03',
      title: 'QuantumX Community',
      description: 'A global network building the quantum future together.',
      products: [
        { label: 'Events & Meetups', href: 'https://quantumx.community/' },
        { label: 'Luma', href: 'https://luma.com/user/quantumx' },
      ],
    },
  ],
  leftImageSrc: '/images/home/qc-lab.webp',
  leftImageSrcLight: '/images/home/qx-lab-white.webp',
  leftImageAlt: 'QuantumX quantum computing laboratory',
  ctaText: 'VIEW OPEN POSITIONS →',
  ctaHref: '/careers',
  ctaExternal: false,
} as const;

export const studioPhilosophy = {
  heading: 'OFFICIALLY LAUNCHED.',
  paragraph:
    "QuantumX Foundation was officially launched by the Hon'ble Chief Minister of Karnataka, Shri D.K. Shivakumar, joining Karnataka's Rs. 1,000-crore Quantum Mission toward a $20B quantum economy and the state's goal of becoming the quantum capital of Asia by 2035. Just the beginning for us.",
  imageSrc: '/images/home/launch-image.webp',
  imageAlt: 'QuantumX launch – Ajmal and team with QuantumX banner',
  headshotSrc: '/images/founder/ajmal-headshot-3256eba3.webp',
  name: 'Ajmal Ibn Mohammed Althaf',
  role: 'Head of Growth & Scientific Lead, QuantumX Foundation',
  profileHref: '/founder/ajmal',
} as const;

export const ventures = {
  eyebrow: 'QuantumX Ventures',
  heading: 'QUANTUM, PUT TO WORK.',
  paragraph:
    'A venture studio for quantum technology. We start companies alongside the people doing the science, instead of waiting to invest in them later.',
  focusAreas: [
    'Quantum computing',
    'Quantum software',
    'Post-quantum security',
    'Quantum sensing',
    'Infrastructure & enabling tech',
  ],
  ctaText: 'BUILD WITH US →',
  ctaHref: 'https://quantumx.ventures/',
} as const;

export type HeroContent = typeof hero;
export type TechnologyContent = typeof technology;
export type CapabilitiesContent = typeof capabilities;
export type StudioPhilosophyContent = typeof studioPhilosophy;
export type VenturesContent = typeof ventures;
