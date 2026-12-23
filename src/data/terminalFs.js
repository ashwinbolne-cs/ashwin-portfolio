import { CONTACT } from './contact'
import { EXPERIENCE } from './experience'
import { PROFILE } from './profile'
import { PROJECTS } from './projects'
import { ABOUT_PLACEHOLDER, SKILLS_PLACEHOLDER } from './sections'
import { INSIGHT_CATEGORIES, getPublishedInsights } from '../lib/insights'

const HOME_PATH = '/home/ashwin'

export const TERMINAL_USER = 'ashwin'
export const TERMINAL_HOST = 'portfolio'
export const INITIAL_CWD = HOME_PATH

export const INTRO_SEQUENCE = [
  'whoami',
  'ls',
  'cd about',
  'cat profile.txt',
  'cd ..',
  'cd skills',
  'ls',
  'cat appsec.txt',
  'cd ..',
  'cd projects',
  'ls',
  'cd ..',
  'cd insights',
  'ls',
  'cd ..',
  'cd experience',
  'ls',
  'cd ..',
  'cd contact',
  'cat contact.txt',
  'cd ..',
]

export const SUPPORTED_COMMANDS = [
  'help',
  'whoami',
  'pwd',
  'ls',
  'cd',
  'cat',
  'clear',
]

function skillFilename(id) {
  const map = {
    'web-appsec': 'appsec.txt',
    'recon-enum': 'recon.txt',
    pentesting: 'tools.txt',
    programming: 'programming.txt',
    'dev-env': 'platforms.txt',
    'ai-llm-security': 'ai-security.txt',
  }
  return map[id] ?? `${id}.txt`
}

function buildSkillsFiles() {
  const files = {}
  for (const group of SKILLS_PLACEHOLDER) {
    files[skillFilename(group.id)] = [
      { type: 'heading', text: group.category },
      { type: 'plain', text: group.items.join('  ·  ') },
    ]
  }
  return files
}

function buildProjectsFiles() {
  const entries = {
    'overview.txt': {
      type: 'file',
      lines: PROJECTS.flatMap((project) => [
        { type: 'heading', text: `${project.title} [${project.status}]` },
        {
          type: 'muted',
          text: `  Domain: ${project.type}  ·  Stack: ${project.technologies.join(', ')}`,
        },
      ]),
    },
  }

  for (const project of PROJECTS) {
    entries[`${project.id}.md`] = {
      type: 'file',
      note: `[${project.status}]`,
      lines: [
        { type: 'heading', text: `# ${project.title}` },
        { type: 'keyvalue', key: 'Status', value: project.status },
        { type: 'keyvalue', key: 'Category', value: project.type },
        { type: 'keyvalue', key: 'Stack', value: project.technologies.join(', ') },
        { type: 'plain', text: project.description },
      ],
    }
  }
  return entries
}

function buildInsightsFiles() {
  const published = getPublishedInsights()
  const entries = {
    'README.txt': {
      type: 'file',
      lines: [
        { type: 'heading', text: 'Insights' },
        {
          type: 'plain',
          text: 'Markdown-based technical articles, security research, and lab writeups.',
        },
        {
          type: 'keyvalue',
          key: 'Categories',
          value: INSIGHT_CATEGORIES.join(' · '),
        },
        {
          type: 'keyvalue',
          key: 'Published',
          value:
            published.length > 0
              ? `${published.length} article${published.length === 1 ? '' : 's'}`
              : 'No articles published yet.',
        },
        {
          type: 'muted',
          text: 'Visit /insights from the navbar to browse the full page.',
        },
      ],
    },
  }

  for (const article of published) {
    entries[`${article.slug}.md`] = {
      type: 'file',
      note: `[${article.category}]`,
      lines: [
        { type: 'heading', text: `# ${article.title}` },
        { type: 'keyvalue', key: 'Category', value: article.category },
        ...(article.date
          ? [{ type: 'keyvalue', key: 'Date', value: article.date }]
          : []),
        ...(article.description
          ? [{ type: 'plain', text: article.description }]
          : []),
        {
          type: 'muted',
          text: `Read full article at /insights/${article.slug}`,
        },
      ],
    }
  }
  return entries
}

function buildExperienceFiles() {
  const files = {
    'timeline.txt': EXPERIENCE.flatMap((entry) => [
      { type: 'heading', text: `${entry.role} — ${entry.organization}` },
      { type: 'muted', text: `  ${entry.startDate} – ${entry.endDate}  ·  ${entry.location}` },
    ]),
  }

  for (const entry of EXPERIENCE) {
    files[`${entry.id}.txt`] = [
      { type: 'heading', text: entry.role },
      { type: 'keyvalue', key: 'Organization', value: entry.organization },
      { type: 'keyvalue', key: 'Type', value: entry.employmentType },
      { type: 'keyvalue', key: 'Period', value: `${entry.startDate} – ${entry.endDate}` },
      { type: 'keyvalue', key: 'Location', value: entry.location },
      { type: 'plain', text: entry.description },
      { type: 'muted', text: `${entry.tagsLabel}: ${entry.technologies.join(', ')}` },
    ]
  }
  return files
}

