import { palettes } from '../theme-palette';
import type { ThemeName } from '../types/config';

interface ThemeScriptProps {
  activeLight: ThemeName;
  activeDark: ThemeName;
}

export function ThemeScript({ activeLight, activeDark }: ThemeScriptProps) {
  const lightPalette = palettes[activeLight];
  const darkPalette = palettes[activeDark];

  const script = `(function(){
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    var palettes = {
      light: ${JSON.stringify(lightPalette)},
      dark: ${JSON.stringify(darkPalette)}
    };
    var p = palettes[theme] || palettes['dark'];
    var r = document.documentElement.style;
    r.setProperty('--color-background', p.background);
    r.setProperty('--color-foreground', p.foreground);
    r.setProperty('--color-accent', p.accent);
    r.setProperty('--color-muted', p.muted);
    r.setProperty('--color-tertiary', p.tertiary);
    document.documentElement.setAttribute('data-theme', theme);
  })();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
