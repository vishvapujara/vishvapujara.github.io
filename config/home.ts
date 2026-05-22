import type { HomeConfig } from '../types/config';

export const homeConfig: HomeConfig = {
  sections: {
    hero: '100%',
  },
  hero: {
    title: 'Vishva Pujara',

    taglines: [
      'Senior Data & Backend Engineer',
      'Building data systems that actually work at scale',
      'Finance domain meets engineering depth',
    ],

    description:
      'I am a Senior Backend and Data Engineer based in Berlin with 5+ years of experience building production-grade data pipelines, microservices, and API integrations across distributed systems. My core stack is Python and Go — I deliver ELT solutions, event-driven architectures, and high-performance backend services, with a data science foundation from Le Wagon and a finance background from Axis Bank that gives me rare domain context in fintech and data-intensive industries.',

    cta: {
      primary: { label: 'See What I Do', href: '/about' },
      secondary: { label: 'Get in Touch', href: '/contact' },
    },
  },
} as const;