function buildVirtualFs() {
  const educationCard = ABOUT_PLACEHOLDER.details.find(
    (item) => item.label === 'Education',
  )
  const locationCard = ABOUT_PLACEHOLDER.details.find(
    (item) => item.label === 'Location',
  )

  return {
    type: 'dir',
    children: {
      about: {
        type: 'dir',
        children: {
          'profile.txt': {
            type: 'file',
            lines: [
              { type: 'heading', text: PROFILE.name },
              { type: 'accent', text: PROFILE.title },
              { type: 'plain', text: ABOUT_PLACEHOLDER.paragraphs[0] },
            ],
          },
          'interests.txt': {
            type: 'file',
            lines: (ABOUT_PLACEHOLDER.interests ?? []).map((item) => ({
              type: 'keyvalue',
              key: item.title,
              value: item.summary,
            })),
          },
          'education.txt': {
            type: 'file',
            lines: educationCard
              ? [
                  { type: 'heading', text: educationCard.value },
                  { type: 'plain', text: educationCard.institution },
                  { type: 'muted', text: educationCard.duration },
                ]
              : [{ type: 'muted', text: 'No education record available.' }],
          },
        },
      },
      skills: {
        type: 'dir',
        children: Object.fromEntries(
          Object.entries(buildSkillsFiles()).map(([name, lines]) => [
            name,
            { type: 'file', lines },
          ]),
        ),
      },
      projects: {
        type: 'dir',
        children: buildProjectsFiles(),
      },
      insights: {
        type: 'dir',
        children: buildInsightsFiles(),
      },
      experience: {
        type: 'dir',
        children: Object.fromEntries(
          Object.entries(buildExperienceFiles()).map(([name, lines]) => [
            name,
            { type: 'file', lines },
          ]),
        ),
      },
      contact: {
        type: 'dir',
        children: {
          'contact.txt': {
            type: 'file',
            lines: [
              { type: 'keyvalue', key: 'Email', value: CONTACT.email.value },
              {
                type: 'keyvalue',
                key: 'Location',
                value: locationCard?.value ?? CONTACT.location,
              },
              { type: 'keyvalue', key: 'GitHub', value: CONTACT.github.url },
              ...(CONTACT.x.url
                ? [{ type: 'keyvalue', key: 'X', value: CONTACT.x.url }]
                : []),
            ],
          },
        },
      },
    },
  }
}

const VIRTUAL_FS = buildVirtualFs()

function resolvePathSegments(rawTarget, cwd) {
  const target = (rawTarget || '').trim()
  let baseSegments

  if (!target || target === '~') {
    return []
  }
  if (target.startsWith('~/')) {
    baseSegments = []
  } else if (target.startsWith(HOME_PATH)) {
    const rest = target.slice(HOME_PATH.length)
    return resolvePathSegments(rest.replace(/^\/+/, '') || '~', HOME_PATH)
  } else if (target.startsWith('/')) {
    baseSegments = []
  } else {
    baseSegments =
      cwd === HOME_PATH
        ? []
        : cwd.slice(HOME_PATH.length + 1).split('/').filter(Boolean)
  }

  const relative = target.replace(/^~\//, '').replace(/^\/+/, '')
  for (const part of relative.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') {
      baseSegments.pop()
    } else {
      baseSegments.push(part)
    }
  }
  return baseSegments
}

function getNode(segments) {
  let node = VIRTUAL_FS
  for (const segment of segments) {
    if (!node || node.type !== 'dir') return null
    node = node.children?.[segment] ?? null
  }
  return node
}

function segmentsToPath(segments) {
  return segments.length === 0 ? HOME_PATH : `${HOME_PATH}/${segments.join('/')}`
}

export function formatPromptPath(cwd) {
  if (!cwd || cwd === HOME_PATH) return '~'
  if (cwd.startsWith(`${HOME_PATH}/`)) {
    return `~/${cwd.slice(HOME_PATH.length + 1)}`
  }
  return cwd
}

export function formatPrompt(cwd) {
  return `${TERMINAL_USER}@${TERMINAL_HOST}:${formatPromptPath(cwd)}$`
}

/**
 * Safely executes a simulated command against the read-only virtual filesystem.
 * Never executes operating-system commands.
 */
