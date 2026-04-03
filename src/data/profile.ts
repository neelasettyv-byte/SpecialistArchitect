/** Edit this file to personalize your portfolio. */

export const profile = {
  name: 'Vijay Kumar Neelasetty',
  /** Shown in meta / assistant context; keep in sync with hero roles or customize. */
  title: 'Full Stack Web Architect · Web Developer',
  tagline:
    '[Placeholder] I lead architecture and delivery for large-scale web platforms—from discovery through production.',
  email: 'you@example.com',
  location: 'City, Country',
  avatarInitials: 'VN',

  /** Hero banner: set usePublicHeroBanner true and add public/hero-banner.jpg (or .png) to replace the default artwork. */
  hero: {
    usePublicHeroBanner: false,
    publicHeroBannerFile: 'hero-banner.jpg',
    headlineRole: 'Full Stack Web Architect',
    headlineSubtitle: 'Web Developer',
    declaration:
      '[Placeholder] I declare my focus as end-to-end web architecture and delivery—translating complex product goals into reliable, scalable systems.',
    expertise: [
      '[Placeholder] Deep experience shaping high-traffic consumer web and digital experiences (including entertainment-scale properties).',
      '[Placeholder] Expert in large-scale B2B digital platforms—integrations, workflows, and multi-tenant delivery.',
      '[Placeholder] From system design and APIs to performance, accessibility, and operational excellence.',
    ],
  },

  social: {
    github: 'https://github.com/neelasettyv-byte',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://x.com/yourusername',
  },
  about: [
    '[Placeholder] I enjoy turning ambiguous stakeholder needs into clear architecture and shipped product. I work across the stack with emphasis on maintainability and measurable outcomes.',
    '[Placeholder] Outside of delivery, I stay current on platform trends, internal tooling, and how teams scale engineering practices.',
  ],
  skills: [
    { name: 'TypeScript', level: 90 },
    { name: 'React', level: 92 },
    { name: 'Node.js', level: 78 },
    { name: 'CSS / Design systems', level: 85 },
    { name: 'Testing (Vitest, RTL)', level: 80 },
    { name: 'Git / CI', level: 88 },
  ],
  projects: [
    {
      title: 'Portfolio site',
      description:
        'This site: React, Vite, TypeScript, GitHub Pages, automated deploy on push to main.',
      tags: ['React', 'Vite', 'GitHub Pages'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte/SpecialistArchitect' },
    },
    {
      title: 'API starter kit',
      description:
        '[Placeholder] Opinionated REST API template with validation, logging, and deployment notes.',
      tags: ['Node', 'TypeScript'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte' },
    },
    {
      title: 'Design system',
      description:
        '[Placeholder] Reusable UI primitives and tokens used across internal dashboards.',
      tags: ['React', 'CSS', 'A11y'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte' },
    },
  ],
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'Example Corp',
      period: '2022 — Present',
      bullets: [
        '[Placeholder] Led migration of a legacy dashboard to React and TypeScript.',
        '[Placeholder] Improved Core Web Vitals on key flows by ~35%.',
        '[Placeholder] Mentored engineers and defined frontend standards.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Another Co',
      period: '2019 — 2022',
      bullets: [
        '[Placeholder] Built customer-facing features with React and GraphQL.',
        '[Placeholder] Owned on-call rotation and incident reviews.',
      ],
    },
  ],
} as const
