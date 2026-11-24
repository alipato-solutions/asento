# Asento — website

Marketing site for **Asento**, a multidisciplinary firm in General Trias, Cavite: Architecture, Design-Build, Project Management and Property Listing. It's built with [Astro](https://astro.build) and uses no UI framework. Smooth scrolling uses [Lenis](https://lenis.darkroom.engineering/). All other motion is CSS, triggered by IntersectionObserver.

## Requirements

- Node.js **22.23.4 or newer** (Astro 7)

## Commands

| Command           | Action                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run check`   | Type-check all `.astro` and `.ts` files  |
| `npm run build`   | Build the production site to `./dist/`   |
| `npm run preview` | Preview the production build locally     |

## Structure

```text
images/                      Raw source material (logo, Facebook screenshots, full portfolio). Not used by the build.
public/favicon.svg           Asento mark
src/
├── assets/images/           Curated photography, optimised at build time by astro:assets
│   ├── hero/
│   ├── projects/<slug>/     cover + detail + gallery shots per project
│   └── site/                shared shots (construction, aerial, listing)
├── components/
│   ├── layout/              Header, Footer, BackToTop (on every page)
│   ├── sections/            One component per home-page section: Hero, Studio, Services, Process, Work, Contact
│   └── ui/                  Small reusable pieces: Icon, Logo, ProjectCard
├── data/                    All copy and content, separated by concern
│   ├── studio.ts            Business name, contact details, address, nav, stats
│   ├── services.ts          The four disciplines
│   ├── process.ts           Process stages + commitments
│   ├── projects.ts          Portfolio projects
│   ├── contact.ts           Enquiry form options
│   └── images.ts            Hero and studio images
├── layouts/BaseLayout.astro
├── pages/                   index.astro (one-page site) and 404.astro
├── scripts/
│   ├── main.ts              Entry point, wires everything up
│   ├── core/                Shared infrastructure: motion tokens, smooth scroll, reveals
│   └── features/            One module per interactive section: header, hero, process, work, contact
└── styles/
    ├── global.css           Imports only, in cascade order
    ├── base/                tokens (brand palette), reset, typography
    ├── layout/              frame grid, header, footer, back-to-top
    ├── components/          buttons, media
    ├── utilities/           motion system, reduced-motion (always imported last)
    ├── sections/            one file per section, matching components/sections
    └── pages/               page-specific styles (404)
```

## Editing content

- **Contact details, address and nav:** `src/data/studio.ts`
- **Add a project:** put photos in `src/assets/images/projects/<slug>/`, then add an entry to `src/data/projects.ts`. The first six projects fill the signature grid (the 1st and 4th are the large tiles). Every project is listed in the index.
- **Facebook link:** add it to `studio.socials` in `src/data/studio.ts` and an icon shows in the footer.

## Brand

The colours are defined in `src/styles/base/tokens.css` and come from the Asento logo:

| Token      | Value     | Use                                |
| :--------- | :-------- | :--------------------------------- |
| `--ivory`  | `#faf8f4` | Page background                    |
| `--mist`   | `#f3efe8` | Alternate bands                    |
| `--black`  | `#121212` | Logo charcoal, dark bands, buttons |
| `--gold`   | `#c1953e` | Logo gold, the accent colour       |

White text on gold fails contrast. Anything placed on gold uses `--on-gold` (ink).

## Hero annotations

The hotspots on the hero photo are fractions of the image (`spots` in `src/components/sections/Hero.astro`). If you replace the photo, update those values, plus `IMG_RATIO` and `IMG_POS_Y` in `src/scripts/features/hero.ts`. `IMG_POS_Y` must match the `object-position` in `src/styles/sections/hero.css`.

## Contact form

The form validates in the browser. Where it sends depends on `PUBLIC_CONTACT_ENDPOINT` (see `.env.example`):

- **Set:** the form POSTs JSON to that URL (Formspree, Web3Forms, Basin or your own API).
- **Not set:** the form opens the visitor's email app with the enquiry already filled in, addressed to `studio.email`.
