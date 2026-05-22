import { Button } from '../atoms/Button';
import type { AboutConfig } from '../../types/config';
import styles from './CTA.module.css';

interface CTAProps {
  cta: AboutConfig['cta'];
}

export function CTA({ cta }: CTAProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>{cta.title}</h2>
          <p className={styles.description}>{cta.description}</p>
          <div className={styles.buttons}>
            {cta.buttons.map((button) => (
              <Button key={button.label} variant={button.variant} href={button.href}>
                {button.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
