import { CONTACT } from './contact'

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research Areas' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_PLACEHOLDER = {
  paragraphs: [
    '[Primary biography placeholder: share an overview of your background, interests, and approach to your work.]',
    '[Secondary biography placeholder: highlight current priorities, methodologies, or areas of curiosity.]',
  ],
  details: [
    { label: 'Location', value: CONTACT.location },
    { label: 'Current Focus', value: '[Focus Area Placeholder]' },
    { label: 'Languages / Interests', value: '[Details Placeholder]' },
  ],
}

export const RESEARCH_AREAS_PLACEHOLDER = [
  {
    id: 'research-1',
    title: '[Research Area 1]',
    summary:
      '[Concise description placeholder outlining the core question, domain, or scope of this research area.]',
    tags: ['[Topic Tag 1]', '[Topic Tag 2]'],
  },
  {
    id: 'research-2',
    title: '[Research Area 2]',
    summary:
      '[Concise description placeholder outlining methods, themes, or exploration goals for this area.]',
    tags: ['[Topic Tag 1]', '[Topic Tag 2]'],
  },
  {
    id: 'research-3',
    title: '[Research Area 3]',
    summary:
      '[Concise description placeholder outlining key investigations or ongoing inquiries.]',
    tags: ['[Topic Tag 1]', '[Topic Tag 2]'],
  },
]

export const SKILLS_PLACEHOLDER = [
  {
    id: 'skills-1',
    category: '[Skill Category 1]',
    items: ['[Skill 1]', '[Skill 2]', '[Skill 3]', '[Skill 4]', '[Skill 5]'],
  },
  {
    id: 'skills-2',
    category: '[Skill Category 2]',
    items: ['[Skill 1]', '[Skill 2]', '[Skill 3]', '[Skill 4]', '[Skill 5]'],
  },
  {
    id: 'skills-3',
    category: '[Skill Category 3]',
    items: ['[Skill 1]', '[Skill 2]', '[Skill 3]', '[Skill 4]', '[Skill 5]'],
  },
]
