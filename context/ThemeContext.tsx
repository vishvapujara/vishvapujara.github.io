'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { palettes } from '../theme-palette';
import type { ThemeName, TerminalBirdConfig } from '../types/config';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  config: TerminalBirdConfig;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  config,
}: {
  children: ReactNode;
  config: TerminalBirdConfig;
}) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial: Theme = stored || (prefersDark ? 'dark' : 'light');
    setTheme(initial);
    applyPalette(initial, config);
  }, [config]);

  function applyPalette(t: Theme, cfg: TerminalBirdConfig) {
    const paletteName: ThemeName = t === 'dark' ? cfg.theme.activeDark : cfg.theme.activeLight;
    const p = palettes[paletteName];
    const r = document.documentElement.style;
    r.setProperty('--color-background', p.background);
    r.setProperty('--color-foreground', p.foreground);
    r.setProperty('--color-accent', p.accent);
    r.setProperty('--color-muted', p.muted);
    r.setProperty('--color-tertiary', p.tertiary);
    document.documentElement.setAttribute('data-theme', t);
  }

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    applyPalette(next, config);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, config }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

export function useThemeConfig(): TerminalBirdConfig {
  return useTheme().config;
}
