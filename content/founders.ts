/**
 * Founder profile content.
 * One entry per founder, keyed by the /founder/<slug> route segment.
 */

export type Founder = {
  slug: string;
  name: string;
  /** Small label above the name in the hero. */
  eyebrow: string;
  role: string;
  /** Personal inbox. Profiles without one fall back to the team address. */
  email?: string;
  linkedin?: string;
  x?: string;
  photo: string;
  photoAlt: string;
  bio: string[];
  focusAreas: string[];
  /** Used for <meta name="description">, OG/Twitter cards and Person JSON-LD. */
  metaDescription: string;
  /** Optional school for the alumniOf field in Person JSON-LD. */
  alumniOf?: string;
  /** Copy for the "Get in touch" block. */
  contactBlurb: string;
  /** Details as printed on the business card. Used by /bc and the downloadable vCard. */
  card: {
    name: string;
    title: string;
    email: string;
    /** International format, e.g. '+91 97466 70322'. */
    phone: string;
  };
};

export const ajmal: Founder = {
  slug: 'ajmal',
  name: 'Ajmal Ibn Mohammed Althaf',
  eyebrow: '',
  role: 'Head of Growth & Scientific Lead',
  email: 'ajmal@quantumx.foundation',
  linkedin: 'https://www.linkedin.com/in/ajmal-ima/',
  x: 'https://x.com/ajmalphyx',
  photo: '/images/founder/ajmal-4bdf6bde.webp',
  photoAlt: 'Ajmal Ibn Mohammed Althaf, Head of Growth and Scientific Lead at QuantumX',
  bio: [
    'Ajmal is Head of Growth and Scientific Lead at QuantumX, holding both the direction of the company and its scientific agenda. His remit runs the length of the applied quantum stack: photonic device design, circuit-level tooling for near-term hardware, and the post-quantum cryptographic transition now reshaping global security infrastructure.',
    'Under his direction, QuantumX has moved work from theory into shipped systems. DsynQ pairs a gdsfactory layout engine with an AI intelligence layer to turn device requirements into fabrication-ready photonic chip layouts. QuantumX ACE orchestrates post-quantum encryption strategies in real time, selecting them against live risk context. Quark, released open source, fingerprints equivalent quantum circuits at scale.',
    'His scientific work is anchored in ongoing doctoral research in Physics, centered on Molecular Quantum Mechanics and the electronic structure methods used to model molecular systems on quantum hardware. That first-principles grounding sets the standard he holds QuantumX to: architecture decided against decoherence, gate fidelity, and error budgets as they exist today, not as roadmaps promise them.',
    'He has mentored more than 1,000 quantum enthusiasts, from students compiling their first circuit to engineers and researchers moving into the field mid-career, and has built the curricula, programs, and community infrastructure that carry that work at scale. With an academic foundation from VIT Vellore and sustained engagement in scholarly research, he is committed to closing the distance between advanced quantum theory and the working systems, security standards, and technical talent the next decade will demand.',
  ],
  focusAreas: ['Quantum Computing', 'Quantum Information', 'Molecular Quantum Mechanics'],
  metaDescription:
    'Ajmal Ibn Mohammed Althaf is Head of Growth and Scientific Lead at QuantumX, advancing quantum computing innovation alongside doctoral research in Molecular Quantum Mechanics.',
  alumniOf: 'VIT Vellore',
  contactBlurb:
    'Research collaborations, speaking invitations, and mentorship requests are all welcome. Write directly and it lands on the right desk.',
  card: {
    name: 'Ajmal Ibn Mohammed Althaf',
    title: 'Director, Chief Scientific Lead',
    email: 'ajmal@quantumx.foundation',
    phone: '+91 79022 71729',
  },
};

