/**
 * ---------------------------------------------------------------------------
 * PROJECTS
 * ---------------------------------------------------------------------------
 * One object per project; the Projects window and its detail view render
 * nothing but these keys. Every block is optional, so a small project can be
 * a name, a summary and a stack.
 *
 * Copy rules — the page has to be readable in one breath:
 *   summary   two sentences, no more
 *   parts     one short line per codebase, for projects that ship as several
 *   does      what it actually does, one clause each, under 12 words
 *   notes     the interesting decision, one sentence each, max three
 *   links     '' hides the button; never guess a URL
 * ---------------------------------------------------------------------------
 */

export const CATEGORIES = [
  { id: 'web', label: 'Web Apps' },
  { id: 'tools', label: 'Tools & Automation' },
];

export const featuredFilter = { id: 'featured', label: 'Featured' };

export const projects = [
  {
    id: 'inkheaven',
    name: 'InkHeaven',
    tagline: 'Tattoo studio system: booking site, dashboard, and n8n automation workflow.',
    categories: ['web', 'tools'],
    featured: true,
    art: 'ink',
    accent: '#e2577a',
    image: '',
    summary:
      'A tattoo studio management system with a booking website, admin dashboard, and an n8n automation workflow connected through a shared webhook. It handles appointment validation, slot management, and automated customer emails.',
    parts: [
      {
        name: 'Booking site',
        kind: 'Website',
        line: 'Public studio site with a booking flow that posts requests through a shared webhook.',
      },
      {
        name: 'Admin dashboard',
        kind: 'Dashboard',
        line: 'Manage appointments with search, filters, confirmations, rescheduling, notes, and CSV export.',
      },
      {
        name: 'n8n workflow',
        kind: 'Automation',
        line: 'Single workflow for routing, slot checks, validation, and SMTP email notifications.',
      },
    ],
    does: [
      'Booking flow connected to an n8n webhook backend',
      'Validates appointments and checks slot availability',
      'Suggests alternative slots when a request is unavailable',
      'Admin tools to confirm, reschedule, and manage bookings',
      'Automated customer emails with n8n and SMTP',
      'Reschedule flow lets customers pick alternative slots',
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'GSAP', 'n8n', 'Docker', 'SMTP', 'CSS'],
    notes: [
      'The booking site, dashboard, and automation workflow are designed as connected parts of one system.',
      'The workflow handles both booking logic and customer communication, reducing manual admin work.',
    ],
    links: { repo: 'https://github.com/kumarrounakdev/inkheaven', demo: '' },
  },
  {
    id: 'blogsphere',
    name: 'BlogSphere',
    tagline: 'Full-stack MERN blogging platform with auth, admin tools, and a REST API.',
    categories: ['web'],
    featured: true,
    art: 'desk',
    accent: '#3b82f6',
    image: '',
    summary:
      'A full-stack blogging platform with a React frontend and an Express REST API on MongoDB. It supports publishing workflows, authentication, user interactions, and admin management.',
    does: [
      'JWT auth with bcrypt password hashing',
      'Role-based access control for users and admins',
      'Drafts, publishing, search, filters, and pagination',
      'Likes, bookmarks, and comments with ownership checks',
      'Admin panel for users, blogs, categories, and inquiries',
      '50-route Postman-documented REST API',
    ],
    stack: ['React 18', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    notes: [
      'Built as an end-to-end MERN project with deployment across Vercel, Render, and MongoDB Atlas.',
      'Includes practical backend features like rate limiting, password reset flow, and API documentation.',
    ],
    links: {
      repo: 'https://github.com/kumarrounakdev/blog-sphere',
      demo: 'https://blog-sphere-lv7k.vercel.app',
    },
  },
  {
    id: 'desktop-portfolio',
    name: 'Personal Developer Portfolio',
    tagline: 'Interactive macOS-inspired desktop portfolio with windows, dock, and themes.',
    categories: ['web'],
    featured: false,
    art: 'desk',
    accent: '#4f8dff',
    image: '',
    summary:
      'An interactive macOS-inspired desktop-style portfolio built with React and GSAP. It features draggable windows, an interactive dock, a Finder-style project browser, and responsive mobile layouts.',
    does: [
      'Draggable desktop windows with open, close, and zoom states',
      'Interactive dock and Finder-style project browser',
      'Light and dark themes with animations',
      'Responsive mobile layout with app-style navigation',
      'Dedicated sections for projects, skills, and contact',
      'Config-driven content for easy updates',
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'GSAP', 'CSS'],
    notes: [
      'Built as a product-style portfolio to showcase both frontend craft and UI engineering details.',
      'Uses lazy-loaded window chunks and motion-aware interactions for better performance.',
    ],
    links: {
      repo: 'https://github.com/kumarrounakdev/devfolio-v2',
      demo: 'https://kumarrounak.is-a.dev/',
    },
  },
  {
    id: 'component-vault',
    name: 'Component Vault',
    tagline: 'Local-first workspace for reusable React components with live preview.',
    categories: ['tools'],
    featured: false,
    art: 'vault',
    accent: '#8b5cf6',
    image: '',
    summary:
      'A local-first workspace to store, organize, edit, and preview reusable React components. It uses Monaco Editor for JSX/CSS editing and persists data in localStorage with no backend required.',
    does: [
      'Monaco editor with JSX and CSS tabs',
      'Real-time component previews while editing',
      'Collections, custom tags, favourites, and search',
      'Filtering for faster component discovery',
      'JSON import/export for backup and reuse',
      'Copy, duplicate, restore, and soft-delete actions',
    ],
    stack: ['React 19', 'Vite', 'React Router', 'Monaco Editor', 'CSS', 'localStorage'],
    notes: [
      'Designed as a local-first tool, so it works without an account or backend.',
      'Data persistence and import/export make it practical for reusable personal component libraries.',
    ],
    links: {
      repo: 'https://github.com/kumarrounakdev/component-vault',
      demo: 'https://componentvault.netlify.app/',
    },
  },
];

export function projectCategories(project) {
  return (project.categories || [])
    .map((id) => CATEGORIES.find((category) => category.id === id))
    .filter(Boolean);
}

export function countByCategory(id) {
  if (id === featuredFilter.id) return projects.filter((project) => project.featured).length;
  if (id === 'all') return projects.length;
  return projects.filter((project) => (project.categories || []).includes(id)).length;
}

/** How many codebases a project ships as — drives the "3 parts" label. */
export function partCount(project) {
  return project.parts?.length ?? 0;
}

export default projects;
