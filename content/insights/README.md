# Adding Articles to Insights

Published Markdown articles placed in this directory are automatically loaded into the portfolio's **Insights** page at build time using Vite. No backend, database, or CMS is required.

## Quick Start

1. Copy [`_template.md`](./_template.md) to a new file named with your article's slug, e.g.:
   ```text
   content/insights/understanding-ssrf-in-modern-apis.md
   ```
2. Update the frontmatter fields at the top of the file.
3. Set `published: true` (or remove `published`, as articles default to published).
4. Write the article body in standard Markdown (GitHub-Flavored Markdown is supported).
5. Run `npm run build` to verify everything bundles cleanly.

> Files whose names start with `_` (such as `_template.md`) or `README.md` are ignored by the loader and will never appear on the site.

## Required Frontmatter

```yaml
---
title: "Your Article Title"
description: "A concise 1–2 sentence summary shown on the Insights card."
category: "Technical Articles"
date: "2026-12-22"
slug: "your-article-slug"
published: true
---
```

### Field Reference

| Field | Required | Description |
| --- | --- | --- |
| `title` | Yes | Headline displayed on the listing card and article page. |
| `description` | Yes | Short summary displayed on the Insights card. |
| `category` | Yes | Must be one of: `Technical Articles`, `Security Research`, `Lab Writeups`. |
| `date` | Yes | Publication date in `YYYY-MM-DD` format (used for sorting newest first). |
| `slug` | Yes | URL-safe identifier used for `/insights/<slug>`. Defaults to the filename if omitted. |
| `published` | No | Set to `false` to keep a draft hidden from the site. Defaults to `true`. |

## Images

Place article images inside `public/images/insights/` and reference them with a root-relative path in Markdown:

```markdown
![Architecture diagram](/images/insights/example-diagram.png)
```

## Supported Markdown

- Headings (`##`, `###`, `####`)
- Paragraphs, bold, italic, inline `code`
- Ordered and unordered lists, task lists
- Links (external links open safely in a new tab)
- Fenced code blocks (` ```python `, ` ```bash `, etc.)
- Blockquotes and tables
- Images with alt text
