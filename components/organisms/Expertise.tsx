import { ProfileCard } from '../molecules/ProfileCard';
import { CardGrid } from '../molecules/CardGrid';
import type { AboutConfig } from '../../types/config';
import styles from './Expertise.module.css';

interface ExpertiseProps {
  expertise: AboutConfig['expertise'];
}

export function Expertise({ expertise }: ExpertiseProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.description}>{expertise.description}</p>
        </div>
        <CardGrid count={expertise.skills.length}>
          {expertise.skills.map((skill) => (
            <ProfileCard key={skill.title} title={skill.title} value={skill.value} description={skill.description} href={skill.href} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
