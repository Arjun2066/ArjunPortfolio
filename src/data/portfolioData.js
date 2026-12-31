// ============================================================
// portfolioData.js — Centralized configuration for Arjun Verma's Portfolio
// All external links, personal info, and content in one place.
//
// Contact details can be overridden through Vite environment variables.
// ============================================================

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "vineetaarjun123@gmail.com";

export const personalInfo = {
  name: "Arjun Verma",
  firstName: "Arjun",
  brandName: "ARJUN VERMA",
  title: "Software Developer",
  location: "",
  emails: {
    primary: contactEmail,
    secondary: contactEmail,
  },
  summary:
    "B.Tech Computer Science student interested in software development, backend engineering, full-stack applications and open-source contributions.",
  resumeUrl: import.meta.env.VITE_RESUME_URL || null,
};

export const socialLinks = {
  buyMeACoffee: "https://buymeacoffee.com/vineetaarjv",
  github: import.meta.env.VITE_GITHUB_URL || "https://github.com/Arjun2066",
  leetcode: "https://leetcode.com/u/Arjunverma07/",
  linkedin: import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/arjun-verma-1a0120387/",
};

export const heroContent = {
  greeting: "Hi, I'm Arjun",
  titleHighlight: "Software Developer",
  subtitle: "B.Tech Computer Science student exploring backend engineering, full-stack applications and open source.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: { text: "Contact Me", href: "#contact" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `I'm <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Arjun Verma</span> — a Software Developer and B.Tech Computer Science student at VIT Vellore (class of 2029), interested in software development, backend engineering, full-stack applications and open-source contributions.`,
  highlights: [
    "Building practical software projects.",
    "Contributing to open-source repositories.",
    "Learning system design and backend technologies.",
    "Exploring AI-powered developer tools.",
  ],
  techStack: ["React", "Node.js", "MongoDB"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured approach while building software projects and learning how systems fit together.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Understanding the problem, constraints, and the technologies that fit the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Sketching data models, interfaces, and a clear path from idea to working software.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building full-stack features with React, Node.js, and the databases a project needs.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Testing, refining, and shipping projects that can be opened and used.",
    },
  ],
  endText: "Ready to build!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Languages",
      skills: [
        { name: "C++" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "Java" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "Hono" },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB" },
        { name: "PostgreSQL" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "AWS" },
      ],
    },
  ],
};

export const contentCreation = {
  badge: "",
  heading: "",
  description: "",
  categories: [],
};

// No leadership, internship, or certificate claims are included.
export const leadershipList = [];

export const internshipsList = [];

export const softSkillsList = [
  { name: "Building", icon: "🛠️", desc: "Building practical software projects." },
  { name: "Open Source", icon: "🌱", desc: "Contributing to open-source repositories." },
  { name: "Systems", icon: "📐", desc: "Learning system design and backend technologies." },
  { name: "AI Tools", icon: "✨", desc: "Exploring AI-powered developer tools." },
];

