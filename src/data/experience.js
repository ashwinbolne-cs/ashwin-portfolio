/**
 * Centralized experience timeline entries.
 *
 * Each entry supports:
 * - id: string (unique identifier)
 * - kind: 'employment' | 'independent'
 * - role: string
 * - organization: string
 * - employmentType: string
 * - startDate: string
 * - endDate: string
 * - location: string
 * - description: string
 * - tagsLabel: string (e.g. 'Technologies' or 'Focus areas')
 * - technologies: string[]
 */
export const EXPERIENCE = [
  {
    id: 'independent-research',
    kind: 'independent',
    role: 'Independent Cybersecurity Researcher & Bug Hunter',
    organization: 'Independent',
    employmentType: 'Independent / Self-directed',
    startDate: '2026',
    endDate: 'Present',
    location: 'Independent / Remote',
    description:
      'Independently developing practical cybersecurity skills through application security research, vulnerability analysis, authorized testing environments, and bug bounty programs. Exploring web and API security, reconnaissance, penetration testing, and emerging AI security challenges.',
    tagsLabel: 'Areas of Focus',
    technologies: [
      'Web Security',
      'API Security',
      'Reconnaissance',
      'Penetration Testing',
      'Bug Bounty',
      'Vulnerability Analysis',
    ],
  },
  {
    id: 'cognizant',
    kind: 'employment',
    role: 'Junior Software Engineer',
    organization: 'Cognizant',
    employmentType: 'Full-time',
    startDate: 'September 2023',
    endDate: 'January 2026',
    location: 'Pune, India',
    description:
      'Worked on software development and data extraction solutions using Java-based technologies. Contributed to web scraping and crawling workflows, data processing, and application development.',
    tagsLabel: 'Technologies Used',
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'MongoDB',
      'JSoup',
      'Selenium',
      'JavaScript',
    ],
  },
]