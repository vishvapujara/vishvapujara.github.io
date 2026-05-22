import { ProfileCard } from '../molecules/ProfileCard';
import { CardGrid } from '../molecules/CardGrid';
import type { AboutConfig } from '../../types/config';
import styles from './Certifications.module.css';

interface CertificationsProps {
  certifications: AboutConfig['certifications'];
}

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.description}>{certifications.description}</p>
        </div>
        <CardGrid count={certifications.certifications.length}>
          {certifications.certifications.map((cert) => (
            <ProfileCard key={cert.title} title={cert.title} value={cert.value} description={cert.description} href={cert.href} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
