# 8ist Hub Website

Marketing site for **8ist Hub**, an agency for brand collaborations, influencer page management, and editing and scripting.

Built with **React 18 + Vite + Tailwind CSS 3 + JavaScript**. Routing by React Router, animation by Framer Motion, icons by Lucide.

## Getting started

```bash
npm install
cp .env.example .env     # optional: set VITE_FORM_ENDPOINT
npm run dev              # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format `src/` with Prettier (+ Tailwind class sorting) |

## Dependencies

**Runtime:** react, react-dom, react-router-dom, framer-motion, lucide-react, clsx

**Dev:** vite, @vitejs/plugin-react, tailwindcss, postcss, autoprefixer, @tailwindcss/forms, eslint (+ react, react-hooks, react-refresh plugins), prettier, prettier-plugin-tailwindcss

## Folder structure

```
8ist-hub/
├── index.html
├── public/                      # favicon, robots.txt, static files
└── src/
    ├── main.jsx                 # entry
    ├── App.jsx                  # router provider
    ├── index.css                # Tailwind + global styles
    ├── routes/
    │   └── AppRoutes.jsx        # all routes
    ├── pages/                   # one file per route
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Services.jsx
    │   ├── ServiceDetail.jsx    # /services/:slug
    │   ├── CaseStudies.jsx
    │   ├── HowWeWork.jsx
    │   ├── Creators.jsx
    │   ├── Contact.jsx
    │   └── NotFound.jsx
    ├── sections/                # big page blocks, grouped by page
    │   ├── home/                # Hero, ServicesOverview, Speed, FeaturedWork, Testimonials
    │   ├── about/               # Story, Values
    │   ├── services/            # ServiceBody
    │   ├── contact/             # ContactInfo, ContactForm
    │   ├── creators/            # CreatorPerks, CreatorForm
    │   └── shared/              # ProcessSteps, FAQSection, FinalCTA
    ├── components/
    │   ├── layout/              # Layout, Navbar, OffCanvasMenu, Footer, ScrollToTop
    │   ├── ui/                  # Button, Container, SectionHeading, Reveal, Marquee, Accordion, Field
    │   └── common/              # Logo, PageHeader, ServiceCard, CaseStudyCard
    ├── data/                    # ALL site content lives here (edit copy without touching JSX)
    ├── hooks/                   # useForm, useDocumentTitle, useScrollPosition, useLockBodyScroll
    ├── utils/                   # cn, api (form submit), validators, constants
    └── assets/                  # images, icons, fonts
```

## Editing content

Almost all copy sits in `src/data/`:

- `site.js` - email, location, social links
- `services.js` - the three services (also drives the `/services/:slug` pages)
- `caseStudies.js`, `testimonials.js`, `stats.js` - **placeholders, replace before launch**
- `faqs.js`, `process.js`, `values.js`, `keywords.js`

Add a case-study image by putting a file in `src/assets/images/`, importing it in `caseStudies.js` and setting `image`.

## Design system

Defined in `tailwind.config.js`: dark `ink` background, electric `accent` (#D4FF3A), `violet` secondary, Space Grotesk for headings and Inter for body text. The look is inspired by a bold, dark growth-agency style: big type, numbered process, case-study grid and an off-canvas menu.

## Forms

Contact and creator forms POST JSON to `VITE_FORM_ENDPOINT` (Formspree, Getform, your own API...). Without it they simulate success and log the payload in the console.

## Deploying

`npm run build`, then upload `dist/`. For Netlify/Vercel add an SPA rewrite so all paths serve `index.html`.


## 3D camera model attribution

The Canon AT-1 Retro Camera model is by AleixoAlonso on Sketchfab and is used under the Creative Commons Attribution 4.0 International (CC BY 4.0) license. Source: https://sketchfab.com/3d-models/canon-at-1-retro-camera-9de66868d0f240e985da00c9480bfc82
