# AGENTS.md

Guidance for AI coding agents continuing work on this portfolio repository.

## 1. Project Purpose & Confirmed Identity

This repository is a responsive, single-page personal portfolio built with React and Vite.

- **Confirmed Name:** Ashwin Bolne
- **Confirmed Professional Title:** Cybersecurity & AI Engineer
- **Source of Truth:** `src/data/profile.js`

All other personal details (biography, email, location, links, research areas, skills, projects, experience, and certifications) are currently intentional placeholders pending verified input from the repository owner.

---

## 2. Technology Stack & Installed Dependencies

From `package.json` (`"type": "module"`):

- **UI Framework:** `react` (`^19.3.1`), `react-dom` (`^19.3.1`) — JavaScript (`.jsx`/`.js`)
- **Build Tool:** `vite` (`^8.4.0`), `@vitejs/plugin-react` (`^6.3.0`)
- **Styling:** `tailwindcss` (`^4.3.5`), `@tailwindcss/vite` (`^4.3.5`)
- **Animations:** `motion` (`^14.14.0`, imported from `motion/react`)
- **Icons:** `lucide-react` (`^1.87.0`)
- **Linting & Editor Types:** `oxlint` (`^1.94.0`), `@types/react` (`^19.3.0`), `@types/react-dom` (`^19.3.0`)

Do not install additional packages unless explicitly requested.

---

## 3. Project Directory Structure

```text
.
├── .gitignore                 # Excludes node_modules, dist, dist-ssr, *.local, .env, .env.*
├── .oxlintrc.json             # Oxlint config (react + oxc plugins)
├── AGENTS.md                  # Agent instructions (this file)
├── README.md                  # Default Vite starter README
├── index.html                 # Document shell, SEO & Open Graph placeholder metadata
├── package.json               # Scripts and dependencies
├── package-lock.json
├── vite.config.js             # React + @tailwindcss/vite plugins
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.jsx                # Root composition: MotionConfig, LazyMotion, skip link, layout, sections
    ├── App.css                # Unused Vite template CSS (not imported)
    ├── index.css              # Tailwind v4 import, @theme inline mapping, @layer base & components
    ├── main.jsx               # React StrictMode root mount
    ├── assets/                # Unused Vite template assets (hero.png, react.svg, vite.svg)
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── sections/
    │   │   ├── AboutSection.jsx
    │   │   ├── CertificationsSection.jsx
    │   │   ├── ContactSection.jsx
    │   │   ├── ExperienceSection.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── ProjectsSection.jsx
    │   │   ├── ResearchAreasSection.jsx
    │   │   └── SkillsSection.jsx
    │   └── ui/
    │       ├── Reveal.jsx     # Reusable Reveal, StaggerGroup, StaggerItem motion wrappers
    │       └── Section.jsx    # Shared section shell, scroll offset, container, header reveal
    ├── data/
    │   ├── profile.js         # Centralized profile identity (Ashwin Bolne) & placeholder fields
    │   └── sections.js        # Navigation items and section placeholder content
    ├── lib/
    │   └── motion.js          # Shared Motion easing, durations, viewport config, variants
    └── styles/
        └── tokens.css         # CSS custom properties for colors, type, spacing, radii, shadows
```

---

## 4. Architecture & Component Conventions

- **Data Separation:** Keep structured content and constants in `src/data/` (`profile.js`, `sections.js`) and animation constants in `src/lib/motion.js`. Avoid exporting non-component constants from `.jsx` files so `react/only-export-components` stays clean.
- **Single-Page Section Flow:** `src/App.jsx` renders `<Navbar />`, `<main id="main-content">` (containing `HeroSection` plus the 7 content sections), and `<Footer />`.
- **Section Anchors:** Navigation IDs in `NAV_ITEMS` (`src/data/sections.js`) must match the `id` attributes passed to `<Section id="...">` (`about`, `research`, `skills`, `projects`, `experience`, `certifications`, `contact`) and `#hero` in `HeroSection.jsx`.
- **Section Wrapper:** Use `src/components/ui/Section.jsx` for all sections below the hero to enforce consistent vertical rhythm (`py-section`), `scroll-mt-20`, `.container-shell` alignment, and header scroll reveal.
- **Motion Usage:** `src/App.jsx` wraps the app in `<MotionConfig reducedMotion="user">` and `<LazyMotion features={domAnimation} strict>`. Always import `m` (not `motion`) from `motion/react` in components, and reuse `Reveal`, `StaggerGroup`, `StaggerItem` (`src/components/ui/Reveal.jsx`), and `getInteractiveMotion` (`src/lib/motion.js`).

---

## 5. Design System & Visual Guidelines

- **Aesthetic:** Dark, futuristic, premium layout using near-black/deep charcoal backgrounds with restrained electric blue and violet accents.
- **Design Tokens (`src/styles/tokens.css`):**
  - Surfaces: `--bg-canvas` (`#07080d`), `--bg-canvas-subtle` (`#0b0d14`), `--bg-surface` (`#11131c`), `--bg-surface-elevated` (`#171a26`), `--bg-surface-muted` (`#1e2230`), `--bg-surface-glass`.
  - Foreground: `--ink-primary` (`#f3f5fa`), `--ink-secondary` (`#a8b0c4`), `--ink-muted` (`#8892a8`), `--ink-inverse` (`#07080d`).
  - Accents: `--accent-blue` (`#2563eb`), `--accent-blue-bright` (`#60a5fa`), `--accent-violet` (`#8b5cf6`), `--accent-violet-bright` (`#a78bfa`).
  - Borders & Radii: `--border-subtle`, `--border-default`, `--border-strong`, `--border-accent`, `--border-violet`, and `--radius-token-xs` through `--radius-token-pill`.
