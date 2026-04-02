/** Edit this file to personalize your portfolio. */

export const profile = {
  name: 'Vijay Kumar Neelasetty',
  title: 'Full-stack developer · Open to opportunities',
  tagline:
    'I build fast, accessible web apps with React and TypeScript—and I care about clear UX and solid engineering.',
  email: 'you@example.com',
  location: 'City, Country',
  avatarInitials: 'YN',
  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://x.com/yourusername',
  },
  about: [
    "I'm a developer who enjoys turning ambiguous problems into shipped software. I work across the stack, with a focus on TypeScript, React, and well-tested APIs.",
    'Outside of code, I contribute to open source, write about engineering, and keep learning new tools when they solve real problems.',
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
        'This very site: React, Vite, TypeScript, deployed on GitHub Pages with a demo AI chat widget.',
      tags: ['React', 'Vite', 'GitHub Pages'],
      links: { live: '#', repo: 'https://github.com/yourusername/yourusername.github.io' },
    },
    {
      title: 'API starter kit',
      description:
        'Opinionated REST API template with validation, logging, and deployment notes.',
      tags: ['Node', 'TypeScript'],
      links: { live: '#', repo: 'https://github.com/yourusername' },
    },
    {
      title: 'Design system',
      description:
        'Reusable UI primitives and tokens used across internal dashboards.',
      tags: ['React', 'CSS', 'A11y'],
      links: { live: '#', repo: 'https://github.com/yourusername' },
    },
  ],
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'Example Corp',
      period: '2022 — Present',
      bullets: [
        'Led migration of a legacy dashboard to React and TypeScript.',
        'Improved Core Web Vitals on key flows by ~35%.',
        'Mentored junior engineers and defined frontend coding standards.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Another Co',
      period: '2019 — 2022',
      bullets: [
        'Built customer-facing features with React and GraphQL.',
        'Owned on-call rotation and incident postmortems.',
      ],
    },
  ],
} as const
