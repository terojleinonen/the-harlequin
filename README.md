# The Harlequin — Season One

The official site for an original fictional supernatural crime anthology. Season One, **The Cost of Truth**, follows an investigation in Mercy Harbor, New England, where a theater fire from 1987 and a present-day death begin to expose the story the town agreed to perform.

This repository contains the complete Season One web experience: a cinematic campaign page, story guide, town atlas, mythology map, historical archive, investigation boards, character profiles, and series dossier.

> The Harlequin, Mercy Harbor, and every character, place, organization, and event represented here are original fictional creations.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- CSS Modules and global Atlantic Gothic design tokens
- React Three Fiber for the optional Grand Meridian spatial archive
- Local JSON content; no database or external runtime service required

## Requirements

- Node.js 20.9 or newer
- npm 11 (the committed `package-lock.json` is the source of truth)

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set the public production origin:

```sh
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
```

This value is used as the metadata base for canonical social images. No secrets are required.

## Release checks

```sh
npm run typecheck
npm run build
npm run start
```

With the production server running in another terminal:

```sh
npm run check:links
```

The link checker starts at the home page, crawls every discoverable internal route, and fails on non-successful page responses. A different preview origin can be supplied explicitly:

```sh
npm run check:links -- https://preview.example
```

## Asset pipeline

Campaign portraits, archive documents, and key art are served as optimized WebP assets. Next.js may additionally negotiate AVIF at runtime. To regenerate release derivatives from the original production assets, run:

```sh
npm run optimize:assets
```

Original lossless production files should be retained outside this deployment repository. The Git repository contains only the optimized web derivatives required by the site.

## Deploy through GitHub and Vercel

1. Push this directory to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected framework preset as **Next.js**.
4. Add `NEXT_PUBLIC_SITE_URL` for Production and Preview environments.
5. Deploy. Vercel will run `npm run build` using the Node version declared in `package.json`.
6. After the preview is ready, run the internal link checker against its URL.
7. Review the preview at 390, 768, 1280, and 1440 pixels before promoting it to production.

Every pull request can receive its own Vercel preview when the Vercel GitHub integration is enabled. Production deployment should remain tied to the chosen production branch.

## Principal routes

| Route | Experience |
| --- | --- |
| `/` | Season One campaign entrance |
| `/story` | Eight-episode story atlas |
| `/mercy-harbor` | Interactive town and story map |
| `/mythology` | Connected mythology map |
| `/archive` | Historical archive and record search |
| `/evidence` | Active investigation boards |
| `/dossier` | Series and Season One dossier |
| `/grand-meridian` | Optional 3D spatial archive |

## Accessibility and responsive behavior

- Skip link and semantic navigation landmarks
- Keyboard-operable mobile menu with focus containment and Escape support
- Active-route indication through both visible styling and `aria-current`
- Visible focus states and reduced-motion support
- Responsive layouts designed for 390, 768, 1280, and 1440 pixel viewports
- Descriptive route titles and image alternatives for assistive technologies

## Content ownership

All source code, original world-building, copy, and project-specific visual assets in this repository belong to the project owner unless a dependency's own license states otherwise. Third-party packages remain subject to their respective licenses.
