'use client';

import { useEffect, useRef } from 'react';
import styles from './MermaidRenderer.module.css';

interface MermaidRendererProps {
  chart: string;
}

export function MermaidRenderer({ chart }: MermaidRendererProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    import('mermaid' as any).then((m: any) => {
      if (cancelled || !ref.current) return;
      m.default.initialize({ startOnLoad: false, theme: 'dark' });
      m.default.render('mermaid-' + Math.random().toString(36).slice(2), chart).then(({ svg }: { svg: string }) => {
        if (!cancelled && ref.current) ref.current.innerHTML = svg;
      });
    }).catch(() => {
      if (ref.current) ref.current.textContent = chart;
    });
    return () => { cancelled = true; };
  }, [chart]);

  return <div ref={ref} className={styles.mermaid} />;
}
