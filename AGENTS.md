# AGENTS.md — Darpan Black News Portal (Next.js Reconstruction)

## 1. Project Context & Directory Topology
- **Workspace Root:** `../` (Parent directory: `Darpan project`)
- **Reference Source (Read-Only):** `../rstheme.com/` — Complete local mirror of the WordPress theme `Darpan Black` (`https://rstheme.com/products/wordpress/darpan/darpan-black/`) captured via Cyotek WebCopy. Contains exact HTML DOM structures, CSS stylesheets, fonts, JS behaviors, and media assets.
- **Target Application:** `./` (`darpan-news`) — Next.js (App Router) + TypeScript + Tailwind CSS v4.
- **Target Language:** **100% Spanish (Español - `es`)**. Zero English UI text, placeholder copy, dates, or metadata may remain in the final build.

## 2. Core Engineering Mandates
1. **100% Pixel-Accurate UI Fidelity:**
   - Do NOT redesign, modernize, simplify, or "improve" the layout.
   - Extract exact hex colors (dark mode backgrounds, card surfaces, borders, red/accent badges), typography scales, font families, border radii, box shadows, grid column ratios, and responsive breakpoints directly from the CSS/HTML files in `../rstheme.com/`.
2. **Strict Spanish Localization (`es`):**
   - Every visible string—navigation links, breaking news tickers, category badges, author labels, date formats (e.g., *30 de noviembre de 2026*), search placeholders, breadcrumbs, pagination, newsletter forms, and footer links—must be written in natural, idiomatic journalistic Spanish.
   - Set `<html lang="es">` in `src/app/layout.tsx`.
3. **1:1 Route & URL Parity:**
   - Inspect all internal `<a href="...">` links inside `../rstheme.com/` HTML files and replicate the exact URL hierarchy in Next.js App Router (e.g., `/`, `/category/[slug]`, `/[slug]` or `/news/[slug]`, `/author/[slug]`, `/tag/[slug]`, `/about`, `/contact`, etc.).
   - Ensure zero dead links (`#` links from the static scrape must route to real, functional pages or interactive UI states).
4. **Asset & Media Integrity:**
   - Copy all required images, SVGs, favicons, and local fonts from `../rstheme.com/` into `public/assets/` preserving clean folder organization.
   - Never leave broken `/wp-content/...` paths or external hotlinks pointing to `rstheme.com`.

## 3. Architecture & Code Standards
- **Framework:** Next.js App Router (`src/app/`), TypeScript (`strict: true`).
- **Styling:** Tailwind CSS configured with custom CSS variables mapped to Darpan Black's exact design tokens (`--bg-primary`, `--bg-card`, `--accent-primary`, `--text-muted`, etc.).
- **Data Layer:** Create a strongly typed mock/seed data architecture in `src/data/` (`articles.ts`, `categories.ts`, `navigation.ts`, `authors.ts`) containing rich Spanish news articles, realistic Spanish headlines, excerpts, full rich-text article bodies, and mapped local images.
- **Component Modularity:** Decompose the UI cleanly into `src/components/`:
  - `layout/` (`TopBar`, `Header`, `Navbar`, `BreakingTicker`, `Footer`, `MobileDrawer`)
  - `home/` (Hero Grid, Trending Slider, Category Split Blocks, Video News Section, Sidebar Widgets)
  - `article/` (`ArticleHeader`, `ArticleBody`, `ShareBar`, `AuthorBox`, `RelatedPosts`, `CommentsSection`)
  - `shared/` (`PostCard`, `CategoryBadge`, `PostMeta`, `Pagination`, `NewsletterWidget`, `AdBanner`)
- **Interactive Parity:** Replicate all JS-driven behaviors found in `../rstheme.com/` (live breaking news ticker marquee/controls, sticky header on scroll, search overlay modal, mobile off-canvas menu, dark/category tabs, video modal/player, and carousel sliders) using lightweight React client components (`"use client"`).

## 4. Verification Protocol Before Completing Any Task
- Run `npm run build` and `npx tsc --noEmit` to verify zero TypeScript or Next.js build errors.
- Audit all rendered pages to confirm:
  1. Zero English strings exist in the DOM.
  2. All images resolve from `public/` with zero 404s.
  3. Desktop (`1440px`), Tablet (`1024px`), and Mobile (`375px`) viewports match `../rstheme.com/` structure without horizontal overflow.