export const ameen: Founder = {
  slug: 'ameen',
  name: 'Muhammed Ameen Sulaiman',
  eyebrow: '',
  role: 'Head of Operations',
  email: 'ameen@quantumx.foundation',
  linkedin: 'https://www.linkedin.com/in/ameenx/',
  x: 'https://x.com/emeenx',
  photo: '/images/founder/ameen.webp',
  photoAlt: 'Muhammed Ameen Sulaiman, Head of Operations at QuantumX',
  bio: [
    'Muhammed Ameen Sulaiman is a technologist, product builder, and Head of Operations at QuantumX, where he works across the organization\'s technology, products, and digital infrastructure.',
    'His work focuses on turning ambitious ideas in emerging technology into products that can be built, deployed, and used in the real world. At QuantumX, he works across product strategy, engineering, system architecture, and execution, helping transform research and technical concepts into practical tools and platforms.',
    'He has built and shipped products across mobile, web, AI, blockchain, and decentralized systems, with experience spanning the full product lifecycle from early concepts and technical architecture to development, deployment, and iteration. His approach combines technical depth with a strong focus on usability, execution, and long-term product thinking.',
    'At QuantumX, Muhammed contributes to the development of its technology ecosystem, working alongside researchers and engineers to build infrastructure for the emerging quantum technology landscape. His work spans product development, developer infrastructure, research tooling, and technology platforms that support the broader QuantumX ecosystem.',
    'His interests lie at the intersection of technology, infrastructure, and human coordination. He is particularly interested in how software and emerging technologies can create new systems for how people build, collaborate, and solve complex problems.',
    'Before and alongside his work at QuantumX, Muhammed has worked with startups and technology organizations, building products and engineering teams across different domains. This experience has shaped his perspective on building technology that is not only technically ambitious, but also practical, accessible, and capable of reaching real users.',
    'With a background in Computer Applications and hands-on experience across modern software systems, Muhammed focuses on building the technology that turns ideas into reality.',
  ],
  focusAreas: ['Product Engineering', 'Emerging Technology', 'Digital Infrastructure'],
  metaDescription:
    'Muhammed Ameen Sulaiman is Head of Operations at QuantumX, building product engineering, emerging technology, and digital infrastructure into systems people can rely on.',
  contactBlurb:
    'Product collaborations, engineering partnerships, and technical conversations are all welcome. Write directly and it lands on the right desk.',
  card: {
    name: 'Muhammed Ameen',
    title: 'Director, Operations',
    email: 'ameen@quantumx.foundation',
    phone: '+91 97466 70322',
  },
};

export const samad: Founder = {
  slug: 'samad',
  name: 'Abdul Samad',
  eyebrow: '',
  role: 'Head of Ventures',
  email: 'samad@quantumx.foundation',
  linkedin: 'https://www.linkedin.com/in/4samad/',
  x: 'https://x.com/_4samad',
  photo: '/images/founder/samad.webp',
  photoAlt: 'Abdul Samad, Head of Ventures at QuantumX',
  bio: [
    'Abdul Samad is Head of Ventures at QuantumX, and has spent his career building technology for public good. He leads how QuantumX turns ambitious technology into new ventures, products, and partnerships that reach people.',
    'For years he has worked with governments, public-good organizations, and mission-driven teams to put AI, blockchain, and modern software to work for people, communities, and the planet.',
    'He has founded Givvest, co-founded Ente Ward, and is building AIM States, each an attempt to use technology to change how communities organize, give, and govern.',
    'He describes himself as a social activist and a tech optimist, and that pairing drives his work at QuantumX: frontier technology is only worth building if it ends up serving the public.',
  ],
  focusAreas: ['Public-Good Technology', 'Venture Building', 'Product Strategy'],
  metaDescription:
    'Abdul Samad is Head of Ventures at QuantumX, building technology for public good across AI, blockchain, and digital infrastructure.',
  contactBlurb:
    'Partnerships, public-sector collaborations, and conversations about building technology for public good are all welcome. Write in and it lands on the right desk.',
  card: {
    name: 'Abdul Samad',
    title: 'Director, Venture Architect',
    email: 'samad@quantumx.foundation',
    phone: '+91 81299 00880',
  },
};

export const founders = { ajmal, ameen, samad } as const;

export type FounderSlug = keyof typeof founders;

/** Display order on /bc. */
export const founderList: Founder[] = [ajmal, ameen, samad];
