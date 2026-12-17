/**
 * The curriculum vitae, transcribed from `public/resume-rounak-frontend.pdf`.
 *
 * The window this feeds is the document, readable: selectable text, a dark
 * appearance that is actually dark, and lines that fit a 390px screen. The PDF
 * stays the authoritative copy — it is embedded and downloadable from the same
 * window — so nothing here rewrites a fact, it repeats the document's own words
 * in a form the browser can lay out. If the PDF changes, change this file too:
 * the window says where its text came from rather than pretending to be a second
 * source of truth.
 */
export const resume = {
  name: 'Rounak Kumar',
  role: 'Full Stack Developer | n8n Automation Developer',
  /** The contact block as printed at the top of the document. */
  printed: {
    location: 'Delhi, India',
    phone: '+91 81787 82184',
    email: 'kumarrounak172@gmail.com',
    github: 'github.com/kumarrounakdev',
    portfolio: 'kumarrounak.is-a.dev',
  },
  summary:
    'Full Stack Developer skilled in the MERN stack (MongoDB, Express.js, React, Node.js), building responsive web applications and RESTful APIs. ' +
    'Experienced in automating real-world workflows with n8n, webhooks and API integrations. ' +
    'Built four React-based projects, including a MERN blogging platform and a booking system with automated email notifications.',
  skills: [
    { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux Toolkit', 'Vite', 'GSAP'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'bcrypt'] },
    { group: 'Database', items: ['MongoDB', 'Mongoose'] },
    { group: 'Automation', items: ['n8n', 'Webhooks', 'API Integration', 'SMTP'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'] },
  ],
  projects: [
    {
      name: 'Inkheaven — Tattoo Studio Management System',
      github: 'https://github.com/kumarrounakdev/inkheaven',
      tech: ['React 19', 'Vite', 'JavaScript', 'GSAP', 'n8n', 'Docker', 'SMTP', 'CSS'],
      points: [
        'Built a booking website, admin dashboard and n8n automation workflow, connected through a shared webhook.',
        'Implemented appointment validation, slot-availability checks and alternative-slot suggestions.',
        'Developed admin tools to search, filter, confirm, reschedule and manage appointments, with CSV export.',
        'Automated customer email notifications with n8n and SMTP, including a flow where customers pick from alternative slots when rescheduling.',
      ],
    },
    {
      name: 'BlogSphere — Full-Stack MERN Blogging Platform',
      live: 'https://blog-sphere-lv7k.vercel.app',
      github: 'https://github.com/kumarrounakdev/blog-sphere',
      tech: ['React 18', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Multer', 'Postman'],
      points: [
        'Built a full-stack blogging platform with a React frontend and an Express REST API on MongoDB, deployed using Vercel, Render and MongoDB Atlas.',
        'Implemented JWT authentication, bcrypt password hashing, role-based access control (user/admin), rate limiting and a password reset flow.',
        'Developed blog workflows with drafts and publishing, slug-based pages, search, filters, sorting, pagination and cover image uploads, plus likes, bookmarks and comments with ownership checks.',
        'Created a user dashboard and an admin panel to manage users, blogs, categories and inquiries, and documented the API with a 50-route Postman collection.',
      ],
    },
    {
      name: 'Personal Developer Portfolio',
      live: 'https://kumarrounak.is-a.dev/',
      github: 'https://github.com/kumarrounakdev/devfolio-v2',
      tech: ['React 19', 'Vite', 'JavaScript', 'GSAP', 'CSS'],
      points: [
        'Built an interactive macOS-inspired desktop-style portfolio with draggable windows, an interactive Dock and a Finder-style project browser.',
        'Added light and dark themes, animations and responsive mobile layouts.',
        'Created dedicated sections for projects, skills, education and contact information.',
      ],
    },
    {
      name: 'Component Vault',
      live: 'https://componentvault.netlify.app/',
      github: 'https://github.com/kumarrounakdev/component-vault',
      tech: ['React 19', 'Vite', 'React Router', 'Monaco Editor', 'CSS', 'localStorage'],
      points: [
        'Built a local-first workspace to store, organize, edit and preview reusable React components, using Monaco Editor for JSX/CSS with real-time previews.',
        'Implemented collections, custom tags, favourites, filtering and global search.',
        'Added JSON import/export, copy-to-clipboard, duplicate, restore and soft-delete, with data persisted in localStorage and no backend required.',
      ],
    },
  ],
  education: [
    {
      award: 'Bachelor of Computer Applications (BCA)',
      place: 'Manipal University Jaipur (Online)',
      when: '2026 — 2029 (Expected)',
      note: '',
    },
  ],
  certifications: [
    {
      name: 'Full Stack Web Development',
      place: 'DICE Academy, Tilak Nagar, Delhi',
    },
  ],
};

export default resume;