export const projects = [
  {
    id: "notes-app",
    number: "01",
    badge: "Live",
    title: "JustNote",
    description:
      "A web-based note-taking application that makes it easy to create, organize, edit, and manage personal notes through a clean and intuitive interface.",
    techTags: ["Notes", "Web App"],
    links: {
      demo: "https://justnote-azure.vercel.app/",
    },
    isFlagship: true,
  },
  {
    id: "render-clone",
    number: "02",
    badge: "Live",
    title: "Cloner",
    description: "A frontend recreation of Render's website, built to closely reproduce its visual identity, page layouts, and responsive user experience while exploring modern frontend development techniques.",
    techTags: ["Frontend", "Website Clone"],
    links: {
      demo: "https://arjun2066.github.io/clone_x/",
    },
    isFlagship: false,
  },
  {
    id: "gachaport",
    number: "03",
    badge: "Live",
    title: "Gachaport",
    description:
      "An interactive, anime-inspired portfolio experience combining Live2D character integration, a gacha-inspired interface, and an AI-powered assistant to create a more engaging way to explore projects and content.",
    techTags: ["React", "TypeScript", "AI Integration"],
    links: {
      demo: "https://gachaport-tan.vercel.app/",
    },
    isFlagship: false,
  },
  {
    id: "intervue",
    number: "04",
    badge: "Under Development",
    title: "Intervue",
    description:
      "An AI-powered interview preparation platform built around multiple collaborating AI agents. The platform is designed to simulate realistic technical interviews, evaluate candidate responses, provide personalized feedback, and help developers identify areas for improvement through an interactive interview experience.",
    techTags: ["AI Agents", "Interview Simulation", "Full-Stack Development"],
    links: {
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "openai-dots-clone",
    number: "05",
    badge: "Under Development",
    title: "Tachebot",
    description:
      "An AI agent collaboration workspace designed to connect independent agents, enabling them to communicate, exchange context, coordinate tasks, and collaborate through a unified, human-observable interface.",
    techTags: ["AI Agents", "Agent Collaboration", "Automation"],
    links: {
      demo: null,
    },
    isFlagship: false,
  },
];

// PR details are populated only when supported by a public source.
export const contributions = [
  {
    "name": "Microsoft FreeHand",
    "description": "Fixed temporary command-file cleanup when Bash startup fails on Windows, preserving the original startup error.",
    "tags": [
      "Python",
      "Windows",
      "Error Handling",
      "Testing"
    ],
    "prNumber": 1196,
    "prUrl": "https://github.com/microsoft/FreeHand/pull/1196",
    "status": "Merged"
  },
  {
    "name": "Microsoft TwinX",
    "description": "Improved MCP server diagnostics by preserving sanitized error details in SDK and browser snapshots, with recovery handling and regression tests.",
    "tags": [
      "TypeScript",
      "MCP",
      "Diagnostics",
      "Testing"
    ],
    "prNumber": 248,
    "prUrl": "https://github.com/microsoft/TwinX/pull/248",
    "status": "Merged"
  },
  {
    "name": "Microsoft TypeChat",
    "description": "Added HTTP-date support for Retry-After headers, including delay calculation, maximum delay clamping, and regression tests.",
    "tags": [
      "TypeScript",
      "HTTP",
      "API",
      "Testing"
    ],
    "prNumber": 604,
    "prUrl": "https://github.com/microsoft/TypeChat/pull/604",
    "status": "Merged"
  },
  {
    "name": "neo.mjs",
    "description": "Added a downloadable JSON comparison report to the Data Pipeline example, including worker performance metadata and the last successful comparison.",
    "tags": [
      "JavaScript",
      "Playwright",
      "JSON",
      "E2E Testing"
    ],
    "prNumber": 23641,
    "prUrl": "https://github.com/neomjs/neo/pull/23641",
    "status": "Merged"
  },
  {
    "name": "Open-Agents",
    "description": "Added an accessible Copy button to the Prompt Playground’s System Prompt section, with clipboard support, copied feedback, and tests.",
    "tags": [
      "JavaScript",
      "Clipboard API",
      "Accessibility",
      "Testing"
    ],
    "prNumber": 2715,
    "prUrl": "https://github.com/DivyashreeR008/Open-Agents/pull/2715",
    "status": "Merged"
  },
  {
    "name": "changelog-bot",
    "description": "Documented Unicode title normalization and added regression tests for Japanese text, accents, emoji, and normalization collisions.",
    "tags": [
      "Unicode",
      "Testing",
      "Documentation"
    ],
    "prNumber": 487,
    "prUrl": "https://github.com/necoz-oss/changelog-bot/pull/487",
    "status": "Merged"
  },
  {
    "name": "unslop-anything",
    "description": "Extended entrance-animation detection to directional Animate.css v3 and v4 classes, with matching and non-matching regression tests.",
    "tags": [
      "JavaScript",
      "Animate.css",
      "Static Analysis",
      "Testing"
    ],
    "prNumber": 816,
    "prUrl": "https://github.com/erkamyaman/unslop-anything/pull/816",
    "status": "Merged"
  },
  {
    "name": "claude-bulkhead",
    "description": "Added Kilo Code CLI support to the agent registry, including process detection, configuration-directory recognition, and installation tests.",
    "tags": [
      "Node.js",
      "CLI",
      "Process Detection",
      "Testing"
    ],
    "prNumber": 26,
    "prUrl": "https://github.com/dooly6276/claude-bulkhead/pull/26",
    "status": "Merged"
  },
  {
    "name": "is-kit",
    "description": "Added regression tests verifying that property refinement helpers propagate the exact original exception instance.",
    "tags": [
      "TypeScript",
      "Jest",
      "Unit Testing"
    ],
    "prNumber": 652,
    "prUrl": "https://github.com/necoz-oss/is-kit/pull/652",
    "status": "Merged"
  },
  {
    "name": "Developer-Resources",
    "description": "Added a standardized GitHub pull request template covering descriptions, related issues, change types, testing, and contributor checklists.",
    "tags": [
      "GitHub",
      "Markdown",
      "Documentation",
      "Open Source"
    ],
    "prNumber": 9,
    "prUrl": "https://github.com/DEVengerz/Developer-Resources/pull/9",
    "status": "Merged"
  },
  {
    "name": "open-source-radar",
    "description": "Translated Chapter 8 on reviews, feedback, and rejection into Arabic and added it to the Arabic documentation navigation.",
    "tags": [
      "Documentation",
      "Arabic",
      "Localization",
      "Open Source"
    ],
    "prNumber": 870,
    "prUrl": "https://github.com/TanbirRamim/open-source-radar/pull/870",
    "status": "Merged"
  },
  {
    "name": "kana-dojo",
    "description": "Added a Japanese cultural etiquette entry covering escalator usage, regional customs, and recommended behaviour.",
    "tags": [
      "Japanese",
      "JSON",
      "Localization",
      "Community"
    ],
    "prNumber": 35132,
    "prUrl": "https://github.com/lingdojo/kana-dojo/pull/35132",
    "status": "Merged"
  }
];

export const certificates = {
  featured: [
    {
      name: "Introduction to JavaScript Security",
      issuer: "The Linux Foundation",
      courseId: "LFS184",
      skills: ["JavaScript", "Web Security", "Application Security", "Secure Coding"],
      status: "Completed",
      credentialUrl: "https://www.credly.com/badges/1f0bd9b7-d65f-46c5-a6d1-55bb6a6fa9a3/",
    },
    { name: "Claude Code in Action", issuer: "Anthropic", skills: ["Claude Code"], status: "Completed", credentialUrl: "https://academy.claude.com/verify/95cc00b6850af168d782bc259b169781" },
    { name: "HackerRank JavaScript Certificate", issuer: "HackerRank", skills: ["JavaScript"], status: "Completed", credentialUrl: "https://www.hackerrank.com/certificates/6413eb379343" },
    { name: "AWS Cloud Practitioner", issuer: "AWS", skills: ["Cloud computing"], status: "In Progress", credentialUrl: null },
    { name: "GitHub Foundations", issuer: "GitHub", skills: ["GitHub", "Version control"], status: "In Progress", credentialUrl: null },
    { name: "MongoDB Node.js Developer", issuer: "MongoDB", skills: ["MongoDB", "Node.js"], status: "In Progress", credentialUrl: null },
  ],
};

export const education = {
  degree: "B.Tech Computer Science",
  institution: "VIT Vellore",
  cgpa: "",
  graduation: "2029",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Software Development",
    "React · Node.js · MongoDB",
    "Open Source & Backend",
  ],
  credential: "B.Tech Computer Science",
  copyright: `© ${new Date().getFullYear()} Arjun Verma | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
