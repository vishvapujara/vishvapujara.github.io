import { ProfileCard } from '../molecules/ProfileCard';
import { CardGrid } from '../molecules/CardGrid';
import type { AboutConfig } from '../../types/config';
import styles from './CoreServices.module.css';

interface CoreServicesProps {
  coreServices: AboutConfig['coreServices'];
}

export function CoreServices({ coreServices }: CoreServicesProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.description}>{coreServices.description}</p>
        </div>
        <CardGrid count={coreServices.services.length}>
          {coreServices.services.map((service) => (
            <ProfileCard key={service.title} title={service.title} value={service.value} description={service.description} href={service.href} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
