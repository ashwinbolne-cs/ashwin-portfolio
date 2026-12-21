export const ALL_PROJECTS_CATEGORY = 'All'

export const PROJECT_CATEGORIES = [
  'AppSec',
  'Offensive Security',
  'AI Security',
  'Security Research',
]

/**
 * Centralized project catalog.
 *
 * Each entry supports:
 * - id: string (unique identifier)
 * - title: string
 * - category: 'Cybersecurity' | 'AI Security' | 'Research'
 * - type: 'AppSec' | 'Offensive Security' | 'AI Security' | 'Security Research'
 * - description: string
 * - technologies: string[]
 * - githubUrl: string | null (null when unpublished)
 * - liveDemoUrl: string | null (null when unpublished)
 * - status: string
 */
export const PROJECTS = [
  {
    id: 'api-security-framework',
    title: 'API Security Testing Framework',
    category: 'Cybersecurity',
    type: 'AppSec',
    problem:
      'Modern APIs frequently expose broken access controls, misconfigurations, and injection flaws that manual checks easily miss.',
    description:
      'A Python-based framework for assessing API security in authorized environments, covering endpoint discovery, authentication and authorization testing, common API vulnerabilities, and structured reporting.',
    technologies: ['Python', 'API Security', 'FastAPI'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Planned',
  },
  {
    id: 'attack-surface-platform',
    title: 'Attack Surface Intelligence Platform',
    category: 'Cybersecurity',
    type: 'Offensive Security',
    problem:
      'External assets evolve quickly, making it difficult to maintain accurate visibility across exposed hosts, subdomains, and services.',
    description:
      'A platform for mapping authorized external attack surfaces through subdomain enumeration, DNS analysis, live host discovery, technology identification, and asset change tracking.',
    technologies: ['Python', 'Subfinder', 'Nmap'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Planned',
  },
  {
    id: 'llm-ai-security-lab',
    title: 'LLM & AI Agent Security Testing Lab',
    category: 'AI Security',
    type: 'AI Security',
    problem:
      'LLM applications and tool-using agents introduce novel attack surfaces that traditional web testing labs do not cover.',
    description:
      'A security testing environment for investigating prompt injection, RAG data leakage, insecure tool execution, and excessive permissions in LLM-powered applications and AI agents.',
    technologies: ['Python', 'LLM Security', 'Docker'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Planned',
  },
  {
    id: 'vulnerability-analysis-platform',
    title: 'Open-Source Vulnerability Analysis & Triage Platform',
    category: 'Research',
    type: 'Security Research',
    problem:
      'High volumes of public security advisories make it challenging to quickly determine real exposure and prioritize remediation.',
    description:
      'A vulnerability intelligence platform that analyses public security advisories, maps affected software versions, prioritizes vulnerabilities, and provides remediation guidance.',
    technologies: ['Python', 'CVE/NVD', 'PostgreSQL'],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'Planned',
  },
]