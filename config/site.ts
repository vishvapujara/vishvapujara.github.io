import type { SiteConfig } from '../types/config';

export const siteConfig: SiteConfig = {
  /** Short identifier shown in the terminal prompt (e.g. "$ YourName") */
  logo: 'vishvapujara',

  /** Full display name used in titles and metadata */
  name: 'Vishva Pujara',

  /** Canonical URL of your site — no trailing slash */
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vishvapujara.github.io',

  /** One-sentence description used in meta tags and OG cards */
  description:
    'Senior Data & Backend Engineer specialising in Python, Go microservices, ELT pipelines, and data-driven solutions for fintech and enterprise systems.',

  author: {
    name: 'Vishva Pujara',
    email: 'vishvapujara@gmail.com',
  },

  /** Keywords for SEO */
  keywords: [
    'Vishva Pujara',
    'vishvapujara',
    'Vishva',
    'Pujara',
    'Senior Data Engineer',
    'Backend Engineer',
    'Python Engineer',
    'Go Engineer',
    'Golang',
    'Data Pipelines',
    'ELT ETL',
    'Microservices',
    'API Integration',
    'Event-Driven Architecture',
    'Machine Learning',
    'Power BI',
    'Data Analytics',
    'Fintech',
    'Berlin',
  ],

  social: {
    github: 'https://github.com/vishvapujara',
    linkedin: 'https://linkedin.com/in/vishvapujara',
  },

  /** Top-level navigation links */
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Articles', href: '/articles' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;