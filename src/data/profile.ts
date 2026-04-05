/** Edit this file to personalize your portfolio. */

export const profile = {
  name: 'Vijay Kumar Neelasetty',
  title: 'Senior Full Stack Developer · 15+ years',
  tagline:
    'I ship end-to-end systems—from React and Next.js frontends to Node, Python, and .NET services, on AWS and Azure, with Docker and Kubernetes in production.',
  email: 'you@example.com',
  location: 'City, Country',
  avatarInitials: 'VN',

  hero: {
    usePublicHeroBanner: false,
    publicHeroBannerFile: 'hero-banner.jpg',
    headlineRole: 'Senior Full Stack Developer',
    headlineSubtitle: '15+ years · Cloud · AI-native',
    declaration:
      'I design and deliver production-grade web platforms across modern frontends, polyglot backends, and cloud-native operations—with a growing focus on AI-native products.',
    expertise: [
      'Frontend: React, Next.js, Angular, Vue.js, and TypeScript at scale.',
      'Backend: Node.js, Python, and .NET—APIs, integrations, and resilient services.',
      'Cloud & ops: AWS (Udemy-certified developer path) and Azure; Docker and Kubernetes for containerised workloads in production.',
      'CRM & enterprise: Salesforce and Lightning Web Components where the product demands it.',
      'AI: LangChain, OpenAI, and FastAPI for AI-native applications.',
    ],
  },

  social: {
    github: 'https://github.com/neelasettyv-byte',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://x.com/yourusername',
  },
  about: [
    'I am a Senior Full Stack Developer with 15+ years of experience building and operating software for real users and businesses. My frontend work spans React, Next.js, Angular, Vue.js, and TypeScript; on the backend I use Node.js, Python, and .NET to ship APIs, integrations, and maintainable services.',
    'I hold AWS certification via Udemy and have hands-on production experience on AWS and Azure, deploying containerised applications with Docker and Kubernetes. I also build on Salesforce and Lightning Web Components when the roadmap requires it. Today I focus heavily on AI-native applications using LangChain, OpenAI, and FastAPI—without losing sight of security, observability, and operability.',
  ],
  skills: [
    { name: 'TypeScript', level: 95 },
    { name: 'React & Next.js', level: 94 },
    { name: 'Angular & Vue.js', level: 88 },
    { name: 'Node.js', level: 92 },
    { name: 'Python & FastAPI', level: 90 },
    { name: '.NET', level: 86 },
    { name: 'AWS & Azure', level: 90 },
    { name: 'Docker & Kubernetes', level: 88 },
    { name: 'Salesforce & LWC', level: 82 },
    { name: 'LangChain & OpenAI', level: 88 },
  ],
  projects: [
    {
      title: 'Portfolio site',
      description:
        'This site: React, Vite, TypeScript, GitHub Pages, CI deploy on push to main.',
      tags: ['React', 'Vite', 'GitHub Actions'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte/SpecialistArchitect' },
    },
    {
      title: 'AI-native services',
      description:
        'Patterns and apps combining LangChain, OpenAI APIs, and FastAPI backends—structured outputs, retrieval, and production-minded error handling.',
      tags: ['LangChain', 'OpenAI', 'FastAPI', 'Python'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte' },
    },
    {
      title: 'Cloud-native delivery',
      description:
        'Containerised workloads on AWS and Azure: images, orchestration with Kubernetes, and CI/CD that matches how teams ship in production.',
      tags: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
      links: { live: '#', repo: 'https://github.com/neelasettyv-byte' },
    },
  ],
  experience: [
    {
      role: 'Senior Full Stack Developer',
      company: 'Product & platform teams',
      period: '2020 — Present',
      bullets: [
        'Lead full-stack delivery across React / Next.js / Angular / Vue and TypeScript, with Node.js, Python, and .NET services.',
        'Production AWS and Azure: networking, identity, observability, and cost-aware architecture; Docker and Kubernetes for containerised apps.',
        'Salesforce and Lightning Web Components for enterprise workflows where CRM is in scope.',
        'AI-native features with LangChain, OpenAI, and FastAPI—prototyping through hardened APIs.',
      ],
    },
    {
      role: 'Full Stack Developer → Senior',
      company: 'Enterprise & digital programmes',
      period: '2010 — 2020',
      bullets: [
        'Built and scaled web applications across multiple stacks; deepened expertise in TypeScript, SPA frameworks, and service-oriented backends.',
        'Partnered with product and ops on releases, performance, and reliability.',
        'Expanded into cloud platforms, automation, and repeatable deployment practices.',
      ],
    },
  ],
} as const
