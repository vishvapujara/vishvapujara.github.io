import type { Metadata } from 'next';
import { getConfig } from '../lib/config-cache';
import { Section } from '../components/atoms/Section';
import { Hero } from '../components/organisms/Hero';

export function generateMetadata(): Metadata {
  const { home, site } = getConfig();
  return {
    title: { absolute: site.name },
    description: site.description,
    openGraph: {
      title: site.name,
      description: site.description,
    },
  };
}

export default function HomePage() {
  const { home, site } = getConfig();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.author.name,
    url: site.url,
    description: site.description,
    sameAs: [
      site.social.github,
      site.social.linkedin,
    ].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Section width={home.sections.hero}>
        <Hero hero={home.hero} />
      </Section>
    </>
  );
}
