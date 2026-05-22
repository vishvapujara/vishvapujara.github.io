import React from 'react';
import Link from 'next/link';
import { Logo } from '../atoms/Logo';
import type { SiteConfig } from '../../types/config';
import styles from './Header.module.css';

interface HeaderProps {
  site: SiteConfig;
}

export function Header({ site }: HeaderProps) {
  const visibleItems = site.navigation;
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.pipes} aria-hidden="true" />
        <Logo text={site.logo} />
        <div className={styles.pipes} aria-hidden="true" />
        <nav className={styles.nav} aria-label="Main navigation">
          {visibleItems.map((item, index) => (
            <React.Fragment key={item.href}>
              <Link href={item.href}>{item.label}</Link>
              {index < visibleItems.length - 1 && (
                <div className={`${styles.pipes} ${styles.small}`} aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </nav>
        <div className={`${styles.pipes} ${styles.endPipes}`} aria-hidden="true" />
      </div>
    </header>
  );
}
