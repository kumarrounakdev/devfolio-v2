/**
 * ---------------------------------------------------------------------------
 * CENTRAL PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Everything on the website that is personal lives in this file (plus
 * projects.js, skills.js and education.js). Change the values below and the
 * whole interface updates — no component edits required.
 *
 * Honesty rule used throughout the app: a link/phone/email that is an empty
 * string is treated as "not configured", and the matching button is hidden
 * instead of pointing at a placeholder. Fill a value in and it appears.
 * ---------------------------------------------------------------------------
 */

/** The deployed origin, e.g. 'https://rounak.dev' — no trailing slash. It is what
 *  `og:url`, `og:image` and `<link rel=canonical>` are built from, because a share
 *  card needs absolute URLs and a wrong one is worse than none: leave '' and those
 *  tags are simply not emitted, instead of pointing at a domain nobody owns. */
const SITE_URL = 'https://kumarrounak.is-a.dev';

/** Your GitHub username only, e.g. 'octocat'. Leave '' to hide all GitHub UI. */
const GITHUB_USERNAME = 'kumarrounakdev';

/** Full LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle'. */
const LINKEDIN_URL = 'https://www.linkedin.com/in/kumar-rounak-dev/';

/** Where every mailto: link points. Leave '' to hide the email channel and action. */
const EMAIL = 'kumarrounak172@gmail.com';

/** International format with country code, e.g. '+919876543210'. Only digits and a leading '+'. */
const WHATSAPP_PHONE = '+918178782184';

/** Optional pre-filled first message. Left empty so the button opens the chat
 *  exactly as https://wa.me/<number> would; set it to prepend a line of text. */
const WHATSAPP_MESSAGE = '';

/** The CV itself, served from `public/`. The Résumé app embeds this file and the
 * File menu opens it directly; leave '' and both hide themselves rather than
 * pointing at a document that is not there. */
const RESUME_URL = '/resume-rounak-frontend.pdf';

/** The weather widget's location, e.g. 'Delhi' — set it and that tile becomes a
 * reading of a real forecast; leave '' and the tile says so instead of guessing. */
const CITY = 'Delhi';

/** Optional: the latitude/longitude of that city. When both are set the widget skips
 *  Open-Meteo's geocoding call and asks for the forecast directly — one request to one
 *  origin at load instead of two to two. Leave them null (or point CITY at a city you
 *  have not looked up) and the widget geocodes the name, as it always did. Values are
 *  the coordinates of New Delhi, from any map. */
const CITY_COORDS = { lat: 28.6139, lon: 77.2090 };

/** Optional portrait, e.g. '/avatar.jpg'. Left empty, the card prints the name
and draws nothing in its place — no initials tile and no grey box standing in for
a face that does not exist yet. */
const AVATAR_URL = '';

export const site = {
  /* The tab, the share card and the search snippet. Keep this aligned with the
     resume and the actual projects on the site. */
  title: 'Rounak Kumar — Full Stack Developer',
  description:
    'Interactive macOS-style portfolio by Rounak Kumar, a Full Stack Developer skilled in MERN, n8n automation, React projects, and practical web workflows.',
  appLabel: 'Rounak Kumar',
  lang: 'en',
  /** Absolute origin of the deployed site, or '' when it is not published yet. */
  url: SITE_URL,
};

export const profile = {
  name: 'Rounak Kumar',
  /* The line under the name in the hero, the About window and the phone card. */
  title: 'Full Stack Developer | n8n Automation Developer',
  headline: 'Building useful digital products and intelligent workflows.',
  description:
    'I build responsive web applications and RESTful APIs with the MERN stack, and automate real-world workflows using n8n, webhooks, and API integrations.',
  // status: 'available' | 'busy' | 'unavailable' — the dot is filled and pulses for
  // 'available' and sits flat for anything else; the word beside it is the reading.
  availability: { status: 'available', label: 'Open to opportunities' },
  // Button wording lives here too, so the hero and the Contact window always say
  // the same thing.
  actions: {
    projects: 'Explore Projects',
    contact: 'Contact Me',
    email: 'Send an email',
  },
  city: CITY,
  coords: CITY_COORDS,
  email: EMAIL,
  /* Interface guards. Cosmetic deterrence only — a page cannot prevent
     inspection — but they keep the desktop reading as an application. Set a
     flag to false and the browser gets that behaviour back. */
  guards: { contextMenu: true, devtools: true },
  phone: WHATSAPP_PHONE,
  whatsappMessage: WHATSAPP_MESSAGE,
  avatarUrl: AVATAR_URL,
  resumeUrl: RESUME_URL,
  links: {
    github: GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : '',
    githubUsername: GITHUB_USERNAME,
    linkedin: LINKEDIN_URL,
  },
  // Small chips under the hero description.
  techLabels: ['React', 'Node.js', 'Express', 'MongoDB', 'n8n', 'JavaScript', 'Vite'],
  // Shown in the hero side panel. Keep these factual.
  focus: [
    'Full-stack MERN applications with responsive React interfaces and RESTful APIs',
    'Workflow automation with n8n using webhooks, API integrations, and email notifications',
    'Practical developer tools and product features that solve real workflow problems',
  ],
};

export const about = {
  intro: [
    'I am a Full Stack Developer skilled in the MERN stack (MongoDB, Express.js, React, Node.js), building responsive web applications and RESTful APIs.',
    'I also automate real-world workflows with n8n, webhooks, and API integrations. I enjoy building products that are useful end to end — from the interface to the backend and the automation around it.',
  ],
  principles: [
    {
      title: 'Ship something usable',
      text: 'A feature is only finished when a real person can complete the task without explanation.',
    },
    {
      title: 'Small, readable code',
      text: 'Clear components, plain CSS, and straightforward logic that the next reader can understand quickly.',
    },
    {
      title: 'Debug from the evidence',
      text: 'Reproduce it, isolate it, then fix the cause — network tab, console, logs, in that order.',
    },
    {
      title: 'Automate the repeatable part',
      text: 'If a task repeats often, it becomes a workflow with clear triggers, checks, and fallbacks.',
    },
  ],
  building: [
    'React applications with Vite',
    'REST APIs with Node.js and Express',
    'MongoDB data models with Mongoose',
    'n8n workflows and webhook integrations',
  ],
  goals: [
    'Grow as a developer who can own features end to end — interface, API, deployment, and automation.',
    'Keep building production-quality habits: clean code, testing important flows, and practical problem solving.',
  ],
  // Rendered as a compact list in the About window; leave '' to hide an item.
  facts: [
    { label: 'Based in', value: 'Delhi, India' },
    { label: 'Working with', value: 'MERN, n8n, JavaScript' },
    { label: 'Preferred stack', value: 'MongoDB, Express, React, Node.js' },
  ],
};

export const contact = {
  intro:
    'Available for full-stack and automation work — freelance projects, internships, and junior developer roles. Email or WhatsApp is fastest; a call works well once there is a brief to talk through.',
  responseTime: '',
};

export const terminal = {
  host: 'rounak-dev',
  shell: 'zsh',
  // Each entry becomes a selectable command in the Terminal window.
  // Output lines are generated from the same config data as the rest of the site.
};

export default { site, profile, about, contact, terminal };
