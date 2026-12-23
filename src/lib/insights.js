export const ALL_INSIGHTS_CATEGORY = 'All'

export const INSIGHT_CATEGORIES = [
  'Technical Articles',
  'Security Research',
  'Lab Writeups',
]

const MARKDOWN_MODULES = import.meta.glob(
  [
    '/content/insights/*.md',
    '!/content/insights/_*.md',
    '!/content/insights/README.md',
  ],
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
)

function unquote(value) {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim()
  }
  return trimmed
}

/**
 * Lightweight browser-safe YAML frontmatter parser supporting key/value
 * strings, booleans, and simple inline arrays.
 */
function parseFrontmatter(rawSource) {
  const normalized = rawSource.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized.trim() }
  }

  const closingIndex = normalized.indexOf('\n---', 4)
  if (closingIndex === -1) {
    return { data: {}, content: normalized.trim() }
  }

  const frontmatterBlock = normalized.slice(4, closingIndex)
  const content = normalized.slice(closingIndex + 4).replace(/^\n+/, '')
  const data = {}

  for (const line of frontmatterBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separatorIndex = trimmed.indexOf(':')
    if (separatorIndex === -1) continue

    const key = trimmed.slice(0, separatorIndex).trim()
    const rawValue = trimmed.slice(separatorIndex + 1).trim()

    if (rawValue === 'true') {
      data[key] = true
    } else if (rawValue === 'false') {
      data[key] = false
    } else if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
      data[key] = rawValue
        .slice(1, -1)
        .split(',')
        .map((item) => unquote(item))
        .filter(Boolean)
    } else {
      data[key] = unquote(rawValue)
    }
  }

  return { data, content }
}

function getSlugFromPath(filePath) {
  const filename = filePath.split('/').pop() ?? ''
  return filename.replace(/\.md$/i, '')
}

function shouldIgnoreFile(filePath) {
  const filename = filePath.split('/').pop() ?? ''
  return (
    !filename ||
    filename.startsWith('_') ||
    filename.toLowerCase() === 'readme.md'
  )
}

function buildInsights() {
  const entries = []
  const seenSlugs = new Map()

  for (const [filePath, rawSource] of Object.entries(MARKDOWN_MODULES)) {
    if (shouldIgnoreFile(filePath) || typeof rawSource !== 'string') {
      continue
    }

    const { data, content } = parseFrontmatter(rawSource)
    if (data.published === false) continue

    const title = typeof data.title === 'string' ? data.title.trim() : ''
    const description =
      typeof data.description === 'string' ? data.description.trim() : ''
    const category =
      typeof data.category === 'string' ? data.category.trim() : ''
    const date = typeof data.date === 'string' ? data.date.trim() : ''
    const slug =
      typeof data.slug === 'string' && data.slug.trim()
        ? data.slug.trim()
        : getSlugFromPath(filePath)

    if (!title || !slug || !INSIGHT_CATEGORIES.includes(category)) {
      continue
    }

    if (seenSlugs.has(slug)) {
      const existingPath = seenSlugs.get(slug)
      const message = `[Insights] Duplicate article slug "${slug}" found in "${filePath}" (already declared in "${existingPath}"). Skipping duplicate entry.`
      if (import.meta.env?.DEV) {
        console.error(message)
      }
      continue
    }
    seenSlugs.set(slug, filePath)

    entries.push({
      slug,
      title,
      description,
      category,
      date,
      content,
    })
  }

  return entries.sort((a, b) => {
    const timeA = Date.parse(a.date) || 0
    const timeB = Date.parse(b.date) || 0
    return timeB - timeA
  })
}

const PUBLISHED_INSIGHTS = buildInsights()

export function getPublishedInsights() {
  return PUBLISHED_INSIGHTS
}

export function getInsightBySlug(slug) {
  if (typeof slug !== 'string' || !slug.trim()) return null
  const normalized = slug.trim()
  return PUBLISHED_INSIGHTS.find((article) => article.slug === normalized) ?? null
}

export function formatInsightDate(dateString) {
  if (typeof dateString !== 'string' || !dateString.trim()) return ''
  const parsed = new Date(`${dateString.trim()}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateString.trim()
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed)
}
