'use client';

import { useState, useEffect } from 'react';
import { Button } from '../atoms/Button';
import type { HeroConfig } from '../../types/config';
import styles from './Hero.module.css';

interface HeroProps {
  hero: HeroConfig;
}

export function Hero({ hero }: HeroProps) {
  const [text, setText] = useState('');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const currentTagline = hero.taglines?.[taglineIndex] || '';

  useEffect(() => {
    if (!hero.taglines?.length) return;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentTagline.length) {
          setText(currentTagline.slice(0, text.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % hero.taglines!.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [text, taglineIndex, isDeleting, currentTagline, hero.taglines]);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <h1 id="hero-title" className={styles.title}>
          {hero.title}
        </h1>
        {hero.taglines && (
          <p className={styles.tagline} aria-live="polite" aria-atomic="true">
            {text}
            <span className={styles.cursor} aria-hidden="true">
              |
            </span>
          </p>
        )}
        <p className={styles.description}>{hero.description}</p>
        {hero.cta && (
          <div className={styles.actions}>
            {hero.cta.primary && (
              <Button href={hero.cta.primary.href}>{hero.cta.primary.label}</Button>
            )}
            {hero.cta.secondary && (
              <Button variant="secondary" href={hero.cta.secondary.href}>
                {hero.cta.secondary.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
