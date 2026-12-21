export const HEADER_NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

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
    "I'm an engineer focused on understanding how modern applications and digital systems work, where they fail, and how they can be secured. My interests include application security, vulnerability research, bug bounty hunting, penetration testing, and AI security.",
    'I take a hands-on approach to learning security through technical exploration, application analysis, controlled testing environments, and vulnerability research. My goal is to deepen my technical expertise and contribute to building more secure and resilient digital systems.',
  ],
  details: [
    { label: 'Location', value: 'Maharashtra, India' },
    {
      label: 'Current Focus',
      value: 'Application Security & Vulnerability Research',
    },
    {
      label: 'Security Interests',
      value: 'Bug Bounty · Penetration Testing · AI Security',
    },
  ],
}

export const RESEARCH_AREAS_PLACEHOLDER = [
  {
    id: 'appsec-research',
    title: 'Application Security Research',
    summary:
      'Exploring web application and API vulnerabilities, analysing security flaws, and understanding how weaknesses affect application security.',
    tags: ['OWASP Top 10', 'API Security', 'Web Vulnerabilities'],
  },
  {
    id: 'vulnerability-research',
    title: 'Vulnerability Research',
    summary:
      'Investigating security weaknesses, understanding their root causes, validating potential vulnerabilities, and studying responsible disclosure.',
    tags: ['Vulnerability Analysis', 'Bug Bounty', 'Responsible Disclosure'],
  },
  {
    id: 'offensive-security',
    title: 'Offensive Security',
    summary:
      'Studying offensive security methodologies through authorized reconnaissance, penetration testing, attack surface analysis, and controlled exploitation.',
    tags: ['Reconnaissance', 'Penetration Testing', 'Security Testing'],
  },
  {
    id: 'ai-security-research',
    title: 'AI Security Research',
    summary:
      'Exploring security risks in LLM-powered applications and AI systems, including vulnerabilities introduced by prompts, integrations, and agent workflows.',
    tags: ['LLM Security', 'Prompt Injection', 'AI Agent Security'],
  },
]

export const SKILLS_PLACEHOLDER = [
  {
    id: 'web-appsec',
    category: 'Web & Application Security',
    items: [
      'Burp Suite',
      'OWASP ZAP',
      'OWASP Top 10',
      'HTTP/HTTPS',
      'API Security',
      'SQL Injection',
      'XSS',
      'SSRF',
      'IDOR',
    ],
  },
  {
    id: 'recon-enum',
    category: 'Reconnaissance & Enumeration',
    items: [
      'Nmap',
      'Subfinder',
      'httpx',
      'dnsx',
      'WhatWeb',
      'WHOIS',
      'DNS Enumeration',
      'OSINT',
    ],
  },
  {
    id: 'pentesting',
    category: 'Penetration Testing & Tools',
    items: [
      'Kali Linux',
      'Metasploit Framework',
      'Gobuster',
      'Hydra',
      'PortSwigger Web Security Academy',
      'TryHackMe',
    ],
  },
  {
    id: 'programming',
    category: 'Programming & Scripting',
    items: ['Python', 'Java', 'JavaScript', 'Bash', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'dev-env',
    category: 'Development & Platforms',
    items: [
      'Linux',
      'Git',
      'GitHub',
      'Docker',
      'MySQL',
      'Spring Boot',
      'React',
    ],
  },
]
