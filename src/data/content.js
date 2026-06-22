// ===================================================================
// Single source of truth for portfolio content.
// Edit values here — components read from this file.
// ===================================================================

export const profile = {
  name: 'Tyron Sarvida Demate',
  initials: 'TSD',
  role: 'Software Quality Assurance Engineer',
  email: 'tyrondemate2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tyron-demate-b56775168',
  github: 'https://github.com/TyronIsDemate',
}

export const navItems = [
  { id: 'about', label: 'About', num: '01' },
  { id: 'skills', label: 'Skills', num: '02' },
  { id: 'experience', label: 'Experience', num: '03' },
  { id: 'projects', label: 'Work', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
]

export const metrics = [
  { value: '5+', label: 'Years in QA' },
  { value: '1,000+', label: 'Defects reported' },
  { value: '3,000+', label: 'Test cases authored' },
  { value: '30%', label: 'Defect-leak reduction' },
]

export const skillGroups = [
  {
    icon: '▣',
    title: 'Testing Types',
    items: ['Manual & Functional', 'Exploratory', 'Regression & Smoke', 'UAT', 'Cross-browser', 'Mobile', 'Accessibility'],
  },
  {
    icon: '▤',
    title: 'Automation',
    items: ['Selenium WebDriver', 'Cypress', 'Playwright', 'Appium', 'TestNG / JUnit', 'Page Object Model'],
  },
  {
    icon: '▥',
    title: 'Tools & Tech',
    items: ['Jira', 'Azure DevOps', 'TestRail', 'Zephyr', 'Postman', 'BrowserStack', 'Git / GitHub', 'SQL', 'Jenkins', 'GitHub Actions'],
  },
  {
    icon: '▦',
    title: 'Process',
    items: ['Agile / Scrum', 'Test Planning', 'Defect Lifecycle', 'Risk-based Testing', 'STLC / SDLC'],
  },
]

// TODO: replace bracketed placeholders with your real history + metrics.
export const experience = [
  {
    date: '[Mon YYYY] – Present',
    title: 'QA Engineer',
    company: '@ [Company Name]',
    location: '[City, Country]',
    points: [
      'Designed and executed [N]+ test cases across web and mobile, reducing production defects by [X]%.',
      'Built automated regression suites in [Selenium/Cypress], cutting regression cycle time from [X] to [Y] hours.',
      'Logged and triaged 500+ defects in Jira, collaborating with developers to drive resolution.',
    ],
  },
  {
    date: '[Mon YYYY] – [Mon YYYY]',
    title: 'Junior QA Tester',
    company: '@ [Company Name]',
    location: '[City, Country]',
    points: [
      'Performed manual functional, regression, and UAT testing for [product type].',
      'Authored detailed, reproducible defect reports with logs, screenshots, and steps.',
      'Participated in sprint planning, daily standups, and retrospectives.',
    ],
  },
]

// TODO: point href values to your real samples / repos.
export const projects = [
  { tag: 'Documentation', title: 'Test Plan & Strategy', desc: 'A full test plan for a sample e-commerce checkout flow: scope, approach, entry/exit criteria, and risk analysis.', href: '#', cta: 'View document' },
  { tag: 'Test Design', title: 'Test Case Suite', desc: '50+ structured test cases (positive, negative, edge) for a login & registration module, exported from TestRail.', href: '#', cta: 'View suite' },
  { tag: 'Defects', title: 'Bug Report Showcase', desc: 'Example defect reports demonstrating clear repro steps, severity/priority calls, and supporting evidence.', href: '#', cta: 'View samples' },
  { tag: 'Automation', title: 'Automation Framework', desc: 'A small Selenium/Cypress framework using the Page Object Model, with a public GitHub repository.', href: '#', cta: 'View repo' },
  { tag: 'API', title: 'API Testing Collection', desc: 'A Postman collection testing a public REST API, covering status codes, schema validation, and edge cases.', href: '#', cta: 'View collection' },
  { tag: 'Exploratory', title: 'Bug Hunt Write-up', desc: 'An exploratory testing session on a public web app, documenting a charter, findings, and severity calls.', href: '#', cta: 'Read write-up' },
]
