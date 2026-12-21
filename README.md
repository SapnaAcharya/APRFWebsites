# APRF Website

Website for the Apex Policy Research Foundation (APRF).

Built with Next.js 16 (App Router), React, TypeScript, Tailwind CSS 4 and plain CSS.
A SQLite database (via Prisma) is being added so that content can be managed from an admin dashboard.

> **Important:** this version of Next.js has breaking changes. Before writing Next-specific code,
> read the guides in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

### Database (Prisma + SQLite)

The schema is in `prisma/schema.prisma` and migrations are in `prisma/migrations/`.

```bash
npx prisma migrate dev        # apply migrations locally
npx prisma studio             # browse and edit the data in the browser
```

- The `.db` file and every `.env*` file (except `.env.example`) must **never** be committed.
- Keep secrets in `.env.local`; list the variable names, with blank values, in `.env.example`.
- SQLite is a single file, so production hosting needs a **persistent disk**
  (VPS, or Railway/Render/Fly with a volume). It will not work on serverless hosting such as Vercel.
- Back up the `.db` file regularly, **together with the `uploads/` folder** (images uploaded in the admin).

## Project structure

```
src/
  app/            Routes (about, contact, events, publications, policy-research, ...)
  components/     Page sections and graphics, grouped by page
  data/           Typed data used by the pages
  styles/         Global CSS, split into base/, layout/ and pages/
prisma/           Database schema and migrations
public/images/    Photos and images (see the README inside each folder for credits)
```

Page CSS is global, so class names can collide across pages. Prefix new classes with the page or
component name (for example `cpath-` for the Contact "path" graphic).

## How the graphics are built

| Tool | Used for |
|---|---|
| Inline SVG | Diagrams: About map and Venn diagram, Contact "path into the form", publication covers |
| SMIL `animateMotion` | Envelopes travelling along curves on the Contact page |
| CSS keyframes and transitions | Small loops, fades and hover effects |
| framer-motion | Entrance and scroll animations, About scrollytelling |
| Lenis | Smooth scrolling and same-page anchor links such as `/about#vision` |
| lucide-react | Icons |
| Stock photos | Hero backgrounds for Contact and Events (temporary stand-ins) |

### Shared hero

`src/styles/pages/publications/breadcrumb.css` defines `.pub-breadcrumb` and `.pub-hero-photo`.
Use them on every page hero so breadcrumbs, height and type match across the site.

### Rules for graphics and content

- Do not invent counts, titles, authors, dates, data, findings or official APRF formats.
- Keep key text visible. Hover may only reveal extras, inside `@media (hover: hover)`.
- Respect `prefers-reduced-motion`.
- Mark decorative graphics `aria-hidden`.
- Sample records only behind an environment flag, and clearly labelled "Sample".
- Wording that APRF has not approved must be flagged "pending APRF approval".
- The About page is an overview only; domain detail lives on the Policy Research pages.

## Images

Hero photos in `public/images/contact/` and `public/images/events/` are temporary stock photos.
Replace them with real APRF photos and record the credit in the README in that folder.

### Uploaded images (admin → Media)

- Admins upload images in **Admin → Media** and choose them in the editors (for now: homepage hero
  and About preview image). Places are listed in `src/lib/media/slots.ts`; the built-in photos stay as defaults.
- Only JPG, PNG and WebP up to 5 MB are accepted, checked by file content. Every upload is converted to WebP,
  scaled to at most 2400 px and stripped of hidden data such as GPS location (`src/lib/media/storage.ts`, using `sharp`).
- Files are saved under random names in `uploads/` (or `UPLOAD_DIR`) and served by `src/app/media/[file]/route.ts`,
  because Next.js only serves files that were in `public/` at build time. `uploads/` is not committed.
- An image that a page uses cannot be deleted.

## Checking your work

Before opening a pull request:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm run build`
4. Look at the pages at phone widths (320, 375, 390, 430 px), tablet (768 px) and desktop (1440 px).

## Git workflow

- Never work on `main`. Make a branch per task, for example `feature/dynamic-site`.
- Commit in small steps, push the branch, and open a pull request to `main`.
- After the PR is merged: `git switch main`, `git pull origin main`, then branch from the updated `main`.
