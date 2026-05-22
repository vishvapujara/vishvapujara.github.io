import type { ContactConfig } from '../types/config';

export const contactConfig: ContactConfig = {
  sections: {
    contact: '100%',
  },
  metadata: {
    description:
      'Get in touch with Vishva Pujara — open to senior data engineering and backend engineering roles, freelance data projects, and consulting engagements.',
  },
  title: "LET'S CONNECT",
  subtitle:
    'Whether you want to talk data pipelines, backend architecture, or how to make your data infrastructure actually reliable — I am happy to connect. Drop me a message or find a time to chat.',
  methods: [
    {
      title: 'Email',
      value: 'vishvapujara@gmail.com',
      description: 'Send me a message directly',
      href: 'mailto:vishvapujara@gmail.com',
    },
    {
      title: 'LinkedIn',
      value: 'linkedin.com/in/vishvapujara',
      description: 'Connect professionally',
      href: 'https://linkedin.com/in/vishvapujara',
    },
    {
      title: 'GitHub',
      value: 'github.com/vishvapujara',
      description: 'Browse my work',
      href: 'https://github.com/vishvapujara',
    },
  ],
} as const;