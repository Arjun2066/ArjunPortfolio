# Arjun Verma · Developer Portfolio

A responsive portfolio for Arjun Verma, a B.Tech Computer Science student at VIT Vellore and software developer interested in backend engineering, full-stack applications, and open source.

Built with React, Vite, Tailwind CSS, Framer Motion, and AOS.

## Features

- Illustrated hero and About sections with responsive layouts.
- Technology logos and a categorized skills section.
- Project cards for deployed applications and work in progress.
- Open-source contribution cards with PR links, status badges, and a responsive connecting line.
- Certifications and learning cards with credential links where available.
- Contact form, social profiles, and a Buy Me a Coffee link.
- Scroll animations, hover transitions, and mobile navigation.

## Getting started

Use Node.js 24 LTS and npm.

```bash
git clone https://github.com/Arjun2066/ArjunPortfolio.git
cd ArjunPortfolio
npm ci
npm run dev
```

Open the local URL printed by Vite.

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  assets/              Illustrations and technology logos
  components/          Portfolio sections and navigation
  data/portfolioData.js  Profile, projects, contributions, and credentials
  App.jsx              Page composition
  index.css            Global styles and Tailwind configuration
  main.jsx             React entry point
public/                Static files
```

## Customization

Edit `src/data/portfolioData.js` to update profile information, projects, PR descriptions and statuses, and learning credentials. The logo row is defined in `src/components/About.jsx`.

Optional Vite environment variables can be added to a local `.env.local` file.

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Override the contact email |
| `VITE_GITHUB_URL` | Override the GitHub profile URL |
| `VITE_LINKEDIN_URL` | Override the LinkedIn profile URL |
| `VITE_RESUME_URL` | Show a resume download link when a URL is provided |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

Without EmailJS configuration, the contact form opens a prefilled email in the visitor’s email client. To send through EmailJS, configure all three EmailJS variables and set the recipient in your EmailJS template. Vite exposes `VITE_` variables to the browser, so never put private credentials in them.

## Deploy on Vercel

1. Import [ArjunPortfolio](https://github.com/Arjun2066/ArjunPortfolio) into [Vercel](https://vercel.com/new/import).
2. Select the Vite framework preset.
3. Set the build command to `npm run build` and output directory to `dist`.
4. Add any optional environment variables and deploy.

With the GitHub integration connected, pushes to the production branch trigger deployments.

## Links

- [GitHub](https://github.com/Arjun2066)
- [LinkedIn](https://www.linkedin.com/in/arjun-verma-1a0120387/)
- [LeetCode](https://leetcode.com/u/Arjunverma07/)
- [Buy Me a Coffee](https://buymeacoffee.com/vineetaarjv)
