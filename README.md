# Syed Muneerul Zakireen · Full Stack Developer

I’m a MERN developer based in Bengaluru. I build React interfaces, Node.js APIs and cloud applications. This portfolio brings together five projects and the engineering decisions behind them, from encrypting files in a browser to validating payment webhooks.

[Résumé](public/resume.pdf) · [GitHub](https://github.com/Syedmuneer07) · [LinkedIn](https://www.linkedin.com/in/syed-muneerul-zakireen-476a481b2/) · [Email](mailto:syedmuneerzakk@gmail.com) [Live].(https://syedmuneerportfolio-sz.onrender.com/)

![Portfolio homepage with a monochrome particle globe and a marker over Bengaluru](public/share.jpg)

## Explore the projects

Each case study includes desktop and mobile screenshots, an architecture diagram and a technical challenge. The links below open the public applications.

| Project | Engineering focus |
| --- | --- |
| [SecureVault](https://securevault-web-g6nt.onrender.com/login) · [Source](https://github.com/Syedmuneer07/SecureVault) | How browser-side encryption, Firebase identity and private Cloudflare R2 storage work together. |
| [AI Web Builder](https://webbuilder-ai-1.onrender.com/) | How a prompt becomes editable code in Monaco and how the backend validates Razorpay webhooks. The live app is branded GenWeb.ai. |
| [Yaanendriya E-Commerce](https://yaanendriya.com/) | PostgreSQL query optimization and automated delivery through GitLab CI/CD on AWS. |
| [Employee Management System](https://syedmuneer07.github.io/EmployeeManager/) | Role-based access, JWT authentication and PostgreSQL stored procedures. |
| [Finance Tracker](https://vit-m.netlify.app/) | Synchronizing shared financial records with Firebase and exporting reports to CSV. |

## Run locally

Use **Node.js 24** and **npm**. From the project root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio runs without a database, API keys or a separate backend.

If Vite reports `vite:command-lock`, another development server is already running for this folder. Open the URL in the message or press **Ctrl+C** in the original terminal before restarting.

## Try the interactive features

- **Globe** — Drag or swipe to rotate Earth. The cyan marker identifies Bengaluru. With reduced motion enabled, the globe stays still until you interact with it.
- **Project gallery** — Open a case study, switch between desktop and mobile previews, and use the arrows to move between projects. Press **Escape** to close the dialog.
- **REST simulator** — In *Under the Hood*, enter `1` for SecureVault, `99` for a missing project or `abc` for an invalid ID. Turn off **Signed in** to see a `401` response. The simulator reads local project data.
- **Terminal** — Start with `help`, then try `whoami`, `projects`, `experience` or `resume`. Commands use a fixed lookup table and have no shell access.

## How the portfolio works

The site builds to static files with **React 19**, **TypeScript**, **Vite 8** and **Tailwind CSS 4**. The browser handles the interactive features.

| Area | Implementation |
| --- | --- |
| Globe | Three.js, React Three Fiber and Drei render a particle field using buffer geometry and a custom GLSL shader. The 3D code loads separately. Browsers without WebGL 2 display a static globe. |
| Geography | [earth.bin](public/earth.bin) contains 12,003 longitude and latitude pairs sampled from Natural Earth country boundaries via `world-atlas`. Each coordinate is a signed 16-bit integer in hundredths of a degree. |
| Motion | Canvas draws the binary background. Motion and Lenis handle transitions and scrolling. The background pauses when the tab is hidden. |
| Gallery | Radix Dialog manages focus and keyboard navigation. Local WebP screenshots let visitors browse projects without loading embedded sites. |
| Contact | React Hook Form and Zod validate the form. Sonner provides feedback. A `mailto:` link opens a draft for the visitor to review and send. |

**Email delivery** depends on a configured mail application. The portfolio does not store messages or send them from a server. Visitors can also use the email address shown in the contact section.

## Update the content

| To change | Edit |
| --- | --- |
| Profile, social links, experience, statistics, skills or education | [src/data.ts](src/data.ts) |
| Project descriptions, architecture, stack or links | [src/projects.ts](src/projects.ts) |
| Page sections, navigation or reusable controls | [src/main.tsx](src/main.tsx) and [src/ui.tsx](src/ui.tsx) |
| Project cards and case study dialogs | [src/Gallery.tsx](src/Gallery.tsx) |
| Globe, binary background or motion fallbacks | [src/Globe.tsx](src/Globe.tsx) and [src/Effects.tsx](src/Effects.tsx) |
| Contact form, simulator or terminal | [src/Tools.tsx](src/Tools.tsx) and [src/logic.ts](src/logic.ts) |
| Typography, responsive layouts or colors | [src/style.css](src/style.css) |
| Loading screen, metadata or structured data | [index.html](index.html) |
| Portrait, résumé, monogram or social preview | [public/](public/) |

### Add a project

1. Add a project object to the array in [src/projects.ts](src/projects.ts). Include a repository link only when the source is public.
2. Save two WebP screenshots in `public/`. The first number is the zero-based array index. For a sixth project, use `5-0.webp` for desktop and `5-1.webp` for mobile.
3. If you reorder projects, rename the screenshot pairs to match. Check both previews in the gallery and update the simulator’s example ID range in [src/Tools.tsx](src/Tools.tsx).

Everything in `public/` is published with the site. Keep the phone-free résumé there and use public or sanitized screenshots. Confirm credential status before marking any course as completed.

## Test and build

```sh
npm run lint
npm test
npm run build
npm run e2e
```

- `npm run lint` checks the source with ESLint. `npm test` runs the Vitest suite for form validation, draft encoding, simulated API responses and terminal commands.
- `npm run build` runs the TypeScript check and generates `dist/`. For type checking alone, run `npm run check`.
- `npm run e2e` requires **Google Chrome**. Playwright starts or reuses a preview on port `4317`. Build first so the tests exercise the latest changes. Coverage includes mouse and touch rotation, reduced motion, WebGL fallback, responsive layouts, navigation, résumé downloads, dialogs and the contact form.

Run `npm run preview` to inspect the production build locally. The separate Three.js bundle can trigger Vite’s size warning. The pinned 3D dependencies may also log a `THREE.Clock` deprecation warning.

## Deploy

Serve `dist/` at the **domain root**. The portfolio uses root-relative asset paths.

| Host | Configuration |
| --- | --- |
| Netlify | Connect the project root. [netlify.toml](netlify.toml) sets Node 24, the build command, publish directory and response headers. |
| Vercel | Choose the Vite preset, use `npm run build` and publish `dist`. |
| Render | Create a Static Site, run `npm ci && npm run build` and publish `dist`. |

Set `SITE_URL` to the final HTTPS origin in the host’s build environment. For local production builds, use [.env.example](.env.example) as a template for `.env.local`.

The [Vite configuration](vite.config.ts) checks `SITE_URL`, then Netlify’s `URL`, then `VERCEL_PROJECT_PRODUCTION_URL`. With an origin configured, the build generates `sitemap.xml`, adds it to `robots.txt` and uses an absolute social preview URL. Without one, the build skips the sitemap and uses a relative preview URL.

After assigning a custom domain, rebuild and check `/robots.txt`, `/sitemap.xml`, `/share.jpg` and `/resume.pdf` on the deployed site.
