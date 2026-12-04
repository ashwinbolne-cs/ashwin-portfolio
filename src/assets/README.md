# Portfolio Asset Organization

This repository separates **public static assets** (`public/`) from **bundled source assets** (`src/assets/`) to match Vite's build pipeline.

## Directory Structure

```text
public/
├── favicon.svg                      # Active site favicon referenced by index.html
├── documents/
│   ├── resume/                      # Resume / CV PDFs (stable root URLs)
│   ├── certificates/                # Downloadable / verifiable certificate PDFs or scans
│   └── other/                       # Research papers, briefs, and other documents
└── images/
    ├── profile/                     # Profile photographs referenced by string path / OG tags
    └── projects/                    # Project screenshots referenced by string path in data files

src/assets/
├── images/
│   ├── profile/                     # Profile photographs imported directly in JSX/JS
│   └── projects/                    # Project screenshots & thumbnails imported in JSX/JS
├── icons/                           # Custom SVG icons (beyond lucide-react)
└── graphics/                        # Custom decorative SVGs, diagrams, and illustrations
```

## When to Use `public/` vs `src/assets/`

- **`public/`** — Files are served verbatim at the root URL (e.g., `/documents/resume/resume.pdf` or `/images/projects/project-cover.webp`). Use `public/` for:
  - Resume / CV PDFs, certificates, and downloadable documents
  - Open Graph images (`og:image`) and favicons
  - Assets referenced by plain URL strings inside `src/data/*.js`
- **`src/assets/`** — Files are processed, cache-busted (content-hashed), and bundled by Vite via ES module imports (e.g., `import coverImg from '../../assets/images/projects/project-cover.webp'`).

## Naming Conventions & Recommended Formats

- **Filenames:** Use lowercase `kebab-case` with descriptive names and no spaces (for example, `project-slug-cover.webp`, `cert-slug.pdf`, `profile-portrait.webp`).
- **Photographs & Screenshots:** `.webp` (recommended) or `.avif`; use `.png` only when lossless UI detail is required.
- **Icons & Graphics:** Optimized `.svg` files with an explicit `viewBox`.
- **Documents & Certificates:** Web-optimized `.pdf` files.