export function executeCommand(rawInput, cwd = INITIAL_CWD) {
  const trimmed = (rawInput || '').trim()
  if (!trimmed) {
    return { lines: [], nextCwd: cwd, clear: false }
  }

  const parts = trimmed.split(/\s+/)
  const cmd = parts[0].toLowerCase()
  const arg = parts.slice(1).join(' ')

  if (cmd === 'clear') {
    return { lines: [], nextCwd: cwd, clear: true }
  }

  if (cmd === 'help') {
    return {
      nextCwd: cwd,
      clear: false,
      lines: [
        { type: 'heading', text: 'Available commands' },
        { type: 'keyvalue', key: 'whoami', value: 'Display identity and role' },
        { type: 'keyvalue', key: 'pwd', value: 'Print current directory' },
        { type: 'keyvalue', key: 'ls [dir]', value: 'List directory contents' },
        { type: 'keyvalue', key: 'cd <dir>', value: 'Change directory (about, skills, projects, insights, experience, contact, .., ~)' },
        { type: 'keyvalue', key: 'cat <file>', value: 'Read a file inside the current or specified directory' },
        { type: 'keyvalue', key: 'clear', value: 'Clear terminal output' },
        { type: 'keyvalue', key: 'help', value: 'Show this help menu' },
        { type: 'muted', text: 'Tips: Use Tab for autocomplete and Arrow Up/Down for command history.' },
      ],
    }
  }

  if (cmd === 'whoami') {
    return {
      nextCwd: cwd,
      clear: false,
      lines: [
        { type: 'accent', text: `${PROFILE.name} — ${PROFILE.title}` },
        { type: 'muted', text: PROFILE.domainLabel },
      ],
    }
  }

  if (cmd === 'pwd') {
    return {
      nextCwd: cwd,
      clear: false,
      lines: [{ type: 'plain', text: cwd }],
    }
  }

  if (cmd === 'ls') {
    const segments = arg ? resolvePathSegments(arg, cwd) : resolvePathSegments('.', cwd)
    const node = getNode(segments)

    if (!node) {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: `ls: cannot access '${arg}': No such file or directory` }],
      }
    }

    if (node.type === 'file') {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'file', text: segments[segments.length - 1] ?? arg }],
      }
    }

    const entries = Object.entries(node.children ?? {}).map(([name, child]) => ({
      name: child.type === 'dir' ? `${name}/` : name,
      kind: child.type,
      note: child.note ?? '',
    }))

    return {
      nextCwd: cwd,
      clear: false,
      lines: [{ type: 'entries', entries }],
    }
  }

  if (cmd === 'cd') {
    const target = arg || '~'
    const segments = resolvePathSegments(target, cwd)
    const node = getNode(segments)

    if (!node) {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: `cd: ${target}: No such file or directory` }],
      }
    }
    if (node.type !== 'dir') {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: `cd: ${target}: Not a directory` }],
      }
    }

    return {
      lines: [],
      nextCwd: segmentsToPath(segments),
      clear: false,
    }
  }

  if (cmd === 'cat') {
    if (!arg) {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: 'cat: missing file operand (try "ls" to see files)' }],
      }
    }
    const segments = resolvePathSegments(arg, cwd)
    const node = getNode(segments)

    if (!node) {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: `cat: ${arg}: No such file or directory` }],
      }
    }
    if (node.type === 'dir') {
      return {
        nextCwd: cwd,
        clear: false,
        lines: [{ type: 'error', text: `cat: ${arg}: Is a directory` }],
      }
    }

    return {
      nextCwd: cwd,
      clear: false,
      lines: node.lines,
    }
  }

  return {
    nextCwd: cwd,
    clear: false,
    lines: [
      {
        type: 'error',
        text: `bash: ${cmd}: command not found — type "help" for available commands`,
      },
    ],
  }
}

/**
 * Autocompletes supported commands (first token) or files/directories (arguments).
 */
export function autocompleteInput(input, cwd = INITIAL_CWD) {
  const hasTrailingSpace = /\s$/.test(input)
  const parts = input.trimStart().split(/\s+/)

  if (parts.length <= 1 && !hasTrailingSpace) {
    const partial = (parts[0] || '').toLowerCase()
    const matches = SUPPORTED_COMMANDS.filter((cmd) => cmd.startsWith(partial))
    if (matches.length === 1) {
      return { value: `${matches[0]} `, matches }
    }
    return { value: input, matches }
  }

  const cmd = parts[0].toLowerCase()
  const partialArg = hasTrailingSpace ? '' : parts[parts.length - 1]
  const currentSegments = resolvePathSegments('.', cwd)
  const node = getNode(currentSegments)
  if (!node || node.type !== 'dir') {
    return { value: input, matches: [] }
  }

  const candidates = Object.entries(node.children ?? {})
    .filter(([, child]) => {
      if (cmd === 'cd') return child.type === 'dir'
      if (cmd === 'cat') return child.type === 'file'
      return true
    })
    .map(([name, child]) => (child.type === 'dir' ? `${name}/` : name))
    .filter((name) => name.toLowerCase().startsWith(partialArg.toLowerCase()))

  if (candidates.length === 1) {
    const completed = candidates[0]
    const prefix = hasTrailingSpace
      ? input
      : input.slice(0, input.length - partialArg.length)
    return { value: `${prefix}${completed}`, matches: candidates }
  }

  return { value: input, matches: candidates }
}
