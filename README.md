# SkillSync Infinity

The SkillSync Infinity marketing site as a **Next.js 16 (App Router) + React 19 + TypeScript** app.
It is a 1:1 port of the original static site: same markup, CSS, animation timings and transitions.

| Route      | What it is                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| `/`        | Home: loader, hero, toolkit, services, community map, course discs, team, footer |
| `/about`   | About page                                                                 |
| `/blog`    | Journal: library, article and reading views, search, filters, pagination   |
| `/courses` | Courses: flagship folders, weekend sprints, library, course detail         |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

Node 20.9 or newer.

## Structure

```
src/
  app/
    (home)/   (about)/   (blog)/   (courses)/   one route group per page, each with its own root layout
                                                and its own CSS (as in the original multi-page site)
  components/
    home/ about/ blog/ courses/                 page markup as React components + a small client "Engine" component
    shared/SiteFooter.tsx                       footer shared by About, Blog and Courses
  data/                                         typed content: courses, journal posts, articles, team, discs, tool icons
  lib/
    home/ about/ blog/ courses/ shared/         the animation / interaction engines
    nav.ts dispose.ts footer-wheel.ts           helpers
  styles/                                       the original CSS, one file per page
public/
  fonts/ images/ about-images/ blog-images/     extracted from the original single-file pages
```

## How the port keeps the design identical

- **Markup** is converted to JSX components, and **content** lives in typed modules under `src/data`.
- **CSS is the original CSS**, split per page. Fonts and textures that were base64 blobs are now real files in `public/`.
- **Animation engines are ported verbatim.** The scroll-driven timelines, WebGL / canvas drawing, hover cards
  and views were written as imperative scripts. They live in `src/lib/*` (marked `// @ts-nocheck`), each exporting an
  `initX()` that returns a cleanup function, and are started from a client component in `useEffect`.
  This is what keeps timings and easing identical. GSAP 3.12.5 and Lenis 1.3.27 come from npm instead of a CDN.
- On **Blog and Courses** React renders the page shell and the engine draws the views into `<main id="view">`.
  On **Home** the engines drive the React-rendered markup. Moving these animations to declarative React is a
  possible later step, but it would mean re-tuning them.
- `reactStrictMode` is off in `next.config.ts` so the engines mount once in development.
- Separate route groups with their own root layouts mean moving between pages is a full page load, like the
  original. On Home, Blog / Courses / About open in overlay layers that load the real routes in iframes.

## Git workflow

- `main` is never committed to directly.
- `develop` is the integration branch.
- Each piece of work lives on its own branch (`feat/...`, `chore/...`, `docs/...`), is committed there with a
  conventional message, and is merged into `develop` with `--no-ff`.
- Release by opening a pull request from `develop` to `main`.
