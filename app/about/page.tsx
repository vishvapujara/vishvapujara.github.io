import type { Metadata } from 'next';
import { getConfig } from '../../lib/config-cache';
import { Section } from '../../components/atoms/Section';
import { Hero } from '../../components/organisms/Hero';
import { CoreServices } from '../../components/organisms/CoreServices';
import { Expertise } from '../../components/organisms/Expertise';
import { Principles } from '../../components/organisms/Principles';
import { Certifications } from '../../components/organisms/Certifications';
import { CTA } from '../../components/organisms/CTA';

export function generateMetadata(): Metadata {
  const { about } = getConfig();
  return {
    title: 'About',
    description: about.metadata.description,
    openGraph: {
      title: 'About',
      description: about.metadata.description,
    },
  };
}

export default function AboutPage() {
  const { about } = getConfig();

  const heroConfig = {
    title: about.hero.title,
    description: about.hero.subtitle,
  };

  return (
    <>
      <Section width={about.sections.hero}>
        <Hero hero={heroConfig} />
      </Section>
      <Section width={about.sections.coreServices}>
        <CoreServices coreServices={about.coreServices} />
      </Section>
      <Section width={about.sections.expertise}>
        <Expertise expertise={about.expertise} />
      </Section>
      <Section width={about.sections.principles}>
        <Principles principles={about.principles} />
      </Section>
      <Section width={about.sections.certifications}>
        <Certifications certifications={about.certifications} />
      </Section>
      <Section width={about.sections.cta}>
        <CTA cta={about.cta} />
      </Section>
    </>
  );
}
