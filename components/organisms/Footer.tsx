import Link from 'next/link';
import { Logo } from '../atoms/Logo';
import { ThemeSwitcher } from '../atoms/ThemeSwitcher';
import type { SiteConfig } from '../../types/config';
import styles from './Footer.module.css';

interface FooterProps {
  site: SiteConfig;
}

export function Footer({ site }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <nav className={styles.nav} aria-label="Footer navigation">
          {site.navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.logoGroup}>
          <ThemeSwitcher />
          <Logo text={site.logo} />
        </div>
      </div>
    </footer>
  );
}
