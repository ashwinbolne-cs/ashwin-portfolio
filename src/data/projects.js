export const ALL_PROJECTS_CATEGORY = 'All'

export const PROJECT_CATEGORIES = [
  'Cybersecurity',
  'AI Engineering',
  'AI Security',
  'Research',
]

/**
 * Centralized project catalog.
 *
 * Each entry supports:
 * - id: string (unique identifier)
 * - title: string
 * - category: 'Cybersecurity' | 'AI Engineering' | 'AI Security' | 'Research'
 * - description: string
 * - technologies: string[]
 * - githubUrl: string | null (null when placeholder / unpublished)
 * - liveDemoUrl: string | null (null when placeholder / unpublished)
 * - status: string
 */
export const PROJECTS = [
  {
    id: 'project-1',
    title: '[Project Title 1]',
    category: 'Cybersecurity',
    description:
      '[Project summary placeholder describing the security problem addressed, approach taken, and key outcome.]',
    technologies: ['[Technology 1]', '[Technology 2]', '[Technology 3]'],
    githubUrl: null,
    liveDemoUrl: null,
    status: '[Status Placeholder]',
  },
  {
    id: 'project-2',
    title: '[Project Title 2]',
    category: 'AI Engineering',
    description:
      '[Project summary placeholder describing the system architecture, scope, and evaluation results.]',
    technologies: ['[Technology 1]', '[Technology 2]', '[Technology 3]'],
    githubUrl: null,
    liveDemoUrl: null,
    status: '[Status Placeholder]',
  },
  {
    id: 'project-3',
    title: '[Project Title 3]',
    category: 'AI Security',
    description:
      '[Project summary placeholder describing the threat model, safeguards, and validation approach.]',
    technologies: ['[Technology 1]', '[Technology 2]', '[Technology 3]'],
    githubUrl: null,
    liveDemoUrl: null,
    status: '[Status Placeholder]',
  },
  {
    id: 'project-4',
    title: '[Project Title 4]',
    category: 'Research',
    description:
      '[Project summary placeholder describing the research question, methodology, and findings.]',
    technologies: ['[Technology 1]', '[Technology 2]', '[Technology 3]'],
    githubUrl: null,
    liveDemoUrl: null,
    status: '[Status Placeholder]',
  },
]
