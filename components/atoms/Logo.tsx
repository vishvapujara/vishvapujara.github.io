import Link from 'next/link';
import styles from './Logo.module.css';

interface LogoProps {
  text: string;
}

export function Logo({ text }: LogoProps) {
  return (
    <Link href="/" className={styles.logo}>
      {text}
    </Link>
  );
}
