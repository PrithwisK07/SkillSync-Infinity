<div align="center">

<img src="public/icon-192.png" width="88" alt="SkillSync Infinity logo" />

# SkillSync Infinity

**An AI-first career education company from Bengaluru, as a fast, animated Next.js site.**
Home, About, Journal and Courses, ported 1:1 from the original static site, with the same design, motion and transitions.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?logo=greensock&logoColor=white)](https://gsap.com)
[![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-5B3DF5)](https://lenis.darkroom.engineering)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20perf%20%C2%B7%20100%20SEO-0CCE6B?logo=lighthouse&logoColor=white)](#performance)
[![Node](https://img.shields.io/badge/Node-%E2%89%A5%2020.9-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)

<br />

</div>

<br />

## Index

1. [Highlights](#highlights)
2. [Preview](#preview)
3. [Pages and routes](#pages-and-routes)
4. [Tech stack](#tech-stack)
5. [Getting started](#getting-started)
6. [Project structure](#project-structure)
7. [How the 1:1 port works](#how-the-11-port-works)
8. [SEO](#seo)
9. [Performance](#performance)
10. [How the port was checked](#how-the-port-was-checked)
11. [Git workflow and branches](#git-workflow-and-branches)
12. [Known limitations and next steps](#known-limitations-and-next-steps)
13. [Author](#author)

<br />

## Highlights

- **Pixel-matched port.** Same markup, CSS, easing and timings as the original multi-page site. It was compared against the original at 12 scroll positions on desktop, plus a mobile pass.
- **Scroll-driven Home.** Loader, a floating 3D laptop hero, a toolkit arc, a community globe, sticky service rows, a CD-style course picker, a team stage with WebGL hover cards, and a giant footer wordmark.
- **Journal.** 35 articles with search, topic and read-time filters, sorting, pagination and a reading view.
- **Course library.** 39 courses with flagship folders, weekend sprints, filters and a detail view with an enquiry panel.
- **Overlay layers.** From Home, the menu opens Courses, Blog and About on top of the page, loaded from the real routes.
- **Smooth scrolling** with Lenis and GSAP timelines, installed from npm instead of a CDN.
- **SEO-ready.** Per-page metadata, social cards, JSON-LD, sitemap, robots, manifest and icons.
- **Fast.** Lighthouse performance 100 and SEO 100 on all four pages (unthrottled run), no layout shift.
- **Typed content.** Courses, articles, team and discs live in typed data modules, not in markup.

<br />

## Preview

> Captured from the production build (`npm run build && npm run start`) at 1440×900. The video above is a screen recording of the same build.

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/home-discs.jpg" alt="Home: pick a disc to load a course" /><br /><sub><b>Home</b>: pick a disc, load it into the drive</sub></td>
    <td width="33%"><img src="docs/screenshots/blog-library.jpg" alt="Journal library with search and filters" /><br /><sub><b>Journal</b>: 35 articles, search, filters, sorting</sub></td>
    <td width="33%"><img src="docs/screenshots/courses-detail.jpg" alt="Course detail with enquiry panel" /><br /><sub><b>Courses</b>: 39 courses and a detail view with enquiry</sub></td>
  </tr>
</table>

<br />

## Pages and routes

| Route      | What it is                                                                                  | Rendering                                 |
| ---------- | ------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `/`        | Home: loader, hero, toolkit, community, services, course discs, team, footer, overlay layers | Static HTML, animated by client engines   |
| `/about`   | About: who we are, values, gallery, insights, learning stack, team                          | Static HTML, animated by a client engine  |
| `/blog`    | Journal: library, search, filters, pagination, article reading view                         | Static shell, views drawn in the browser  |
| `/courses` | Courses: flagship folders, weekend sprints, library, course detail                          | Static shell, views drawn in the browser  |
| `/course/<slug>` | One page per course (39), complete in the HTML                                         | Static HTML, rebuilt hourly               |
| `/skill-sprints` | The weekend sprints, by topic                                                          | Static HTML                               |
| `/pay-after-placement` | Pay after placement on the Residency: conditions and questions to ask            | Static HTML, rebuilt hourly               |
| `/blog/<slug>` | One page per article (35), complete in the HTML                                          | Static HTML                               |

Generated routes: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`.

Cards on `/courses` and `/blog` link to these pages. The `#slug` addresses still work, and inside the home page's overlay layers the cards keep opening in place. The browser and the server draw a course or an article from the same templates (`src/lib/courses/template.ts`, `src/lib/blog/template.ts`).

Home nav jump targets: `top`, `courses`, `services`, `sprints`, `agency`, `community`, `why`, `team`.

<br />

## Tech stack

| Area          | Choice                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Turbopack), React 19                                             |
| Language      | TypeScript (the ported animation engines are marked `// @ts-nocheck`)                    |
| Animation     | GSAP 3.12.5, hand-written canvas / WebGL scenes                                          |
| Scrolling     | Lenis 1.3.27                                                                             |
| Styling       | The original CSS, split into one file per page, inlined into the HTML at build time      |
| Fonts, images | Self-hosted files in `public/`, cached for a year (fonts) and 30 days (images)           |
| Content       | Typed data modules in `src/data`                                                         |

There are only five runtime dependencies: `next`, `react`, `react-dom`, `gsap` and `lenis`.

<br />

## Getting started

Requires **Node 20.9 or newer**.

```bash
git clone <your-repo-url> skillsync-next
cd skillsync-next
npm install

npm run dev         # http://localhost:3000
npm run build       # production build
npm run start       # serve the production build
npm run typecheck   # tsc --noEmit
```

Optional environment variable:

| Variable               | Default                        | Used for                                                       |
| ---------------------- | ------------------------------ | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://skillsyncinfinity.com` | Canonical URLs, Open Graph, sitemap and structured data        |

```bash
NEXT_PUBLIC_SITE_URL=https://staging.example.com npm run build
```

<br />

## Project structure

```
skillsync-next/
├─ public/
│  ├─ fonts/  images/  about-images/  blog-images/   self-hosted assets
│  ├─ og/                                           social cards (1200×630) for the four pages
│  └─ favicon.ico  icon.svg  icon-192.png  icon-512.png  apple-touch-icon.png
├─ docs/                                            README media: media/ (tour video and preview), screenshots/
└─ src/
   ├─ app/
   │  ├─ (home)/      layout.tsx  page.tsx          "/"
   │  ├─ (about)/about/    …                        "/about"
   │  ├─ (blog)/blog/      …                        "/blog"
   │  ├─ (courses)/courses/ …                       "/courses"
   │  └─ robots.ts  sitemap.ts  manifest.ts
   ├─ components/
   │  ├─ home/      Loader, TopNav, Menu, HeroTrack, Toolkit, Services, Why, Discs, DiscPanel,
   │  │             Team, TeamModal, Footer, Layers, HomeEngine
   │  ├─ about/     Hero, WhoWeAre, Purpose, Gallery, Insights, LearningStack, TeamGrid, … AboutEngine
   │  ├─ blog/      BlogHeader, BlogNoscript, BlogEngine
   │  ├─ courses/   CoursesHeader, CoursesNoscript, CoursesEngine
   │  └─ shared/    SiteFooter, JsonLd
   ├─ data/         courses, articles, journal, team, disc-courses, tool-icons, about-insights
   ├─ lib/
   │  ├─ home/      smooth-scroll, intro, globe, services, discs, team, layers, nav, footer
   │  ├─ about/  blog/  courses/  shared/             one engine per page, plus shared dropdowns and motion
   │  ├─ seo.ts  site.ts  structured-data.ts         metadata, site URL, JSON-LD
   │  ├─ preload-fonts.ts  dispose.ts  nav.ts  footer-wheel.ts
   └─ styles/       home.css  about.css  blog.css  courses.css  site-footer.css
```

<br />

## How the 1:1 port works

The site was originally a set of static pages with large inline scripts. Rewriting every animation as declarative React would have changed timings, so the port is **hybrid**:

| Layer         | How it is ported                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Markup        | Converted to JSX components, one per section.                                                                                                     |
| Content       | Moved into typed modules under `src/data`.                                                                                                        |
| CSS           | The original CSS, split per page. Base64 fonts and textures became real files in `public/`.                                                       |
| Animation     | The original scripts, kept verbatim in `src/lib/*`. Each exports `initX()` and returns a cleanup function. A client `Engine` component runs it in `useEffect`. |
| Dependencies  | GSAP and Lenis come from npm, pinned to the versions the original loaded from a CDN.                                                              |
| Page changes  | Separate route groups with their own root layouts, so moving between pages is a full page load, as before.                                        |

Details worth knowing:

- **Cleanup.** `src/lib/dispose.ts` tracks every global listener an engine adds and removes them all when the component unmounts.
- **Blog and Courses** render their shell in React, and the engine fills `<main id="view">` with the library, article or course views.
- **Home** engines drive React-rendered markup. Home starts the smooth scroll and intro at once, then starts the seven remaining engines (globe, services, nav, discs, team, layers, footer) one task at a time, in the original order.
- **Overlay layers.** Opening Courses, Blog or About from Home loads the real route in an iframe and talks to it with `postMessage`, as the original did.
- `reactStrictMode` is off in `next.config.ts` so the engines mount once in development.

<br />

## SEO

| Area               | What is in place                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Metadata           | Title, description, canonical URL, robots rules, Open Graph and Twitter card per route (`src/lib/seo.ts`).                |
| Social cards       | `public/og/{home,about,blog,courses}.jpg`, 1200×630.                                                                      |
| Structured data    | JSON-LD rendered on the server: `EducationalOrganization` and `WebSite` (Home), `AboutPage`, a `CollectionPage` of 39 `Course` items, a `Blog` of 34 `BlogPosting` items, and `BreadcrumbList`. |
| Crawl files        | `robots.txt`, `sitemap.xml` and a web app manifest, generated from `src/app/*.ts`.                                         |
| Icons              | `favicon.ico`, `icon.svg`, 192 and 512 px PNGs, Apple touch icon.                                                         |
| No-JS fallback     | Every course and article has its own page that needs no JavaScript; `/blog` and `/courses` also ship a `<noscript>` list of links to them. |
| Language           | `lang="en-IN"` on every page.                                                                                             |

> **When you edit content.** After changing a course, move `COURSES_CHANGED` in `src/app/sitemap.ts`. After changing an article, set its date in `UPDATED` (`src/data/article-seo.ts`). A new article needs an entry in `journal.ts`, `articles.ts` and `article-seo.ts`; the build stops if one is missing.

<br />

## Performance

### Lighthouse

Run against the production build on a desktop profile with no throttling:

| Page       | Performance | SEO |
| ---------- | :---------: | :-: |
| `/`        | **100**     | **100** |
| `/about`   | **100**     | **100** |
| `/blog`    | **100**     | **100** |
| `/courses` | **100**     | **100** |

### Before and after the optimisation pass

| Metric                              | Before        | After         |
| ----------------------------------- | ------------- | ------------- |
| Home layout shift (CLS)             | 0.213         | 0.001         |
| Blog and Courses layout shift (CLS) | 0.92          | 0             |
| Home transfer size                  | 1,455 KB      | 424 KB        |

### What was done

- **Caching.** Long cache lifetimes for fonts (1 year, immutable), images (30 days) and icons (1 day), set in `next.config.ts`. Rename a file if you replace it under the same name.
- **Security headers.** `X-Content-Type-Options: nosniff`, a `Referrer-Policy` and `X-Frame-Options: SAMEORIGIN`. The `X-Powered-By` header is off.
- **Fonts and CSS.** Above-the-fold fonts are preloaded per route, and page CSS is inlined into the HTML (`experimental.inlineCss`).
- **Staged start-up on Home.** Loader, hero and smooth scroll run first. The other seven engines are separate chunks, loaded lazily and started one per task.
- **Lazy layers.** The Blog, Courses and About overlays are warmed when a visitor hovers, focuses or touches their link, or opens the menu, instead of two seconds after load.
- **No layout shift.** On Blog and Courses the footer stays hidden until the page content is drawn.
- **Modern output.** A `browserslist` target keeps the JavaScript output small.

> **Note on mobile scores.** Lighthouse's simulated slow-phone mode reports a Largest Contentful Paint of about 3.3 s on these pages, because the content of Blog and Courses is drawn by JavaScript. Home scores about 79 there and the other pages 89 to 90. Real timings improved after the optimisation pass; the simulated number is a modelling effect of that mode.

<br />

## How the port was checked

The original site and the Next.js build were served side by side and compared with a Playwright harness:

- **Scroll comparisons.** Full-page height and pixel difference at 12 scroll positions on Home (1440 px wide), plus a mobile (390×844) pass. Page heights match exactly (Home 15,636 px; Blog 3,911 px; Courses 5,364 px; About 9,169 px). The only differences are time-driven motion, such as the floating laptop, the marquee caret and the rotating discs.
- **Interactions.** Menu, About and Blog layers, team modal and disc panel were opened in both versions and compared (0.00% difference for the menu, the About and Blog layers and the team modal; the Courses layer differs by a mean of 0.62 on a 0 to 255 scale).
- **Console.** No console errors on any page.
- **Build checks.** `next build` and `tsc --noEmit` pass.
- **Not covered.** Touch gestures and the WebGL team hover cards were not tested on a real GPU.

<br />

## Git workflow and branches

`main` holds only the initial commit. All work happens on feature branches, which are merged into `develop` with `--no-ff` so the history shows each piece of work. Nothing is committed directly to `main`.


| Branch                      | What it holds                                                      |
| --------------------------- | ------------------------------------------------------------------ |
| `chore/project-scaffold`    | Next.js 16 + React 19 + TypeScript project setup                   |
| `feat/assets-fonts-images`  | Fonts, textures and imagery extracted from the original pages      |
| `feat/shared-footer`        | `SiteFooter` shared by About, Blog and Courses                     |
| `feat/data-modules`         | Site content moved into typed data modules                         |
| `feat/about-page`           | About route                                                        |
| `feat/blog-page`            | Journal route                                                      |
| `feat/courses-page`         | Courses route                                                      |
| `feat/home-page`            | Home route                                                         |
| `docs/readme`               | First README                                                       |
| `feat/seo`                  | Metadata, social cards, structured data, sitemap, robots, icons    |
| `perf/assets-and-loading`   | Caching, font preload, inlined CSS, staged Home start-up           |
| `docs/readme-showcase`      | Showcase README with screenshots                                   |
| `docs/readme-video`         | Tour video and preview GIF, trimmed to three screenshots           |

Commit messages follow Conventional Commits (`feat:`, `perf:`, `docs:`, `chore:`).

Starting new work:

```bash
git switch develop
git switch -c feat/my-change
# …commit…
git switch develop && git merge --no-ff feat/my-change
```

<br />

## Known limitations and next steps

- **Declarative animations.** Moving the ported engines to React would make them easier to maintain, but every timeline would need re-tuning to stay identical.
- **Mobile LCP.** Blog and Courses draw their first content with JavaScript. Rendering the first page of results on the server is the most direct way to bring the simulated-mobile LCP down.
- **Accessibility.** Home scores 92 in Lighthouse; the remaining findings are small tap-target sizes and some low-contrast text, left alone to keep the design identical.
- **Hardware testing.** Touch gestures and the WebGL team hover cards still need a pass on real devices.

<br />

## Author

Built by **Prithwis Karmakar** ([@PrithwisK07](https://github.com/PrithwisK07)), Tech Lead of SkillSync Infinity.

<div align="center">
<sub>SkillSync Infinity · Learn. Build. Grow.</sub>
</div>
