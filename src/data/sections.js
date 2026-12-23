export const HEADER_NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'insights', label: 'Insights', href: '/insights' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'insights', label: 'Insights', href: '/insights' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_PLACEHOLDER = {
  paragraphs: [
    "I'm a cybersecurity researcher focused on understanding how modern applications work, where they break, and how weaknesses can be addressed. My interests span application security, vulnerability research, bug bounty hunting, penetration testing, and AI security.",
    'I learn best through hands-on practice—exploring systems technically, analysing applications, and testing ideas in controlled lab environments. My aim is to steadily deepen my technical expertise and contribute to safer, more resilient software.',
  ],
  details: [
    {
      label: 'Achievement',
      value: '[Achievement Placeholder — Add verified achievement here]',
    },
    {
      label: 'Education',
      value: 'B.Tech in Computer Science and Engineering',
      institution: 'Government College of Engineering, Amravati',
      duration: '2019–2023',
    },
    { label: 'Location', value: 'Maharashtra, India' },
  ],
  interests: [
    {
      id: 'ai-security',
      title: 'AI Security',
      summary:
        'Risks in LLM applications, prompt injection, and agent workflows.',
      tags: ['LLM Security', 'Prompt Injection'],
    },
    {
      id: 'appsec',
      title: 'Application Security',
      summary: 'Web and API flaws, OWASP Top 10 patterns, and secure design.',
      tags: ['OWASP Top 10', 'API Security'],
    },
    {
      id: 'vulnerability-research',
      title: 'Vulnerability Research',
      summary:
        'Root-cause analysis, flaw validation, and responsible disclosure.',
      tags: ['Vulnerability Analysis', 'Responsible Disclosure'],
    },
    {
      id: 'offensive-security',
      title: 'Offensive Security',
      summary:
        'Authorized reconnaissance, attack surface mapping, and controlled testing.',
      tags: ['Reconnaissance', 'Penetration Testing'],
    },
  ],
}

export const SKILLS_PLACEHOLDER = [
  {
    id: 'web-appsec',
    category: 'Web & Application Security',
    items: [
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
    category: 'Security & Testing Tools',
    items: [
      'Burp Suite',
      'OWASP ZAP',
      'Kali Linux',
      'Metasploit Framework',
      'Gobuster',
      'Hydra',
    ],
  },
  {
    id: 'programming',
    category: 'Programming & Scripting',
    items: ['Python', 'Bash', 'JavaScript', 'Java', 'HTML', 'CSS'],
  },
  {
    id: 'dev-env',
    category: 'Development & Platforms',
    items: [
      'Linux',
      'Git',
      'GitHub',
      'Docker',
      'SQL / MySQL',
      'Spring Boot',
      'React',
    ],
  },
  {
    id: 'ai-llm-security',
    category: 'AI & LLM Security',
    items: [
      'LLM Security',
      'Prompt Injection',
      'Jailbreak Testing',
      'RAG Security',
      'AI Agent Security',
      'Insecure Output Handling',
      'Sensitive Information Disclosure',
      'Excessive Agency',
    ],
  },
]
