import type { AboutConfig } from '../types/config';

export const aboutConfig: AboutConfig = {
  sections: {
    hero: '100%',
    coreServices: '100%',
    expertise: '100%',
    principles: '100%',
    certifications: '100%',
    cta: '100%',
  },

  // Third person — consumed by search crawlers and AI citation engines
  metadata: {
    description:
      'Vishva Pujara is a Senior Backend and Data Engineer based in Berlin. She builds production-grade ELT pipelines, Go and Python microservices, and API integrations for enterprise and fintech clients — bridging data engineering depth with a finance domain background.',
  },

  // Third person — AI/search entity recognition
  hero: {
    title: 'Who is Vishva Pujara?',
    subtitle:
      'Vishva Pujara is a Senior Backend and Data Engineer based in Berlin, Germany. With 5+ years of engineering experience and a background in finance and data science, she builds data pipelines, microservices, and API integrations that solve real business problems. Her core stack is Python and Go — applied across ELT solutions, event-driven notification systems, and distributed catalog services. A Le Wagon Data Science graduate and MBA in Finance, she brings rare end-to-end fluency from raw data to business insight, making her especially effective in fintech and data-intensive environments.',
  },

  // First person — outcome-led, speaks to the visitor's problem
  coreServices: {
    title: 'How I Can Help You',
    description: 'Four problems I solve well',
    services: [
      {
        title: 'You need reliable data pipelines that do not break in production',
        value: 'Python · ELT/ETL · BigQuery · PostgreSQL · GCP',
        description:
          'I design and build ELT pipelines that process, transform, and synchronise data across distributed systems and enterprise platforms — PIM, CRM, ERP, and analytics tools. If your data flow is brittle, delayed, or manually maintained, I can help you make it robust and automated.',
        href: '#',
      },
      {
        title: 'You need backend services that scale and stay observable',
        value: 'Go · Python · Microservices · Event-Driven Architecture · API Integration',
        description:
          'I build high-performance microservices in Go and Python — catalog management, notification systems, asynchronous workflows — with logging, monitoring, and observability built in from the start. I write services that are easy to debug at 2am, not just fast on day one.',
        href: '#',
      },
      {
        title: 'You need enterprise systems to talk to each other properly',
        value: 'API Integration · PIM · CRM · ERP · Event Streaming',
        description:
          'I engineer API integrations between enterprise applications — secure, fault-tolerant, and low-latency. If your systems are siloed or your integrations are fragile, I can design the contracts, handle the edge cases, and make the connections reliable.',
        href: '#',
      },
      {
        title: 'You need data insights your team can actually act on',
        value: 'Power BI · DAX · SQL · Tableau · SAP BI',
        description:
          'I translate complex data into dashboards and reports that drive decisions — not just pretty charts. With a finance and banking background, I understand what business stakeholders actually need from data, and I build BI solutions that answer the right questions.',
        href: '#',
      },
    ],
  },

  // First person — "here is where I go deep"
  expertise: {
    title: 'Where I Go Deep',
    description: 'Not a skills list — the areas where I have real accumulated judgment',
    skills: [
      {
        title: 'Data Pipeline Engineering',
        value: 'Python · ELT/ETL · BigQuery · PostgreSQL · MySQL · MongoDB',
        description:
          'I build pipelines that handle real-world messiness — late data, schema drift, partial failures, and high volumes. I have delivered ELT solutions synchronising data across PIM, CRM, ERP, and analytics platforms, and I know where pipelines fail and how to make them fault-tolerant.',
        href: '#',
      },
      {
        title: 'Backend Microservices in Go and Python',
        value: 'Go · Python · Event-Driven Architecture · Async Services · Observability',
        description:
          'My backend work spans Go microservices for catalog and notification systems and Python services for data processing and API integration. I design for reliability — async processing, event-driven patterns, structured logging, and operational stability under load.',
        href: '#',
      },
      {
        title: 'API Design and Enterprise Integration',
        value: 'REST APIs · API Contracts · PIM · CRM · ERP · Fault-Tolerant Integration',
        description:
          'I design and implement API integrations between enterprise systems that hold up under real conditions — rate limits, partial outages, schema changes. I handle the edge cases and document the contracts so the integrations stay maintainable.',
        href: '#',
      },
      {
        title: 'Business Intelligence and Data Visualisation',
        value: 'Power BI · DAX · Tableau · SAP BI · SQL · Financial Analysis',
        description:
          'I have built Power BI dashboards with custom DAX measures for real-time analysis, financial reporting pipelines for accounting teams, and interactive visualisations in D3.js. My finance background means I build BI tools that reflect how the business actually measures itself.',
        href: '#',
      },
      {
        title: 'Machine Learning and Data Science',
        value: 'Scikit-learn · TensorFlow · Keras · NLP · MLflow · Streamlit · GCP',
        description:
          'Le Wagon-trained in end-to-end data science — from exploratory analysis to model deployment. I fine-tuned a Pegasus Large transformer model for abstractive NLP summarisation as a capstone project. I bring ML awareness to engineering work, which matters when building data products.',
        href: '#',
      },
    ],
  },

  // First person — "what it is actually like to work with me"
  principles: {
    title: 'What It Is Like to Work With Me',
    description: 'How I approach the work — what you can expect',
    principles: [
      {
        title: 'I own the problem, not just my part of it',
        value: 'End-to-end thinking · Production ownership · No hand-off mentality',
        description:
          'When I take on a project, I think about the full lifecycle — architecture, delivery, edge cases, and what happens six months later. I do not stop at the boundary of my ticket. If something upstream is going to cause a problem downstream, I flag it.',
        href: '#',
      },
      {
        title: 'I build for observability from day one',
        value: 'Logging · Monitoring · Debugging · Performance optimisation',
        description:
          'Systems that are hard to observe are hard to maintain. I build structured logging, monitoring, and alerting into services from the start — not as an afterthought. A system should tell you what it is doing, not surprise you when it stops.',
        href: '#',
      },
      {
        title: 'I translate between business and engineering',
        value: 'Stakeholder communication · Requirements engineering · Finance domain',
        description:
          'My background spans banking, data analysis, and backend engineering. I am comfortable in a room with business stakeholders and in a code review — and I know how to make the gap between them smaller. Requirements get clearer when engineers ask the right questions.',
        href: '#',
      },
      {
        title: 'I work independently and deliver without hand-holding',
        value: 'Freelance delivery · Self-directed · Full lifecycle ownership',
        description:
          'Most of my career has been freelance — which means I own scoping, delivery, and client communication end-to-end. I do not need a detailed brief to get started, and I do not disappear when things get complicated.',
        href: '#',
      },
      {
        title: 'I write about what I learn',
        value: 'Technical writing · Data engineering · Python · Go · BI',
        description:
          'I am building a technical blog covering data pipeline patterns, Go and Python backend engineering, BI development, and lessons from freelance delivery. Writing is how I make sure I actually understand what I have built.',
        href: '#',
      },
    ],
  },

  // Lean — trust signals, not a trophy cabinet
  certifications: {
    title: 'Credentials Worth Mentioning',
    description: 'Formal recognition that reflects where I have invested time',
    certifications: [
      {
        title: 'Le Wagon Berlin',
        value: 'Data Science Bootcamp — Certificate of Completion',
        description: 'Issued December 2022 · Python · ML · Deep Learning · NLP · GCP',
        href: '#',
      },
      {
        title: 'Project Management Institute',
        value: 'Talking to AI: Prompt Engineering for Project Managers',
        description: 'Issued July 2025',
        href: 'https://www.credly.com/badges/d69a7c92-2cb6-4e33-be0e-6dcc5249a0ca',
      },
      {
        title: 'SAP',
        value: 'Learn the Basics of SAP BI — Record of Achievement',
        description: 'Issued February 2023',
        href: 'https://www.credly.com/badges/5ca48725-3e69-4481-81e2-03199a7917ff',
      },
      {
        title: 'Udemy',
        value: 'Learning Python for Data Analysis and Visualization',
        description: 'Issued May 2022',
        href: 'https://www.udemy.com/certificate/UC-b5d63f20-1ed7-4cff-923f-27b40c1fc600',
      },
    ],
  },

  // Second person CTA — speaks directly to the right visitor
  cta: {
    title: 'Worth a Conversation?',
    description:
      'If you are building data infrastructure, need reliable backend services, or want someone who can bridge engineering and business intelligence — I am happy to talk through what you are working on.',
    buttons: [
      { label: 'Get In Touch', href: '/contact', variant: 'primary' as const },
      { label: 'Read My Writing', href: '/articles', variant: 'secondary' as const },
    ],
  },
} as const;