# Vivek Rokadi — Data engineering portfolio

React, TypeScript and Vite. The site renders local content and fonts. React Router handles clean paths. Framer Motion, CSS, SVG and Lenis animate the site. There is no backend, runtime GitHub request, API key or contact form.

## Run locally

Use Node.js 24 LTS. Open a terminal in the folder containing package.json.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The pipeline intro plays on the first home visit in each tab. Skip with Escape or the Skip button. To see it again open the homepage in a fresh browser session. Reduced motion skips the intro, parallax and continuous animations. Every page load starts in dark mode. The sun and moon toggle the theme during a visit.

## Add a project

1. Copy `templates/project.json` to `src/content/projects/my-project.json`. The filename creates `/projects/my-project`.
2. Replace the text, technologies, category and order. Use a number for order. A lower number appears first. Set featured to true to include it on the homepage. All entries appear on /projects. Category filters are automatic.
3. Use exactly six short pairs in pipeline. Each pair contains the title and caption for a node. Aim for 12 characters or fewer in each. The first row reads left to right, then the second reads right to left. The diagram animates automatically.
4. Add one or more workflows to flows. Each stage has a short label, a title and an explanation. The page generates workflow and stage controls.
5. Optional fields include repo (HTTPS URL), metrics, sources, model, entities, quality, checks, decisions and result. See `src/content/projects/shopvista.json` for a complete example. Each metric has string fields value and label, plus optional short for cards. Only add verified numbers. The first five stack entries appear on regular cards. All appear in the case study.
6. Run `npm run validate` and check both the card and its detail page. Rebuild before deployment.

## Update the portfolio

- Edit `src/content/profile.json` for contact links, availability, experience, education, featured tools and certifications. Replace the PDF in public/resume and update the resume property if its name changes.
- Edit `src/content/skills.json` to add skills to existing groups or create a new group. The All list deduplicates names. Expertise items reference a project by filename without .json.
- Skill logos are mapped near the top of `src/pages/Home.tsx`. Unknown skills get a fallback icon.
- Change the hero headline and underline in `src/components/Hero.tsx`. The loader is in Intro.tsx. Edit color variables in `src/styles/base.css`.
- Local fonts are DM Sans and IBM Plex Mono. Their licenses are included under public/licenses.

## Check and deploy

```sh
npm run lint
npm run build
npm run preview
```

The build validates content, runs TypeScript and generates dist. The included build is ready to serve. Opening index.html by double-clicking does not support these routes. Serve from the domain root.

- Vercel can build the source using npm run build and publish dist. Keep vercel.json in the project root.
- Netlify can publish dist directly. The included _redirects enables link refreshes.
- For another host, serve existing files normally and rewrite other requests to /index.html with HTTP 200. Check a direct visit to /projects/shopvista/architecture. A subdirectory deployment needs adjusted asset paths and router basename.
