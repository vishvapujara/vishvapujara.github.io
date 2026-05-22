import { ProfileCard } from '../molecules/ProfileCard';
import { CardGrid } from '../molecules/CardGrid';
import type { AboutConfig } from '../../types/config';
import styles from './Principles.module.css';

interface PrinciplesProps {
  principles: AboutConfig['principles'];
}

export function Principles({ principles }: PrinciplesProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.description}>{principles.description}</p>
        </div>
        <CardGrid count={principles.principles.length}>
          {principles.principles.map((principle) => (
            <ProfileCard key={principle.title} title={principle.title} value={principle.value} description={principle.description} href={principle.href} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