- **Tailwind v4 Bridge (`src/index.css`):** `@theme inline` maps tokens from `tokens.css` into Tailwind utilities (`bg-canvas`, `bg-surface`, `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `border-edge-subtle`, `border-edge-default`, `shadow-surface`, `font-display`, `py-section`, etc.).
- **Reusable CSS Classes (`@layer components` in `src/index.css`):** `.container-shell`, `.surface-card`, `.surface-glass`, `.text-gradient-accent`.
- **Scroll Performance:** Ambient background gradients live on `body::before` (`position: fixed; pointer-events: none; z-index: -1`) rather than `background-attachment: fixed`.

---

## 6. Coding Standards, Accessibility & Responsive Design

- **Linting (`.oxlintrc.json`):** `react` and `oxc` plugins with `react/rules-of-hooks: error` and `react/only-export-components: warn`.
- **Responsive Breakpoints:** Mobile-first layout scaling cleanly across mobile, tablet (`md:` >= `768px`), and desktop (`lg:` >= `1024px`), paired with breakpoint-aware `--space-gutter` and `--space-section` tokens and `clamp()` heading sizes.
- **Accessibility:**
  - Maintain WCAG AA contrast (note `--ink-muted` `#8892a8` and `--accent-blue` `#2563eb` with `#f3f5fa` text).
  - Preserve semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, and `h1` → `h2` → `h3` heading hierarchy.
  - Keep `aria-hidden="true"` on decorative Lucide icons, accessible labels on controls/forms, `autoComplete` on contact fields, `:focus-visible` outlines, and `Escape` / outside-click / breakpoint-change handling on the mobile drawer.
- **Animations:** Restrict animations to GPU-composited `opacity` and `transform` properties, avoid layout shifts (the mobile drawer is positioned `absolute inset-x-0 top-full`), and preserve `useReducedMotion()` checks.

---

## 7. Commands

- `npm run dev` — Start the Vite development server (`vite`)
- `npm run build` — Build production bundle into `dist/` (`vite build`)
- `npm run lint` — Run Oxlint across the codebase (`oxlint`)
- `npm run preview` — Preview the production build locally (`vite preview`)

---

## 8. Git Workflow & Secret Safety

- **Branch & Commit Style:** Default branch is `main`. Follow Conventional Commits (e.g., `feat: ...`, `chore: ...`), matching existing history:
  - `d01bbba` `chore: initialize React portfolio project`
  - `fa40aa9` `feat: establish global design system`
  - `3c584f3` `feat: build responsive portfolio structure`
  - `86b9e2a` `feat: add polished portfolio animations`
  - `8ff1309` `feat: improve SEO accessibility and performance`
- **Before Committing:** Run `npm run build` and `npm run lint` and verify `git status`.
- **Secrets Hygiene:** Never commit `.env`, `.env.*`, API keys, credentials, or private tokens. `.gitignore` already ignores `node_modules`, `dist`, `dist-ssr`, `*.local`, `.env`, and `.env.*`. Never embed private keys or secrets in client-side code (`src/` or `VITE_*` variables).

---

## 9. Critical Content Constraints

- **Do not invent personal information:** Never fabricate biography text, email addresses, locations, work history, metrics, research topics, projects, or certifications.
- Keep bracketed placeholders (`[...]`) in `src/data/profile.js`, `src/data/sections.js`, and `index.html` until the owner provides verified details.
- Do not introduce assumptions or branding beyond the confirmed identity: **Ashwin Bolne — Cybersecurity & AI Engineer**.

---

## 10. Current Progress & Remaining Work

### Completed
- Vite + React (JavaScript) project scaffolded with Tailwind CSS v4 (`@tailwindcss/vite`), `motion`, and `lucide-react`.
- Global dark design system (`src/styles/tokens.css`, `src/index.css`) and Tailwind `@theme inline` token mapping.
- Responsive layout (`Navbar`, `Footer`) and structural sections (`HeroSection`, `AboutSection`, `ResearchAreasSection`, `SkillsSection`, `ProjectsSection`, `ExperienceSection`, `CertificationsSection`, `ContactSection`).
- Restrained Motion animations (`LazyMotion` + `domAnimation`, scroll reveals, hover interactions, animated mobile drawer, `prefers-reduced-motion` support).
- SEO, WCAG contrast/keyboard accessibility, and scroll/bundle performance audit and fixes.
- Centralized `src/data/profile.js` created and wired into `HeroSection.jsx` (currently uncommitted in working tree alongside `src/data/sections.js` and `HeroSection.jsx`).

### Remaining Work
- Commit the centralized `profile.js` changes when ready.
- Replace placeholder data in `src/data/profile.js`, `src/data/sections.js`, and `index.html` (`<title>`, meta description, Open Graph tags) once verified personal details, projects, experience, and certifications are provided.
- Wire real external links/project assets and a contact submission mechanism (e.g., `mailto:` or external form endpoint) if desired.
- Optionally remove unused Vite starter assets (`src/App.css`, `src/assets/*`) and starter `README.md` content during final cleanup.
