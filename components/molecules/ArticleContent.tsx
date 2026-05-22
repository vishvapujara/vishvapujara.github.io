'use client';

import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { marked } from 'marked';
import { CodeCopyButton } from '../atoms/CodeCopyButton';
import { palettes } from '../../theme-palette';
import styles from './ArticleContent.module.css';

interface ArticleContentProps {
  content: string;
}

export function ArticleContent({ content }: ArticleContentProps) {
  const html = marked.parse(content) as string;
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const initContent = async () => {
      const mermaidBlocks = contentRef.current!.querySelectorAll('pre code.language-mermaid');

      if (mermaidBlocks.length > 0) {
        const mermaid = (await import('mermaid')).default;
        const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const colors = palettes[currentTheme as keyof typeof palettes] ?? palettes.dark;

        mermaid.initialize({
          startOnLoad: false,
          theme: currentTheme === 'light' ? 'default' : 'dark',
          themeVariables: {
            primaryColor: colors.accent,
            primaryTextColor: colors.foreground,
            primaryBorderColor: colors.accent,
            lineColor: colors.accent,
            secondaryColor: colors.background,
            tertiaryColor: colors.tertiary,
            background: colors.background,
            mainBkg: colors.background,
            textColor: colors.foreground,
            fontSize: '14px',
            fontFamily: 'monospace',
          },
        });

        const mermaidData: { div: HTMLElement; code: string }[] = [];
        mermaidBlocks.forEach((block) => {
          const code = block.textContent || '';
          const pre = block.parentElement;
          if (pre) {
            const div = document.createElement('div');
            div.className = 'mermaid';
            div.textContent = code;
            pre.replaceWith(div);
            mermaidData.push({ div, code });
          }
        });

        await mermaid.run();

        mermaidData.forEach(({ div, code }) => {
          div.style.position = 'relative';
          const btn = document.createElement('div');
          btn.setAttribute('data-copy-button', 'true');
          div.appendChild(btn);
          createRoot(btn).render(<CodeCopyButton code={code} />);
        });
      }

      // Add copy buttons to all remaining code blocks
      const codeBlocks = contentRef.current!.querySelectorAll('pre > code');
      codeBlocks.forEach((codeBlock) => {
        const pre = codeBlock.parentElement;
        if (!pre || pre.querySelector('[data-copy-button]')) return;
        pre.style.position = 'relative';
        const code = codeBlock.textContent || '';
        const btn = document.createElement('div');
        btn.setAttribute('data-copy-button', 'true');
        pre.appendChild(btn);
        createRoot(btn).render(<CodeCopyButton code={code} />);
      });
    };

    initContent();
  }, [html]);

  return (
    <div
      ref={contentRef}
      className={styles.content}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
