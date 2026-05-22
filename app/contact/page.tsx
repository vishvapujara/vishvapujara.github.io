import type { Metadata } from 'next';
import { getConfig } from '../../lib/config-cache';
import { Section } from '../../components/atoms/Section';
import { ProfileCard } from '../../components/molecules/ProfileCard';
import { CardGrid } from '../../components/molecules/CardGrid';
import styles from './contact.module.css';

export function generateMetadata(): Metadata {
  const { contact } = getConfig();
  return {
    title: 'Contact',
    description: contact.metadata.description,
    openGraph: {
      title: 'Contact',
      description: contact.metadata.description,
    },
  };
}

export default function ContactPage() {
  const { contact } = getConfig();

  return (
    <Section id="contact" width={contact.sections.contact}>
      <div className={styles.container}>
        <section className={styles.greeting}>
          <h1 className={styles.title}>{contact.title}</h1>
          <p className={styles.subtitle}>{contact.subtitle}</p>
        </section>
        <div className={styles.methodsWrapper}>
          <CardGrid count={contact.methods.length}>
            {contact.methods.map((method) => (
              <ProfileCard key={method.title} title={method.title} value={method.value} description={method.description} href={method.href} />
            ))}
          </CardGrid>
        </div>
      </div>
    </Section>
  );
}
