# moriscode

Personal site of Moris Mwai Wachira, Senior Process Automation Engineer. Live at [moriscode.vercel.app](https://moriscode.vercel.app).

The site is being rebuilt in small pull requests. Until that work lands, some sections still use the original effect components in `components/ui/`.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), exported as a static site (`output: 'export'`)
- React 19 and TypeScript
- Tailwind CSS 3
- Vercel for hosting, Web Analytics and Speed Insights

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
npm run lint
```

To preview the production build, serve the `out/` folder with any static file server, for example `npx http-server out`.

## Where things live

| Path | What it holds |
| --- | --- |
| `app/` | Root layout, page metadata and the home page |
| `components/` | One component per page section |
| `components/ui/` | Shared UI building blocks |
| `data/index.ts` | All page content: nav, about tiles, certifications, experience and social links |
| `public/` | Images and icons served as-is |

## Editing content

Most text changes happen in `data/index.ts`. Page title, description and social preview text are in `app/layout.tsx`.

## Logo and icons

`brand/mark.svg` is the single source for the logo: the header mark, `app/icon.svg` (favicon that follows the browser's light or dark scheme), `app/favicon.ico` (16 and 32 px), `app/apple-icon.png`, the manifest icons in `public/icons/` and `app/opengraph-image.png`. After editing it or the color tokens, run `npm run build:icons` and commit the outputs. The script rasterises with Playwright's Chromium, which is not a project dependency; see the note at the top of `scripts/build-icons.mjs`.

## Design rules

Motion
- CSS only, transform and opacity only, 150 to 300 ms per step, no loops.
- Everything is static under `prefers-reduced-motion`, and all content is visible without JavaScript.
- Section reveal (`components/ScrollReveal.tsx`): once per section, the headings, text, cards and figures inside it rise 16 px and fade in one after another, 70 ms apart (capped at 8 steps), 450 to 600 ms each. Moris asked for this on Dec 18; it is longer than the 300 ms used elsewhere. Only sections that start below the fold; the classes come off when it ends, so hover lifts work as before. Tiles in the moving Tools rows move as one row.
- Hero on load: the label, name, hook line, buttons and sample settle in turn over about 900 ms (CSS only, `.hero-rise`). The hook line only rises and never fades, so the largest paint is not delayed.
- Hover and focus lift (`.lift`): whole-card links, Tools tiles and certification cards scale to 1.02 (wide lead card 1.01), 200 ms, only under `(hover: hover) and (pointer: fine)`.
- Tools tiers move (`components/ToolMarquee.tsx`, CSS in `app/globals.css`): Moris chose this on Dec 17, an exception to the no-loop rule. Day to day slides left, Familiar slides right, about 6 s per tile, edges fade out. Rows pause on hover or focus, and a Pause button (or a tap on a row) stops both until pressed again. Under reduced motion they stand still and scroll sideways; without JS they move and pause on hover.
- Certifications sit in one sideways row (`components/ScrollRow.tsx`): native scroll snap, swipe on touch, Previous and Next buttons for mouse and keyboard. The scrollbar is hidden. Edges fade where more cards wait (right at the start, both sides in the middle, left at the end), so the cut-off card reads as "more this way" without looking hovered. Nothing moves on its own, so a growing list keeps the same height. Smooth scrolling is off under reduced motion; without JS the buttons hide and the row still scrolls.
- Tools and certification cards carry a large, faint, blurred watermark of the tool or issuer mark (`GlyphWatermark` in `components/ToolGlyph.tsx`) that takes the primary color on hover. Marks come from Simple Icons (CC0 files, the trademarks stay their owners'); Microsoft and AWS asked Simple Icons to remove theirs, so those tools get a generic watermark. Power Automate, Power Apps, Azure and AWS show the official icons from Microsoft's and AWS's icon packages (public/logos/) beside the name, unaltered and with no watermark, because Microsoft's icon terms forbid recoloring, cropping or rotating them. Certification cards show the earner's own badge files (public/badges/, resized only). REST APIs is a concept with no owner, so it gets a generic lucide icon. Moris accepted the trademark risk on Dec 17.
- Sketches carry no figure numbers (dropped Dec 17); outlines use the `flow-node-border` token, checked at 3:1 against cards in `check:contrast`.
- How I work tiles are buttons, so they take the lift too (1.015). Hover previews a stage on precise pointers; click, tap or Enter pins it. The lifecycle sketch, the progress track and the phone rail follow the active stage with color and transform transitions only, off under reduced motion. Without JS the tiles and sketch are static and the track is hidden.
- Exception, logo mark: plays once on page load (the hollow nodes pop in along the path, the path fades in to join them, then the filled end node lands, about 800 ms in total) and replays on hover or focus of the Home link.
- Exception, hero "Run a sample" (`components/HeroSample.tsx`): on click only, five file tokens hop through digitize, classify, extract and export; one detours through the classify validate box and one through the extract validate box. Each hop is one 300 ms transform, a hop every 380 ms, about 3.4 s per run (cap 6 s). No autoplay, no loop. Without JS or under reduced motion it shows the static final state and no button.
- Scroll trace (`components/ScrollTrace.tsx`): from 1280 px, a rail in the left margin with a small robot riding it. This robot is the one character on the site (Moris lifted the no-mascot rule for it on Dec 16); illustrations stay faceless. CSS scroll-driven animation, transform only, tied to scroll position so nothing plays on its own. Hidden under reduced motion and where scroll timelines are unsupported.
- Robot (`components/Robot.tsx`, original design, not based on any vendor mascot): eyes follow the mouse, a poke makes it squash and wave, it can be dragged and springs back, and it dozes after 8 s with no scroll or pointer movement. Below 1280 px (or without scroll timelines) it hides while you scroll and peeks in from the left edge when you stop; a tap brings it out for a moment. Each reaction plays once per action, nothing loops. Hidden from assistive tech and under reduced motion.

Background
- The page uses the drawing-sheet dot grid (`.sheet-grid`): hard 1 px dots in the border token every 24 px. No glows or color gradients.

Illustrations
- Inline SVG only (`components/sketches/StudySketches.tsx`): geometric, 2 px strokes at any size (`vector-effect: non-scaling-stroke`), theme tokens only.
- No gradients, shadows, faces, people or mascot. Synthetic labels only, no invented numbers. Each one under 8 kB gzipped.
- Preview them, with the layout map, at `/sketches` on a preview deployment.

## Updating the CV

The Contact section links to `public/moris-mwai-wachira-cv.pdf` (set in `site.config.ts` as `links.cv`). Moris owns its contents; the site only serves the file.

To update it, replace that file with the new PDF under the same name and merge to `main`. On GitHub: open `public/`, choose Add file, Upload files, drop the new PDF renamed to `moris-mwai-wachira-cv.pdf`, and commit on a new branch with a pull request. Vercel deploys it when the pull request merges. Keeping the name keeps every shared link working. To hide the link, set `links.cv` to `null`.

The banned-terms scan reads text files only, so it does not check the PDF.

## Banned-terms scan

`npm run build` ends with `scripts/scan-banned-terms.mjs`, which fails the build if any listed term appears anywhere in `out/`. The list is never committed. It comes from the `BANNED_TERMS` environment variable (comma or newline separated; a GitHub Actions secret and a Vercel environment variable) or, locally, from a gitignored `.banned-terms.local` file with one term per line. The scan prints only "scan passed" or the file that contains a hit. Without a list it fails on GitHub Actions and Vercel production builds, and warns elsewhere.

## Deployment

Every push to `main` deploys to production on Vercel. Pull requests get a preview deployment.

## Color
Teal is the primary color (name, buttons, links, the control point in each sketch). Amber is the secondary color, used only where it means something: steps where a person steps in, the logo's end node, the robot's antenna and cheeks. Moris tried indigo plus teal (PR 25) on Dec 17 and went back to teal plus amber. To switch again, change the `--primary`, `--accent`, `--accent-foreground`, `--ring`, `--flow-highlight`, `--flow-human`, `--robot-accent` and `--brand-secondary` values in app/globals.css, then run `npm run build:icons`.
