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

## Banned-terms scan

`npm run build` ends with `scripts/scan-banned-terms.mjs`, which fails the build if any listed term appears anywhere in `out/`. The list is never committed. It comes from the `BANNED_TERMS` environment variable (comma or newline separated; a GitHub Actions secret and a Vercel environment variable) or, locally, from a gitignored `.banned-terms.local` file with one term per line. The scan prints only "scan passed" or the file that contains a hit. Without a list it fails on GitHub Actions and Vercel production builds, and warns elsewhere.

## Deployment

Every push to `main` deploys to production on Vercel. Pull requests get a preview deployment.
