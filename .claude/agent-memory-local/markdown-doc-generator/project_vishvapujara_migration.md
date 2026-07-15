---
name: vishvapujara-archisim-migration
description: Design migration plan context for vishvapujara — terminal/CLI to @archisim/design-system v0.1.0
metadata:
  type: project
---

vishvapujara is a Next.js 16 / React 19 / TypeScript portfolio site with a terminal/CLI aesthetic being migrated to @archisim/design-system v0.1.0.

**Why:** Owner wants to replace the green-accent monospace terminal look with the archisim blue-accent rounded design system while keeping all layout, structure, and functionality unchanged.

**How to apply:** When asked about this project's design, styling, or component updates, reference the DESIGN_MIGRATION.md at the repo root. Migration has been planned but not yet executed as of 2026-06-01 (commit 224bf91).

Key facts:
- Source: CSS Modules + CSS Variables, no Tailwind, no UI framework
- 4 palettes (dark/light/dark_lux/light_lux) collapse to 2 archisim themes (archisim-dark/archisim-light)
- `popatkaran.css` is a workaround for a Next.js static export bug with 'use client' component CSS — must be kept and updated alongside component changes
- ThemeScript + ThemeContext handle theme switching; ThemeContext currently calls setProperty() for 5 variables; target is to just toggle data-theme attribute
- 42 components: 14 atoms, 13 molecules, 15+ organisms
- Design patterns to retain: bracket notation [ ], $ / > / # prefixes, pipe separators, floating card labels via data-title::before
- Status indicators: active → --color-success, beta → --color-warning (archisim semantic tokens)
- Non-standard variables found in StatsCard, VerseCard, SkipLink (--border, --text, --accent, --accent-primary, --spacing-*) — all addressed in migration plan

[[vishvapujara-user-profile]]
