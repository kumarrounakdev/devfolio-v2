/**
 * ---------------------------------------------------------------------------
 * SKILLS
 * ---------------------------------------------------------------------------
 * Grouped by what you can actually do with them. There are deliberately no
 * percentage bars: a number such as "React 95%" cannot be defended in an
 * interview. An optional `note` is shown as muted text next to a skill.
 *
 * Items accept a plain string or { name, note }.
 * ---------------------------------------------------------------------------
 */

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    blurb: 'Responsive interfaces and component-driven web apps.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux Toolkit', 'Vite', 'GSAP'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    blurb: 'APIs and server-side application logic for MERN projects.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'bcrypt'],
  },
  {
    id: 'database',
    title: 'Database',
    blurb: 'Data modeling and persistence for web applications.',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'automation',
    title: 'Automation',
    blurb: 'Workflow automation using webhooks, APIs, and notifications.',
    items: ['n8n', 'Webhooks', 'API Integration', 'SMTP'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    blurb: 'Tools used for development, testing, and collaboration.',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'],
  },
];

/** Highlighted in the Skills window header as "primary stack". */
export const primaryStack = ['React', 'Node.js', 'Express', 'MongoDB', 'n8n', 'JavaScript'];

export default skillGroups;
