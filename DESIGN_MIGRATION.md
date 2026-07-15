---
title: Design Migration Plan — Terminal/CLI to @archisim/design-system
project: vishvapujara
date: 2026-06-01
version: 1.0
status: Draft
---

# Design Migration Plan — Terminal/CLI to @archisim/design-system

## Table of Contents

- [Overview and Approach](#overview-and-approach)
- [Prerequisites](#prerequisites)
- [Phase 1: Design Token Migration](#phase-1-design-token-migration)
- [Phase 2: Typography Migration](#phase-2-typography-migration)
- [Phase 3: Color and Theme System Migration](#phase-3-color-and-theme-system-migration)
- [Phase 4: Atomic Component Updates](#phase-4-atomic-component-updates)
- [Phase 5: Molecule Component Updates](#phase-5-molecule-component-updates)
- [Phase 6: Organism Component Updates](#phase-6-organism-component-updates)
- [Phase 7: Global Styles Update](#phase-7-global-styles-update)
- [Phase 8: Design Pattern Migration](#phase-8-design-pattern-migration)
- [Phase 9: Testing and QA Checklist](#phase-9-testing-and-qa-checklist)
- [Replication Guide](#replication-guide)

---

## Overview and Approach

### Two Systems at a Glance

| Dimension | Current (Terminal/CLI) | Target (@archisim/design-system) |
| :--- | :--- | :--- |
| **Font** | Source Code Pro (monospace only) | Roboto (body) + Roboto Mono (labels/code) |
| **Border radius** | `0` — all sharp corners | `6px` / `8px` / `14px` — rounded |
| **Color accent** | `#50C878` (green, dark) / `#2ea854` (green, light) | `#8ab8ff` (blue, dark) / `#004fc9` (blue, light) |
| **Themes** | 4 palettes: `dark`, `light`, `dark_lux`, `light_lux` | 2 themes: `archisim-dark`, `archisim-light` |
| **Theme attribute** | `data-theme="dark"` or `"light"` on `<html>` | `data-theme="archisim-dark"` or `"archisim-light"` on `<html>` |
| **CSS injection** | JS `setProperty` at runtime via `ThemeScript` + `ThemeContext` | Static CSS variables via `import '@archisim/design-system/styles/global.css'` |
| **Buttons** | Pseudo-content bracket notation `[ Label ]`, no border, transparent bg | `.btn` classes with explicit variant modifiers |
| **Cards** | `1px solid --color-muted` border, `::before` floating label via `data-title` | `.card` class with `.card-body` / `.card-actions` structure |
| **Tags/Badges** | Plain `1px solid --color-border`, uppercase, letter-spaced | `.badge` class with semantic variants |
| **Max width** | `--max-width-sm: 800px`, `--max-width-md: 1200px` | `--maxw: 1080px`, `--gutter: clamp(24px, 4vw, 48px)` |
| **Transitions** | Hardcoded `0.15s linear` throughout | `--duration-base: 220ms`, `--ease-out` tokens |
| **Design patterns** | `$`, `>`, `#` ASCII prefixes; `[ ]` brackets; pipe separators | Design-choice: retained, adapted, or replaced per component |

### Migration Strategy

This migration targets **UI elements only** — colors, typography, borders, spacing tokens, and component visual treatment. The following are explicitly **out of scope** and must not change:

- Page structure and layout (grid columns, section ordering, `min-height` calculations)
- Component hierarchy (Atoms → Molecules → Organisms)
- Component functionality (typewriter effect, theme toggle, pagination logic)
- Routing and data-fetching logic
- `config/*.ts` data files
- SEO metadata

### Phase Execution Order

```mermaid
flowchart TD
    A([Start]) --> B[Phase 1\nDesign Tokens]
    B --> C[Phase 2\nTypography]
    C --> D[Phase 3\nColor & Theme System]
    D --> E[Phase 4\nAtoms]
    E --> F[Phase 5\nMolecules]
    F --> G[Phase 6\nOrganisms]
    G --> H[Phase 7\nGlobal Styles]
    H --> I[Phase 8\nDesign Patterns]
    I --> J[Phase 9\nTesting & QA]
    J --> K([Done])

    style A fill:#222,color:#8ab8ff,stroke:#8ab8ff
    style K fill:#222,color:#8ddb8c,stroke:#8ddb8c
```

*Execute phases sequentially. Each phase builds on the previous. Do not begin Phase 4 before Phase 3 is complete — component CSS files reference the CSS variables established in Phases 1–3.*

> **Note:** Phases 4, 5, and 6 can be parallelised across developers once Phases 1–3 are merged to a shared branch, since each component file is independently scoped via CSS Modules.

---

## Prerequisites

### 1. Install the design system package

```bash
npm install @archisim/design-system@0.1.0
```

Verify the install:

```bash
ls node_modules/@archisim/design-system/styles/
# Expected: global.css (and any component-level CSS files)
```

### 2. Confirm font availability

`@archisim/design-system` uses **Roboto** and **Roboto Mono**. These must be loaded. Add both to `app/layout.tsx` via `next/font/google`:

```typescript
import { Roboto, Roboto_Mono } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-roboto-mono',
  display: 'swap',
});
```

Remove the existing `Source_Code_Pro` import from `app/layout.tsx`.

### 3. Create a migration branch

```bash
git checkout -b feat/archisim-design-migration
```

### 4. Understand the archisim CSS variable scope

The archisim `global.css` scopes its variables under `[data-theme="archisim-dark"]` and `[data-theme="archisim-light"]` selectors (not `:root`). This means variables only resolve when the correct `data-theme` attribute is present on `<html>`. Phase 3 addresses this directly.

### 5. Confirm the popatkaran.css workaround

`app/styles/popatkaran.css` exists as a workaround for a Next.js static export bug where CSS from `'use client'` components is injected as `<script>` rather than `<link>`. This file contains hashed class name overrides. During this migration, equivalent overrides for new archisim-styled client components may need to be added to this file. Keep it in place.

---

## Phase 1: Design Token Migration

### Objective

Map every CSS variable currently defined in `app/styles/globals.css` to its archisim equivalent (or define a local bridge variable). Update the `:root` block. No component file is changed in this phase.

### Variable Mapping Table

#### Color tokens

| Old variable | Old value (dark palette) | Archisim equivalent | Notes |
| :--- | :--- | :--- | :--- |
| `--color-background` | `#0e0f0e` | `--bg-base` | Set via `data-theme` attribute |
| `--color-foreground` | `#d9e8d9` | `--fg-base` | Set via `data-theme` attribute |
| `--color-accent` | `#50C878` | `--color-accent` | **Name collision** — archisim reuses this name with a different value (`#8ab8ff` dark). The archisim token wins if the import is placed correctly. |
| `--color-muted` | `#4d6b4d` | `--fg-accent` (partial) | No direct equivalent. Bridge via local alias. |
| `--color-tertiary` | `#1a201a` | `--bg-inactive` | Closest semantic match for surface/inset backgrounds. |
| `--color-primary` | `= --color-accent` | `--color-accent` | Remove alias; use `--color-accent` directly. |
| `--color-text-primary` | `= --color-foreground` | `--fg-base` | Remove alias; use `--fg-base` directly. |
| `--color-text-secondary` | `color-mix(fg 70%, transparent)` | `color-mix(in srgb, var(--fg-base) 70%, transparent)` | Keep as a local computed alias. |
| `--color-background-alt` | `color-mix(fg 5%, bg)` | `color-mix(in srgb, var(--fg-base) 5%, var(--bg-base))` | Keep as a local computed alias. |
| `--color-hover` | `color-mix(accent 15%, transparent)` | `color-mix(in srgb, var(--color-accent) 15%, transparent)` | Keep as local alias. |
| `--color-active` | `= --color-accent` | `--color-accent` | Remove alias. |
| `--color-border` | `color-mix(fg 20%, transparent)` | `--border-base` | Use archisim border token. |
| `--color-border-accent` | `= --color-accent` | `--color-accent` | Remove alias. |

#### Spacing tokens

The old system uses a `0.25rem` base unit (`--space-unit`). Archisim uses named values. Map as follows:

| Old variable | Old computed value | Archisim equivalent | Action |
| :--- | :--- | :--- | :--- |
| `--space-1` | `0.25rem` (4px) | *(no direct match)* | Keep as local variable |
| `--space-2` | `0.5rem` (8px) | `--space-2` (8px) | **Name collision, same value** — archisim wins |
| `--space-3` | `0.75rem` (12px) | `--space-3` (12px) | **Name collision, same value** — archisim wins |
| `--space-4` | `1rem` (16px) | `--space-4` (16px) | **Name collision, same value** — archisim wins |
| `--space-6` | `1.5rem` (24px) | `--space-6` (24px) | **Name collision, same value** — archisim wins |
| `--space-8` | `2rem` (32px) | `--space-8` (32px) | **Name collision, same value** — archisim wins |
| `--space-12` | `3rem` (48px) | `--space-xl` (approx) | Use `--space-xl` or define local `--space-12` |
| `--space-16` | `4rem` (64px) | `--space-2xl` (approx) | Use `--space-2xl` or define local `--space-16` |

> **Note:** For `--space-2` through `--space-8`, the numeric names and pixel values coincide between both systems. The archisim import sets these in its own scope, so naming conflicts are harmless — the values are identical. Keep using `--space-2` through `--space-8` in component CSS without change.

#### Typography tokens

| Old variable | Old value | Archisim equivalent | Action |
| :--- | :--- | :--- | :--- |
| `--font-mono` | `var(--font-source-code-pro), monospace` | `--font-mono` ('Roboto Mono') | **Name collision** — archisim overrides this. Ensure archisim import loads after `globals.css`. |
| `--font-size-xs` | `0.75rem` (12px) | `--text-xs` (12px) | Use `--text-xs` going forward |
| `--font-size-sm` | `0.875rem` (14px) | `--text-sm` (14px) | Use `--text-sm` going forward |
| `--font-size-base` | `1rem` (16px) | `--text-base` (16px) | Use `--text-base` going forward |
| `--font-size-lg` | `1.15rem` | `--text-lg` (18px) | Use `--text-lg` (minor rounding difference) |
| `--font-size-xl` | `1.35rem` | *(no exact match)* | Define `--font-size-xl` locally or use `--text-lg` |
| `--font-size-2xl` | `1.45rem` | *(no exact match)* | Define `--font-size-2xl` locally for hero/heading use |
| `--font-size-3xl` | `2rem` | *(no exact match)* | Define `--font-size-3xl` locally |
| `--font-weight-normal` | `400` | *(use literal `400`)* | Remove variable; use value directly |
| `--font-weight-bold` | `600` | *(use literal `600`)* | Remove variable; use value directly |
| `--line-height-base` | `1.54` | *(no equivalent)* | Keep as local variable |

#### Layout and border tokens

| Old variable | Old value | Archisim equivalent | Action |
| :--- | :--- | :--- | :--- |
| `--radius` | `0` | `--radius-sm` (6px), `--radius-md` (8px), `--radius-lg` (14px) | Remove `--radius: 0`. Use archisim tokens per component. |
| `--max-width-sm` | `800px` | *(no exact match)* | Keep as local variable |
| `--max-width-md` | `1200px` | *(no exact match, `--maxw: 1080px`)* | Evaluate replacing with `--maxw` or keep local |
| `--max-width-lg` | `1280px` | *(no exact match)* | Keep as local variable |
| `--header-height` | `144px` | *(no equivalent)* | Keep as local variable |
| `--footer-height` | `240px` | *(no equivalent)* | Keep as local variable |
| `--breakpoint-sm` | `768px` | *(no equivalent)* | Keep as local variable |
| `--breakpoint-md` | `1024px` | *(no equivalent)* | Keep as local variable |

### Updated `app/styles/globals.css`

Replace the entire file with the following:

```css
/* ============================================================
   globals.css — Bridge layer between vishvapujara and archisim
   Import order in layout.tsx:
     1. @archisim/design-system/styles/global.css  (sets archisim tokens)
     2. app/styles/globals.css                     (local overrides + bridges)
   ============================================================ */

:root {
  /* ---- Font size scale (local, extends archisim text-* tokens) ---------- */
  --font-size-base: var(--text-base);       /* 16px */
  --font-size-xs:   var(--text-xs);         /* 12px */
  --font-size-sm:   var(--text-sm);         /* 14px */
  --font-size-lg:   var(--text-lg);         /* 18px */
  --font-size-xl:   1.35rem;               /* no archisim match */
  --font-size-2xl:  1.45rem;               /* no archisim match */
  --font-size-3xl:  2rem;                  /* no archisim match */

  /* ---- Font weights (local convenience aliases) ------------------------- */
  --font-weight-normal: 400;
  --font-weight-bold:   600;

  /* ---- Line height ------------------------------------------------------ */
  --line-height-base: 1.54;

  /* ---- Spacing (local extras not covered by archisim) ------------------- */
  --space-unit: 0.25rem;
  --space-1:  calc(var(--space-unit) * 1);   /* 4px  */
  --space-12: calc(var(--space-unit) * 12);  /* 48px */
  --space-16: calc(var(--space-unit) * 16);  /* 64px */
  --space-24: calc(var(--space-unit) * 24);  /* 96px */

  /* ---- Semantic color bridges (computed from archisim primitives) -------- */
  --color-text-secondary:   color-mix(in srgb, var(--fg-base) 70%, transparent);
  --color-background-alt:   color-mix(in srgb, var(--fg-base) 5%, var(--bg-base));
  --color-hover:            color-mix(in srgb, var(--color-accent) 15%, transparent);
  --color-muted:            color-mix(in srgb, var(--fg-base) 50%, transparent);

  /* ---- Layout widths (project-specific, no archisim equivalent) --------- */
  --max-width-sm:  800px;
  --max-width-md:  1200px;
  --max-width-lg:  1280px;

  /* ---- Layout heights --------------------------------------------------- */
  --header-height: 144px;
  --footer-height: 240px;

  /* ---- Breakpoints ------------------------------------------------------ */
  --breakpoint-sm: 768px;
  --breakpoint-md: 1024px;
}

@media (min-width: 768px) {
  :root {
    --footer-height: 144px;
  }
}

/* ---- CSS reset ---------------------------------------------------------- */
* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html,
body {
  max-width: 100vw;
  overflow-x: hidden;
}

body {
  color: var(--fg-base);
  background: var(--bg-base);
  font-family: var(--font-roboto, sans-serif);
  line-height: var(--line-height-base);
}

a {
  color: inherit;
  text-decoration: none;
}

/* ---- Shell layout ------------------------------------------------------- */
.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

#main-content {
  flex: 1;
  width: var(--main-width, 100%);
  max-width: 100%;
  margin: 0 auto;
}
```

---

## Phase 2: Typography Migration

### Objective

Swap the monospace-only font stack for Roboto (body text) and Roboto Mono (code, labels, terminal-style elements). Update `app/layout.tsx` and `app/styles/globals.css`. No component CSS changes are made in this phase.

### Step 1 — Update `app/layout.tsx`

```typescript
// Remove:
import { Source_Code_Pro } from 'next/font/google';

// Add:
import { Roboto, Roboto_Mono } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-roboto-mono',
  display: 'swap',
});
```

Update the `<html>` tag:

```typescript
// Remove:
<html lang="en" className={sourceCodePro.variable} suppressHydrationWarning>

// Add:
<html
  lang="en"
  className={`${roboto.variable} ${robotoMono.variable}`}
  suppressHydrationWarning
>
```

### Step 2 — Font roles

| Context | Font | CSS reference |
| :--- | :--- | :--- |
| Body text, paragraphs, descriptions | Roboto | `var(--font-roboto)` or `var(--font-sans)` if archisim exposes it |
| Code blocks, `<pre>`, inline `<code>` | Roboto Mono | `var(--font-mono)` (archisim sets this to 'Roboto Mono') |
| Navigation links, labels, tags, buttons | Roboto Mono | `var(--font-mono)` — maintains a technical register without full terminal aesthetic |
| Hero title, section headings | Roboto | `var(--font-roboto)` |
| ASCII prefix notation (`$`, `>`, `#`) | Roboto Mono | Use `font-family: var(--font-mono)` on `::before` pseudo-elements only |

### Step 3 — Update `body` rule in `globals.css`

```css
/* Old */
body {
  font-family: var(--font-mono);
}

/* New */
body {
  font-family: var(--font-roboto, sans-serif);
  line-height: var(--line-height-base);
}
```

### Step 4 — Component-level font updates

Each component module CSS that explicitly sets `font-family: var(--font-mono)` must be reviewed:

| Component | Current usage | Action |
| :--- | :--- | :--- |
| `Card.module.css` | `font-family: var(--font-mono)` on `.card` | Change to `var(--font-roboto)` |
| `ArticleContent.module.css` | `font-family: var(--font-mono)` on headings | Change headings to `var(--font-roboto)`, keep `code`/`pre` as `var(--font-mono)` |
| `ContentDetail.module.css` | `font-family: var(--font-mono)` on article body | Change to `var(--font-roboto)` |
| `BackLink.module.css` | `font-family: var(--font-mono)` on link | Keep `var(--font-mono)` — it is a navigation label |
| `Pagination.module.css` | `font-family: var(--font-mono)` on container | Keep `var(--font-mono)` — navigation control |
| `Header.module.css` | Nav links inherit body font | Add explicit `font-family: var(--font-mono)` to `.nav a` for label register |
| `Footer.module.css` | Nav links inherit body font | Add explicit `font-family: var(--font-mono)` to `.nav a` |

> **Tip:** Do not change `font-family` inside `::before` pseudo-elements that render ASCII prefix characters. Those should remain `var(--font-mono)` regardless of their parent element's font.

### Step 5 — Heading scale

The archisim system does not define heading size tokens directly. Keep the local `--font-size-2xl`, `--font-size-xl` variables defined in Phase 1 for `h1` and `h2` headings used in organisms. Body headings within `ArticleContent` and `ContentDetail` use `var(--text-lg)` and `var(--text-base)` from archisim.

---

## Phase 3: Color and Theme System Migration

### Objective

Replace the 4-palette runtime injection system with archisim's `data-theme` attribute system. The `ThemeContext`, `ThemeScript`, and `theme-palette.ts` must all be updated.

### Architecture before and after

**Current flow:**
1. `ThemeScript` (inline `<script>`) runs before paint, reads `localStorage`, calls `style.setProperty()` for 5 CSS variables on `:root`
2. `ThemeContext` re-runs `applyPalette()` on mount and on toggle, repeating the same `setProperty` calls
3. `data-theme` is set to `"dark"` or `"light"` (used for CSS selectors only in custom code)

**Target flow:**
1. `ThemeScript` (inline `<script>`) runs before paint, reads `localStorage`, sets `data-theme="archisim-dark"` or `"archisim-light"` on `<html>`
2. Archisim's `global.css` activates the correct token set via `[data-theme="archisim-dark"]` / `[data-theme="archisim-light"]` selectors — no JS `setProperty` calls needed
3. `ThemeContext` only toggles the `data-theme` attribute value

### Palette to theme mapping

The 4 palettes collapse to 2 archisim themes. Decide the mapping in `config/theme.ts`:

| Old palette name | Maps to archisim theme | Rationale |
| :--- | :--- | :--- |
| `dark` | `archisim-dark` | Primary dark mode |
| `dark_lux` | `archisim-dark` | Lux dark maps to same base dark theme |
| `light` | `archisim-light` | Primary light mode |
| `light_lux` | `archisim-light` | Lux light maps to same base light theme |

> **Note:** The per-palette color customisation (green accent vs. neutral accent in `dark_lux`) is no longer possible without overriding archisim CSS variables. If the lux palettes are actively used and their distinct accent colors are required, define a `[data-theme="archisim-dark-lux"]` override block in `globals.css` that re-declares `--color-accent` after the archisim import. This is optional scope work and should be decided before starting Phase 3.

### Step 1 — Update `types/config.ts`

```typescript
// Remove:
export type ThemeName = 'dark' | 'light' | 'light_lux' | 'dark_lux';

// Add:
export type ThemeName = 'archisim-dark' | 'archisim-light';
```

Update `ThemeConfig`:

```typescript
export interface ThemeConfig {
  activeLight: ThemeName;  // 'archisim-light'
  activeDark: ThemeName;   // 'archisim-dark'
}
```

### Step 2 — Update `config/theme.ts`

```typescript
export const themeConfig: ThemeConfig = {
  activeLight: 'archisim-light',
  activeDark: 'archisim-dark',
} as const;
```

### Step 3 — Update `theme-palette.ts`

`theme-palette.ts` is no longer needed for runtime color injection since archisim handles colors via CSS. It can be deleted, or kept as a reference/documentation file with a deprecation notice:

```typescript
// theme-palette.ts — DEPRECATED
// Color values are now managed by @archisim/design-system via data-theme attribute.
// This file is retained for reference only. Do not import palettes at runtime.
```

Remove all imports of `palettes` from `ThemeContext.tsx` and `ThemeScript.tsx`.

### Step 4 — Rewrite `components/ThemeScript.tsx`

```typescript
interface ThemeScriptProps {
  activeDark: string;  // 'archisim-dark'
  activeLight: string; // 'archisim-light'
}

export function ThemeScript({ activeDark, activeLight }: ThemeScriptProps) {
  const script = `(function(){
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = stored || (prefersDark ? 'dark' : 'light');
    var themeAttr = mode === 'dark' ? '${activeDark}' : '${activeLight}';
    document.documentElement.setAttribute('data-theme', themeAttr);
  })();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
```

### Step 5 — Rewrite `context/ThemeContext.tsx`

```typescript
'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { TerminalBirdConfig } from '../types/config';

type Mode = 'dark' | 'light';

interface ThemeContextValue {
  theme: Mode;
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
  const [theme, setTheme] = useState<Mode>('dark');

  useEffect(() => {
    const stored = localStorage.getItem('theme') as Mode | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial: Mode = stored || (prefersDark ? 'dark' : 'light');
    setTheme(initial);
    applyTheme(initial, config);
  }, [config]);

  function applyTheme(mode: Mode, cfg: TerminalBirdConfig) {
    const themeAttr = mode === 'dark' ? cfg.theme.activeDark : cfg.theme.activeLight;
    document.documentElement.setAttribute('data-theme', themeAttr);
  }

  function toggleTheme() {
    const next: Mode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    applyTheme(next, config);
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
```

### Step 6 — Update `app/layout.tsx` import order

The archisim `global.css` must be imported **before** `globals.css` and `popatkaran.css` so that local bridge variables can override archisim tokens where needed:

```typescript
import '@archisim/design-system/styles/global.css'; // 1. archisim tokens
import './styles/globals.css';                        // 2. local bridges + overrides
import './styles/popatkaran.css';                     // 3. static-export workarounds
```

### Step 7 — Audit CSS files that reference old color variable names

Run the following to find every file that uses the old variable names:

```bash
grep -r --include="*.css" --include="*.tsx" \
  -e "--color-background\b" \
  -e "--color-foreground\b" \
  -e "--color-muted\b" \
  -e "--color-tertiary\b" \
  -e "--color-primary\b" \
  -e "--color-text-primary\b" \
  -e "--color-border\b" \
  /Users/karan.popat/projects/vishvapujara/components \
  /Users/karan.popat/projects/vishvapujara/app
```

Apply the following find-and-replace across all `.module.css` and `.css` files:

| Find | Replace with | Notes |
| :--- | :--- | :--- |
| `var(--color-background)` | `var(--bg-base)` | |
| `var(--color-foreground)` | `var(--fg-base)` | |
| `var(--color-tertiary)` | `var(--bg-inactive)` | |
| `var(--color-border)` | `var(--border-base)` | |
| `var(--color-primary)` | `var(--color-accent)` | |
| `var(--color-text-primary)` | `var(--fg-base)` | |
| `var(--color-text-secondary)` | `var(--color-text-secondary)` | Defined as local bridge in globals.css — no change needed |
| `var(--color-background-alt)` | `var(--color-background-alt)` | Defined as local bridge — no change needed |
| `var(--color-border-accent)` | `var(--color-accent)` | |
| `var(--color-active)` | `var(--color-accent)` | |
| `var(--color-muted)` | `var(--color-muted)` | Defined as local bridge — no change needed |

---

## Phase 4: Atomic Component Updates

Each subsection lists the exact file, what changes, and the replacement CSS. Changes are **CSS Module files only** unless the TSX is also noted.

### 4.1 Button (`components/atoms/Button.module.css`)

**Current behavior:** Bracket notation `[ Label ]` via pseudo-content, transparent background, green accent color.

**Target behavior:** Use archisim `.btn` class system. The bracket notation is a **design-choice element** — see Phase 8 for the decision matrix. Below shows the archisim-native approach; Phase 8 provides the retention approach.

```css
/* Button.module.css — archisim-native approach */

.button {
  /* Composable with archisim .btn .btn--solid or .btn--soft */
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: var(--text-sm);
  background: var(--color-accent);
  color: var(--on-accent);
  padding: var(--space-2) var(--space-4);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: opacity var(--duration-base) var(--ease-out);
  display: inline-flex;
  align-items: center;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.button:hover {
  opacity: 0.85;
}

.button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.secondary {
  background: transparent;
  color: var(--color-accent);
  border: 1px solid var(--border-base);
}

.secondary:hover {
  background: var(--color-hover);
}
```

If the bracket notation must be retained, see Phase 8, section 8.1.

> **TSX note:** No changes to `Button.tsx` are needed — the variant prop system remains unchanged.

### 4.2 Card (`components/atoms/Card.module.css`)

**Current behavior:** `1px solid --color-muted` border, sharp corners, floating `data-title` label via `::before`.

**Target behavior:** Rounded corners using `--radius-md`, `--border-base` for border color. Floating label retained (archisim has no built-in equivalent).

```css
/* Card.module.css */

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  font-family: var(--font-roboto, sans-serif);
  text-decoration: none;
  color: var(--fg-base);
  transition: box-shadow var(--duration-base) var(--ease-out);
  height: 100%;
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  min-width: 0;
  overflow-wrap: break-word;
  background: var(--bg-base);
}

.card:hover {
  box-shadow: 0 4px 16px color-mix(in srgb, var(--color-accent) 12%, transparent);
  border-color: var(--color-accent);
}

/* Floating label — retained from original design */
.card[data-title]::before {
  content: attr(data-title);
  position: absolute;
  top: calc(var(--space-2) * -1.25);
  left: var(--space-3);
  padding: 0 var(--space-3);
  background-color: var(--bg-base);
  color: var(--color-accent);
  font-size: var(--text-sm);
  font-weight: 600;
  font-family: var(--font-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: var(--radius-sm);
}
```

### 4.3 Tag (`components/atoms/Tag.module.css`)

**Current behavior:** Plain border, uppercase, letter-spaced, muted color.

**Target behavior:** Map to archisim `.badge` visual style — use `--bg-selection` as background, rounded with `--radius-full`.

```css
/* Tag.module.css */

.tag {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--fg-base);
  background: var(--bg-selection);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-full);
  padding: 2px var(--space-3);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-decoration: none;
  transition:
    color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    background var(--duration-base) var(--ease-out);
  display: inline-block;
}

.tag:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 10%, var(--bg-base));
}
```

### 4.4 Logo (`components/atoms/Logo.module.css`)

```css
/* Logo.module.css */

.logo {
  font-weight: 700;
  font-family: var(--font-mono);
  color: var(--fg-base);
  font-size: var(--text-lg);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
```

### 4.5 Icon (`components/atoms/Icon.module.css`)

```css
/* Icon.module.css */

.icon {
  font-family: var(--font-mono);
  color: var(--color-accent);
  display: inline-block;
}

.icon.sm { font-size: var(--text-lg); }
.icon.md { font-size: var(--font-size-2xl); }
.icon.lg { font-size: 2rem; }
```

### 4.6 ThemeSwitcher (`components/atoms/ThemeSwitcher.module.css`)

```css
/* ThemeSwitcher.module.css */

.switcher {
  background: none;
  border: none;
  color: var(--fg-base);
  font-family: var(--font-mono);
  font-size: var(--text-base);
  cursor: pointer;
  padding: 0;
  transition: color var(--duration-base) var(--ease-out);
}

.switcher:hover {
  color: var(--color-accent);
}
```

> **TSX note:** `ThemeSwitcher.tsx` calls `useTheme()` from `ThemeContext`. No JSX changes are needed — the toggle logic is unchanged.

### 4.7 BackLink (`components/atoms/BackLink.module.css`)

```css
/* BackLink.module.css */

.backLink {
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-base);
  text-align: center;
}

.backLink a {
  color: var(--fg-base);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: color var(--duration-base) var(--ease-out);
}

/* Bracket notation retained — see Phase 8 for decision */
.backLink a::before { content: '[ '; }
.backLink a::after  { content: ' ]'; }

.backLink a:hover {
  color: var(--color-accent);
}
```

### 4.8 Pagination (`components/atoms/Pagination.module.css`)

```css
/* Pagination.module.css */

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-8) var(--space-4);
  font-family: var(--font-mono);
}

.pages {
  display: flex;
  gap: var(--space-2);
  align-items: center;
}

.link {
  color: var(--fg-base);
  text-decoration: none;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  transition: color var(--duration-base) var(--ease-out),
              background var(--duration-base) var(--ease-out);
}

.link:hover {
  color: var(--color-accent);
  background: var(--color-hover);
}

.current {
  color: var(--color-accent);
  font-weight: 600;
  padding: var(--space-2) var(--space-3);
  background: color-mix(in srgb, var(--color-accent) 12%, transparent);
  border-radius: var(--radius-sm);
}
```

### 4.9 Section (`components/atoms/Section.module.css`)

No color variables used — layout-only. No changes required.

### 4.10 SkipLink (`components/atoms/SkipLink.module.css`)

This file uses non-standard variable names (`--accent-primary`, `--bg-primary`, `--spacing-3`, `--radius-md`). Update to archisim variables:

```css
/* SkipLink.module.css */

.skipLink {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-accent);
  color: var(--on-accent);
  padding: var(--space-3) var(--space-4);
  text-decoration: none;
  font-weight: 600;
  font-family: var(--font-mono);
  z-index: 9999;
  border-radius: 0 0 var(--radius-md) 0;
}

.skipLink:focus {
  top: 0;
}
```

### 4.11 MermaidRenderer (`components/atoms/MermaidRenderer.module.css`)

```css
/* MermaidRenderer.module.css */

.mermaid {
  overflow-x: auto;
  padding: var(--space-4);
  background: var(--bg-inactive);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
}
```

### 4.12 CodeCopyButton (`components/atoms/CodeCopyButton.module.css`)

```css
/* CodeCopyButton.module.css */

.button {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  cursor: pointer;
  transition: color var(--duration-base) var(--ease-out);
  z-index: 1;
  border-radius: var(--radius-sm);
}

.button:hover {
  color: var(--color-accent);
}
```

### 4.13 TagList (molecule, but atom-level CSS — `components/molecules/TagList.module.css`)

```css
/* TagList.module.css — layout only, no color changes needed */

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: var(--space-4) 0;
}
```

### 4.14 Summary checklist — atoms

- [ ] `Button.module.css` — updated
- [ ] `Card.module.css` — updated
- [ ] `Tag.module.css` — updated
- [ ] `Logo.module.css` — updated
- [ ] `Icon.module.css` — updated
- [ ] `ThemeSwitcher.module.css` — updated
- [ ] `BackLink.module.css` — updated
- [ ] `Pagination.module.css` — updated
- [ ] `Section.module.css` — no changes needed
- [ ] `SkipLink.module.css` — updated (was using non-standard variables)
- [ ] `MermaidRenderer.module.css` — updated
- [ ] `CodeCopyButton.module.css` — updated
- [ ] `TagList.module.css` — updated
- [ ] `popatkaran.css` — update all hashed class override blocks to match new CSS values

---

## Phase 5: Molecule Component Updates

### 5.1 ProjectCard (`components/molecules/ProjectCard.module.css`)

**Changes:** Replace all `--color-*` tokens, update status indicator colors, add border-radius, update border to `--border-base`.

```css
/* ProjectCard.module.css — key changes shown */

.featured {
  border-color: var(--color-accent) !important;
}

.name {
  font-size: var(--text-base);
  font-weight: 600;
  font-family: var(--font-mono);
}

/* Retain $ prefix — see Phase 8 */
.name::before {
  content: '$ ';
  color: var(--color-accent);
}

.status {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.status.active  { color: var(--color-success); }
.status.beta    { color: var(--color-warning); }

.excerpt {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: var(--space-2) 0 var(--space-4);
}

/* Retain > prefix */
.excerpt::before {
  content: '> ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.tag {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-muted);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-full);
  padding: 2px var(--space-3);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.meta {
  display: flex;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-base);
  align-items: center;
  flex-wrap: wrap;
}

.separator { color: var(--color-accent); }
.stars     { color: var(--color-warning); }
```

> **Status indicator note:** `active` status now maps to `--color-success` (#8ddb8c) and `beta` maps to `--color-warning` (#f2cc81). These are archisim semantic tokens — more meaningful than the old hardcoded `#f5a623`.

### 5.2 PostCard (`components/molecules/PostCard.module.css`)

```css
/* PostCard.module.css — key changes shown */

.title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--fg-base);
}

.title::before {
  content: '$ ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.excerpt {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
}

.excerpt::before {
  content: '> ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.meta {
  display: flex;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-base);
  align-items: center;
}

.separator { color: var(--color-accent); }
```

### 5.3 TestimonialCard (`components/molecules/TestimonialCard.module.css`)

```css
/* TestimonialCard.module.css — key changes shown */

.title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--fg-base);
}

/* Retain opening-quote prefix */
.title::before {
  content: '" ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.excerpt {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
}

.author {
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--border-base);
}

.authorName   { font-weight: 600; color: var(--fg-base); }
.authorRole   { color: var(--color-text-secondary); font-size: var(--text-xs); }
.authorCompany { color: var(--color-text-secondary); font-size: var(--text-xs); }

.meta {
  display: flex;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-base);
  align-items: center;
}

.date { color: var(--color-accent); }
```

### 5.4 StatsCard (`components/molecules/StatsCard.module.css`)

This file uses non-standard variable names (`--border`, `--text-secondary`, `--text`, `--accent`). Replace all:

```css
/* StatsCard.module.css */

.card { padding: var(--space-6); }

.stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--border-base);
}

.stat:last-child { border-bottom: none; }

.statKey {
  font-weight: 500;
  color: var(--color-text-secondary);
}

.statVal {
  font-weight: 600;
  color: var(--fg-base);
}

.accent { color: var(--color-accent); }
```

### 5.5 ProfileCard (`components/molecules/ProfileCard.module.css`)

```css
/* ProfileCard.module.css */

.value {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--fg-base);
}

.description {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
  margin-top: var(--space-2);
}
```

### 5.6 ActionButtons (`components/molecules/ActionButtons.module.css`)

```css
/* ActionButtons.module.css — layout only, update padding unit */

.card    { padding: var(--space-6); }
.actions { display: flex; flex-direction: column; gap: var(--space-3); }
```

### 5.7 ArticleContent (`components/molecules/ArticleContent.module.css`)

This is the richest CSS file in the project. Key changes:

```css
/* ArticleContent.module.css — summary of changes */

.content {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--fg-base);
  /* No font-family override — inherits Roboto from body */
}

.content h1,
.content h2,
.content h3,
.content h4 {
  font-family: var(--font-roboto, sans-serif);
  font-weight: 700;
  color: var(--fg-base);
  margin: var(--space-8) 0 var(--space-3);
  line-height: 1.3;
}

.content h1 { font-size: var(--font-size-2xl); }
.content h2 {
  font-size: var(--font-size-xl);
  border-bottom: 1px solid var(--border-base);
  padding-bottom: var(--space-2);
}
.content h3 { font-size: var(--text-lg); }
.content h4 { font-size: var(--text-base); }

.content a {
  color: var(--color-accent);
  text-decoration: underline;
}

.content code {
  font-family: var(--font-mono);
  font-size: 0.875em;
  background: var(--bg-inactive);
  padding: 1px 4px;
  border: 1px solid var(--border-base);
  border-radius: var(--radius-sm);
}

.content pre {
  background: var(--bg-inactive);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  overflow-x: auto;
  margin: var(--space-4) 0;
}

.content blockquote {
  border-left: 2px solid var(--color-accent);
  padding-left: var(--space-4);
  margin: var(--space-4) 0;
  color: var(--color-muted);
  font-style: italic;
}

.content th {
  background: var(--bg-inactive);
  color: var(--fg-base);
}

.content th,
.content td {
  border: 1px solid var(--border-base);
  padding: var(--space-2) var(--space-3);
}
```

### 5.8 CardGrid (`components/molecules/CardGrid.module.css`)

Layout-only — no color or typography variables. No changes required.

### 5.9 MetaInfo (`components/molecules/MetaInfo.module.css`)

```css
/* MetaInfo.module.css */

.meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: var(--space-4) 0;
}

.item    { white-space: nowrap; }
.separator { margin: 0 var(--space-1); opacity: 0.6; }
```

### 5.10 PageHeader (`components/molecules/PageHeader.module.css`)

```css
/* PageHeader.module.css */

.header { margin-bottom: var(--space-8); }

.category { margin-bottom: var(--space-4); }

.category a {
  color: var(--fg-base);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  text-transform: uppercase;
  transition: color var(--duration-base) var(--ease-out);
}

.category a::before { content: '[ '; }
.category a::after  { content: ' ]'; }
.category a:hover   { color: var(--color-accent); }

.title {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 var(--space-4) 0;
  color: var(--fg-base);
  font-family: var(--font-roboto, sans-serif);
}

.excerpt {
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--color-text-secondary);
  margin: 0;
}
```

### 5.11 VerseCard (`components/molecules/VerseCard.module.css`)

Uses non-standard variables (`--text`, `--text-secondary`). Replace:

```css
/* VerseCard.module.css */

.verseCard  { margin-bottom: var(--space-6); }

.verse {
  font-size: 1.125rem;
  line-height: 1.6;
  margin-bottom: var(--space-4);
  color: var(--fg-base);
}

.transliteration {
  font-style: italic;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
  font-size: 0.95rem;
}

.hindi {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
  font-size: 0.95rem;
}

.english {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}
```

### 5.12 TagList — already covered in Phase 4.13.

### 5.13 Summary checklist — molecules

- [ ] `ProjectCard.module.css` — updated; status indicators use `--color-success` / `--color-warning`
- [ ] `PostCard.module.css` — updated
- [ ] `TestimonialCard.module.css` — updated
- [ ] `StatsCard.module.css` — updated (was using non-standard variables)
- [ ] `ProfileCard.module.css` — updated
- [ ] `ActionButtons.module.css` — updated (padding only)
- [ ] `ArticleContent.module.css` — updated; code/pre use `--bg-inactive`, headings use Roboto
- [ ] `CardGrid.module.css` — no changes needed
- [ ] `MetaInfo.module.css` — updated
- [ ] `PageHeader.module.css` — updated
- [ ] `VerseCard.module.css` — updated (was using non-standard variables)
- [ ] `TagList.module.css` — covered in Phase 4

---

## Phase 6: Organism Component Updates

### 6.1 Header (`components/organisms/Header.module.css`)

The header pipe separator (`repeating-linear-gradient` with `--color-accent`) is a design pattern — see Phase 8, section 8.2. The CSS below retains the pipe separator:

```css
/* Header.module.css */

.header {
  background: var(--bg-base);
  height: var(--header-height);
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--border-base);
}

.container {
  max-width: var(--section-width-wide);
  margin: 0 auto;
  padding: 0 var(--space-8);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  width: 100%;
}

@media (max-width: 767px) {
  .container { gap: var(--space-2); }
}

/* Pipe separator — retained design pattern */
.pipes {
  background: repeating-linear-gradient(
    90deg,
    transparent 0,
    transparent 8px,
    var(--color-accent) 8px,
    var(--color-accent) 10px
  );
  height: 1em;
  width: 52px;
  flex-shrink: 0;
}

.pipes.small { width: 20px; }

.container > :nth-child(3) { flex: 1; }

.nav {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.nav a {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  transition: color var(--duration-base) var(--ease-out);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.nav a::before { content: '[ '; }
.nav a::after  { content: ' ]'; }
.nav a:hover   { color: var(--color-accent); }

@media (max-width: 767px) {
  .container { flex-wrap: wrap; }
  .container > :nth-child(1)  { width: 60px; }
  .container > :nth-child(3)  { flex-grow: 1; }
  .nav { flex-basis: 100%; gap: var(--space-2); }
  .nav a { font-size: 12px; }
  .pipes.small,
  .pipes.endPipes { display: none; }
}
```

### 6.2 Footer (`components/organisms/Footer.module.css`)

```css
/* Footer.module.css */

.footer {
  height: var(--footer-height);
  display: flex;
  align-items: center;
  border-top: 1px solid var(--border-base);
}

.container {
  max-width: var(--section-width-wide);
  margin: 0 auto;
  padding: 0 var(--space-8);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  width: 100%;
}

.nav {
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.nav a {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  transition: color var(--duration-base) var(--ease-out);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.nav a::before { content: '[ '; }
.nav a::after  { content: ' ]'; }
.nav a:hover   { color: var(--color-accent); }

.logoGroup {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  color: var(--fg-base);
}

@media (max-width: 767px) {
  .container {
    flex-direction: column;
    text-align: center;
  }
  .nav { justify-content: center; }
  .nav a { font-size: 12px; }
}
```

### 6.3 Hero (`components/organisms/Hero.module.css`)

```css
/* Hero.module.css */

.hero {
  min-height: calc(100vh - var(--header-height) - var(--footer-height));
  display: flex;
  align-items: center;
}

.container {
  width: 100%;
  padding: 0 var(--space-8);
}

.title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  font-family: var(--font-roboto, sans-serif);
  margin-bottom: var(--space-4);
  color: var(--fg-base);
}

/* Retain $ prefix */
.title::before {
  content: '$ ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.tagline {
  font-size: var(--font-size-xl);
  font-family: var(--font-mono);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2);
  min-height: 2em;
}

/* Retain > prefix */
.tagline::before {
  content: '> ';
  color: var(--color-accent);
}

.cursor {
  color: var(--color-accent);
  animation: blink 1s infinite;
}

@keyframes blink {
  0%,  50%  { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.description {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-8);
  line-height: var(--line-height-base);
  padding-left: var(--space-6);
  border-left: var(--space-1) solid var(--color-accent);
}

.actions {
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
}

@media (min-width: 768px) {
  .container { padding: 0 var(--space-8); }
}
```

> **popatkaran.css update required:** The Hero hashed class overrides in `popatkaran.css` (`.Hero_hero__ykjeX`, `.Hero_title__9AiN_`, etc.) must also be updated to use the new CSS variables. Update each rule to match the above.

### 6.4 CTA (`components/organisms/CTA.module.css`)

```css
/* CTA.module.css */

.section {
  padding: var(--space-16) var(--space-8);
  min-height: 50vh;
}

.content {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  font-family: var(--font-roboto, sans-serif);
  color: var(--fg-base);
  margin: 0;
  text-transform: uppercase;
}

.title::before {
  content: '$ ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.description {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
  margin: 0;
}

.description::before {
  content: '> ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.buttons {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
  flex-wrap: wrap;
}

@media (min-width: 768px) {
  .section { padding: var(--space-24) var(--space-16); }
}
```

### 6.5 Spotlight, CoreServices, Expertise, Certifications, Principles (`*.module.css`)

These five organisms share an identical CSS structure (section header with `# ` prefix, `> ` description prefix). Apply the same changes to all five files:

```css
/* Shared pattern for Spotlight, CoreServices, Expertise, Certifications, Principles */

.section {
  padding: var(--space-16) var(--space-8);
  min-height: 50vh;
}

.header {
  margin-bottom: var(--space-12);
  text-align: center;
}

.title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  font-family: var(--font-roboto, sans-serif);
  color: var(--fg-base);
  margin: 0 0 var(--space-4);
}

.title::before {
  content: '# ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.description {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-base);
  margin: 0;
  text-transform: uppercase;
}

.description::before {
  content: '> ';
  color: var(--color-accent);
  font-family: var(--font-mono);
}

@media (min-width: 768px) {
  .section { padding: var(--space-24) var(--space-16); }
}
```

Note: `Spotlight.module.css` uses `'# '` as the prefix and does not have a `.header` wrapper — apply the title/description rules directly without the `.header` selector.

### 6.6 ContentDetail (`components/organisms/ContentDetail.module.css`)

The article body uses many `:global()` selectors targeting rendered Markdown. Key variable replacements:

```css
/* ContentDetail.module.css — key changes */

.article :global(div)  { color: var(--fg-base); }

.article :global(h1),
.article :global(h2),
.article :global(h3),
.article :global(h4) {
  color: var(--fg-base);
  font-family: var(--font-roboto, sans-serif);
  font-weight: 700;
}

.article :global(h1) {
  border-bottom: 1px solid var(--color-accent);
  padding-bottom: var(--space-2);
}

.article :global(li::marker) { color: var(--color-accent); }

.article :global(code) {
  background: var(--color-background-alt);
  border: 1px solid var(--border-base);
  border-radius: var(--radius-sm);
  color: var(--color-accent);
}

.article :global(pre) {
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-md);
  overflow-x: auto;
}

.article :global(.mermaid) {
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-md);
}

.article :global(blockquote) {
  border-left: 2px solid var(--color-accent);
  color: var(--color-muted);
}

.article :global(a)       { color: var(--color-accent); }
.article :global(a:hover) { color: var(--fg-base); }

.article :global(hr) {
  border-top: 1px solid var(--border-base);
  margin: var(--space-8) 0;
}

.article :global(th),
.article :global(td) {
  border-left: 1px solid var(--color-accent);
  border-right: 1px solid var(--color-accent);
}

.article :global(thead th) { color: var(--color-accent); }

/* Category links */
.category a {
  font-family: var(--font-mono);
  color: var(--fg-base);
  text-transform: uppercase;
  transition: color var(--duration-base) var(--ease-out);
}
.category a::before { content: '[ '; }
.category a::after  { content: ' ]'; }
.category a:hover   { color: var(--color-accent); }
```

### 6.7 ArticleGrid, ProjectGrid, TestimonialGrid, CategoryGrid

These grid organisms are primarily layout containers. Changes are limited to:

- Replace `var(--color-foreground)` → `var(--fg-base)` in `.backLink a`
- Replace `var(--color-border)` → `var(--border-base)` if present
- Update transition durations from hardcoded `0.15s linear` → `var(--duration-base) var(--ease-out)`
- Apply identical `backLink` treatment across all four files:

```css
.backLink a {
  color: var(--fg-base);
  font-family: var(--font-mono);
  text-transform: uppercase;
  transition: color var(--duration-base) var(--ease-out);
}
.backLink a::before { content: '[ '; }
.backLink a::after  { content: ' ]'; }
.backLink a:hover   { color: var(--color-accent); }
```

### 6.8 StatsGrid (`components/organisms/StatsGrid.module.css`)

Layout-only — no color variables. No changes required.

### 6.9 Summary checklist — organisms

- [ ] `Header.module.css` — updated; border-bottom added; transition updated
- [ ] `Footer.module.css` — updated; border-top added
- [ ] `Hero.module.css` — updated
- [ ] `CTA.module.css` — updated
- [ ] `Spotlight.module.css` — updated
- [ ] `CoreServices.module.css` — updated
- [ ] `Expertise.module.css` — updated
- [ ] `Certifications.module.css` — updated
- [ ] `Principles.module.css` — updated
- [ ] `ContentDetail.module.css` — updated; `:global()` selectors updated
- [ ] `ArticleGrid.module.css` — updated (backLink only)
- [ ] `ProjectGrid.module.css` — updated (backLink only)
- [ ] `TestimonialGrid.module.css` — updated (backLink only)
- [ ] `CategoryGrid.module.css` — updated (backLink only)
- [ ] `StatsGrid.module.css` — no changes needed
- [ ] `popatkaran.css` — update Hero hashed class overrides to new variable names

---

## Phase 7: Global Styles Update

### Objective

Finalize the import chain, clean up unused variables and declarations, and ensure `popatkaran.css` reflects all CSS changes made to `'use client'` components.

### Step 1 — Final `app/layout.tsx` import order

```typescript
// app/layout.tsx — final import order
import '@archisim/design-system/styles/global.css'; // archisim tokens (must be first)
import './styles/globals.css';                        // local bridge + project variables
import './styles/popatkaran.css';                     // client-component CSS workaround
```

### Step 2 — Remove the `sourceCodePro.variable` className from `<html>`

```typescript
// Remove from <html>:
className={sourceCodePro.variable}

// Replace with:
className={`${roboto.variable} ${robotoMono.variable}`}
```

### Step 3 — Update `popatkaran.css` for all `'use client'` components

The following hashed blocks in `popatkaran.css` reference old variable names. Update each:

| Hashed class | Variable to update | New value |
| :--- | :--- | :--- |
| `.ThemeSwitcher_switcher__Ur8Uy` | `color: var(--color-foreground)` | `color: var(--fg-base)` |
| `.ThemeSwitcher_switcher__Ur8Uy` | `font-family: var(--font-mono)` | unchanged (Roboto Mono) |
| `.ThemeSwitcher_switcher__Ur8Uy:hover` | `color: var(--color-accent)` | unchanged |
| `.CodeCopyButton_button__9c9zP` | `color: var(--color-text-secondary)` | unchanged (bridge variable) |
| `.Button_button__kIsSV` | `color: var(--color-accent)` | unchanged |
| `.Button_button__kIsSV:hover` | `color: var(--color-foreground)` | `color: var(--fg-base)` |
| `.Button_secondary__t4A2l` | `color: var(--color-text-secondary)` | unchanged (bridge variable) |
| `.Hero_title__9AiN_::before` | `color: var(--color-accent)` | unchanged |
| `.Hero_tagline__4zgb6` | `color: var(--color-text-secondary)` | unchanged (bridge variable) |
| `.Hero_cursor__DYC97` | `color: var(--color-accent)` | unchanged |
| `.Hero_description__2gGpB` | `color: var(--color-text-secondary)` | unchanged |
| `#hero-title::before` | `color: var(--color-accent)` | unchanged |

Also update the `Button` styles in `popatkaran.css` to include `border-radius: var(--radius-sm)` and `padding: var(--space-2) var(--space-4)` if the archisim-native button approach (Phase 4.1) is chosen.

### Step 4 — Remove `--radius: 0` from any remaining CSS files

Run:

```bash
grep -r "--radius: 0" /Users/karan.popat/projects/vishvapujara/app \
  /Users/karan.popat/projects/vishvapujara/components
```

Replace every instance of `border-radius: var(--radius)` with the appropriate archisim token (`--radius-sm`, `--radius-md`, or `--radius-lg`) based on the component context.

### Step 5 — Audit for any remaining non-standard variable names

Run a final sweep for any variable names that were not part of the original system and may have been introduced inconsistently:

```bash
grep -r --include="*.css" \
  -e "\-\-border\b" \
  -e "\-\-text\b" \
  -e "\-\-text-secondary\b" \
  -e "\-\-accent\b" \
  -e "\-\-bg-primary\b" \
  -e "\-\-accent-primary\b" \
  -e "\-\-spacing-" \
  /Users/karan.popat/projects/vishvapujara
```

These were found in `StatsCard.module.css`, `VerseCard.module.css`, and `SkipLink.module.css` (already addressed in Phases 4 and 5).

---

## Phase 8: Design Pattern Migration

This phase addresses the visual language elements that define the terminal/CLI aesthetic. For each pattern, a decision must be made: **retain**, **adapt**, or **replace** with an archisim equivalent.

### Decision matrix

| Pattern | Current implementation | Recommendation | Rationale |
| :--- | :--- | :--- | :--- |
| Bracket notation `[ Label ]` | `::before`/`::after` pseudo-content on buttons, nav links, backLinks | **Retain** | Core brand identity; works independently of color system |
| `$` prefix on titles | `::before { content: '$ ' }` with `--color-accent` | **Retain** | Distinctive typographic mark; font changes to Roboto Mono on pseudo |
| `>` prefix on taglines/descriptions | `::before { content: '> ' }` | **Retain** | Consistent with `$` prefix; harmless in new design |
| `#` prefix on section titles | `::before { content: '# ' }` | **Retain** | Visual consistency with other prefix marks |
| `"` prefix on testimonials | `::before { content: '" ' }` | **Retain** | Semantic and meaningful for quotes |
| Pipe separator in header | `repeating-linear-gradient` with `--color-accent` | **Retain** | Unique visual marker; color updates to new accent automatically |
| Status indicators `●` / `◐` / `○` | Text characters, colored via status class | **Adapt** | Replace `--color-accent` color with `--color-success`; keep character |
| Blinking cursor `|` in hero | CSS animation on `.cursor` | **Retain** | Functional for typewriter effect; no archisim equivalent |
| Uppercase + letter-spacing on labels | `text-transform: uppercase; letter-spacing: 0.05em` | **Retain** | Works with Roboto Mono |
| `border-left` accent on hero description | `border-left: 1px solid --color-accent` | **Retain** | Compositional element, not terminal-specific |
| Floating card label (`data-title::before`) | Absolute-positioned `::before` | **Retain** | Archisim `.card` has no built-in equivalent; effect is valuable |

### 8.1 Bracket notation — retention approach

If keeping `[ ]` brackets on buttons (rather than using archisim `.btn` classes), the `Button.module.css` implementation from the original system works correctly. Update only the variable names:

```css
/* Button.module.css — bracket retention approach */

.button {
  font: inherit;
  font-family: var(--font-mono);
  font-weight: 600;
  background: transparent;
  color: var(--color-accent);
  padding: 0;
  border: none;
  cursor: pointer;
  transition: color var(--duration-base) var(--ease-out);
  display: inline-block;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.button::before { content: '[ '; }
.button::after  { content: ' ]'; }

.button:hover { color: var(--fg-base); }

.button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.secondary { color: var(--color-text-secondary); }
```

### 8.2 Pipe separator — no code change needed

The pipe separator uses `var(--color-accent)` in its gradient already. When archisim sets `--color-accent` to `#8ab8ff` (dark) or `#004fc9` (light), the pipes automatically update to the blue accent. No code change required beyond Phase 1's variable migration.

### 8.3 Status indicators

Replace the hardcoded `#f5a623` orange in `ProjectCard.module.css` with the archisim warning token:

```css
/* Old */
.status.beta { color: #f5a623; }

/* New */
.status.active { color: var(--color-success); }  /* #8ddb8c */
.status.beta   { color: var(--color-warning); }  /* #f2cc81 */
```

The `●` and `○` characters remain unchanged — they are text content, not CSS.

### 8.4 Patterns to reconsider (optional future work)

The following patterns are retained in this migration but could be replaced with archisim equivalents in a future pass:

| Pattern | Archisim alternative |
| :--- | :--- |
| `[ Label ]` button | `.btn .btn--ghost` with monospace font |
| Floating card label | `.badge` positioned absolutely on `.card` |
| Plain tag pill | `.badge .badge--soft-info` or similar |
| ASCII section prefix `#` | `--grad-text` gradient on heading |

These replacements would move the design further into the archisim visual language but are not part of this migration's scope.

---

## Phase 9: Testing and QA Checklist

### Per-page visual review

For each page, verify in both `archisim-dark` and `archisim-light` themes:

**Home page (`/`)**

- [ ] Background color matches `--bg-base` for the active theme
- [ ] Hero title renders in Roboto, `$ ` prefix in Roboto Mono, correct accent color
- [ ] Typewriter tagline has `> ` prefix and blinking cursor
- [ ] Hero description has left accent border
- [ ] CTA buttons render correctly (bracket or solid style per Phase 8.1 decision)
- [ ] All section headers have correct prefix characters

**About page (`/about`)**

- [ ] `body:has([data-page="about"]) section` padding rule in `popatkaran.css` still applies
- [ ] CoreServices, Expertise, Principles, Certifications cards have rounded corners
- [ ] Card floating labels (`data-title`) position correctly on rounded cards
- [ ] CTA buttons render correctly

**Projects page (`/projects`) and project detail**

- [ ] Project cards have correct border-radius
- [ ] `featured` card has accent border
- [ ] Status indicators: `active` is green (`--color-success`), `beta` is amber (`--color-warning`)
- [ ] Tags are pill-shaped with `--radius-full`
- [ ] `[ back ]` link renders correctly

**Articles page (`/articles`) and article detail**

- [ ] Article content headings render in Roboto
- [ ] `code` and `pre` blocks render in Roboto Mono with `--bg-inactive` background
- [ ] Blockquote has left accent border
- [ ] Tables use `--border-base` border color
- [ ] Mermaid diagrams render inside `--bg-inactive` container with rounded border

**Testimonials page (`/testimonials`)**

- [ ] Testimonial cards show `" ` prefix on title
- [ ] Author section has `--border-base` bottom border

**404 page**

- [ ] Buttons render correctly
- [ ] Background and text use archisim tokens

### Theme switching tests

- [ ] Toggle from dark to light — all colors update immediately (no flash)
- [ ] Refresh page in light mode — light mode persists (localStorage + ThemeScript)
- [ ] Refresh page in dark mode — dark mode persists
- [ ] OS preference dark → load page without stored preference → dark theme applies
- [ ] OS preference light → load page without stored preference → light theme applies
- [ ] `data-theme` attribute value on `<html>` is `"archisim-dark"` or `"archisim-light"` (not `"dark"` / `"light"`)

### Responsive tests

At each breakpoint (`767px`, `768px`, `1024px`):

- [ ] Header collapses correctly; pipe separators hide on mobile
- [ ] Footer stacks vertically on mobile
- [ ] Card grids reflow from 3 columns → 1 column
- [ ] Hero text remains readable at all widths
- [ ] Floating card labels do not overflow their card containers

### Accessibility tests

- [ ] Skip link is visible on focus and uses `--color-accent` / `--on-accent` for contrast
- [ ] All interactive elements have a visible `:focus-visible` outline using `--color-accent`
- [ ] Color contrast ratio for `--fg-base` on `--bg-base` meets WCAG AA (4.5:1 minimum) — verify for both themes
- [ ] Color contrast ratio for `--color-text-secondary` on `--bg-base` meets WCAG AA
- [ ] Theme toggle button is keyboard-accessible

### Build tests

```bash
npm run build
```

- [ ] Build completes without errors
- [ ] No CSS variable resolution warnings in browser console
- [ ] No `undefined` CSS variable values (visible as empty/invisible elements)
- [ ] `popatkaran.css` hashed classes still match the compiled CSS Module output

> **Warning:** If Next.js static export is used (`output: 'export'` in `next.config.ts`), the `'use client'` CSS injection bug will persist. After any change to `Button.tsx`, `Hero.tsx`, `ThemeSwitcher.tsx`, or `CodeCopyButton.tsx`, verify that `popatkaran.css` is updated to reflect the new compiled variable values.

---

## Replication Guide

A condensed step-by-step procedure for applying this same migration to a new repository built on the same terminal/CLI system. Follow each step in order.

### Setup (15 min)

1. `npm install @archisim/design-system@0.1.0`
2. Confirm `node_modules/@archisim/design-system/styles/global.css` exists
3. Add `Roboto` and `Roboto_Mono` imports to `app/layout.tsx` via `next/font/google`
4. Remove the `Source_Code_Pro` import from `app/layout.tsx`
5. Update `<html>` className to use `${roboto.variable} ${robotoMono.variable}`
6. Create a migration branch: `git checkout -b feat/archisim-design-migration`

### Token layer (30 min)

7. Update `app/layout.tsx` import order: archisim CSS → `globals.css` → `popatkaran.css`
8. Rewrite `app/styles/globals.css` using the Phase 1 template (bridge variables, remove old palette injection variables, keep layout/height/breakpoint locals)
9. Run the grep audit from Phase 3, Step 7 to find all files using old variable names

### Theme system (45 min)

10. Update `types/config.ts`: change `ThemeName` to `'archisim-dark' | 'archisim-light'`
11. Update `config/theme.ts`: set `activeLight: 'archisim-light'`, `activeDark: 'archisim-dark'`
12. Deprecate `theme-palette.ts` (do not delete if other code imports it — add notice comment)
13. Rewrite `components/ThemeScript.tsx` to set `data-theme` attribute directly (no `setProperty` calls)
14. Rewrite `context/ThemeContext.tsx` to call `setAttribute('data-theme', ...)` instead of `applyPalette`
15. Verify in browser: toggle theme, check `<html data-theme>` value changes to `archisim-dark` / `archisim-light`

### Variable replacement sweep (60 min)

16. Find-and-replace across all `.module.css` files using the Phase 3, Step 7 table
17. Specifically target files with non-standard variables: `StatsCard.module.css`, `VerseCard.module.css`, `SkipLink.module.css`
18. Remove all `border-radius: var(--radius)` (old zero-radius token) and replace with archisim `--radius-sm` / `--radius-md` per component

### Component updates (2–3 hours)

19. Update all 12 atom CSS module files (Phase 4 — follow the checklist)
20. Update all 13 molecule CSS module files (Phase 5 — follow the checklist)
21. Update all 15+ organism CSS module files (Phase 6 — follow the checklist)
22. For shared organism pattern (Spotlight / CoreServices / Expertise / Certifications / Principles), apply the Phase 6.5 template once and copy to all five files
23. Update `popatkaran.css` hashed class blocks to match new variable names (Phase 7, Step 3 table)

### Design patterns (30 min)

24. Decide bracket notation strategy (retain or replace) per Phase 8.1
25. Update status indicators to use `--color-success` and `--color-warning` (Phase 8.3)
26. No code change needed for pipe separator — accent color updates automatically

### QA (60 min)

27. Run `npm run build` — resolve any errors
28. Open in browser, toggle between themes, check `data-theme` attribute
29. Step through every page in the Phase 9 per-page checklist
30. Test responsive breakpoints at 375px, 768px, 1024px, 1440px
31. Run accessibility contrast check on both themes
32. Commit: `git add -p && git commit -m "feat: migrate UI to @archisim/design-system v0.1.0"`

---

*Document generated: 2026-06-01. Applies to vishvapujara at commit `224bf91`. Review this document against the codebase if significant refactoring has occurred since that commit.*
