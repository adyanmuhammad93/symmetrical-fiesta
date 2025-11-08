## EZclass — AI English Placement Test Landing

A marketing landing page for the EZclass AI‑powered English placement test. Built with the Next.js App Router, TypeScript, and Tailwind CSS, the page showcases how the test works, highlights key benefits, and guides users to start the test.

Key sections rendered on the homepage:

- Header with theme toggle and language selector
- Hero with CTA and product preview
- How It Works timeline and preview image
- Feature cards (AI accuracy, instant feedback, level placement, trust)
- Instant Results mockup
- CTA panel with supporting visual
- Footer with links and social block

---

## Tech Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS + class-variance-authority + tailwind-merge
- Radix UI primitives (Select, Separator, Slot, Progress)
- lucide-react icons

---

## Quick Start

Prerequisites:

- Node.js 18+ (LTS recommended)
- A package manager: pnpm (recommended), npm, yarn, or bun

Install dependencies and run the dev server:

```bash
# using pnpm (recommended)
pnpm install
pnpm dev

# or with npm
npm install
npm run dev

# or with yarn
yarn
yarn dev

# or with bun
bun install
bun dev
```

Open http://localhost:3000 to view the site.

---

## Available Scripts

- `dev` — start Next.js in development mode
- `build` — create an optimized production build
- `start` — run the production server after `build`
- `lint` — run ESLint on the codebase

---

## Project Structure

Important paths you may want to edit:

- `src/app/page.tsx` — homepage entry; composes the landing sections
- `src/components/SeoJsonLd.tsx` — structured data for SEO (WebSite + SearchAction)
- `src/screens/OurTestRedesign/` — sectioned UI for the landing
  - `sections/Header/Header.tsx` — header with dark mode toggle and language select
  - `sections/Hero/Hero.tsx` — hero headline, description, CTA, preview image
  - `sections/HowItWorks/HowItWorks.tsx` — steps and preview image
  - `sections/Features/Features.tsx` — feature grid
  - `sections/InstantResult/InstantResult.tsx` — result mockup image
  - `sections/CTA/CTA.tsx` — call‑to‑action section
  - `sections/Footer/Footer.tsx` — footer links
- `src/components/ui/` — lightweight UI primitives (Button, Card, Select, Separator, Progress)
- `public/` — static assets and images used across sections

---

## Styling and Theming

- Tailwind CSS is used for all layout and styles. Adjust tokens in `src/app/tokens.css` and global styles in `src/app/globals.css`.
- Dark mode is toggled by adding/removing the `dark` class on `html` (see the header’s theme switch).
- UI primitives are built with Tailwind and Radix; extend in `src/components/ui/`.

---

## SEO

- `SeoJsonLd` injects a minimal JSON‑LD WebSite schema and SearchAction. It uses `window.location.origin` at runtime to set `url`.
- Add conventional `<head>` meta via the Next.js App Router metadata API if needed.

---

## Assets

- All preview and decorative images live in `public/`.
- Replace the provided PNG/SVGs with your product visuals while keeping the same filenames or update the import paths in the sections.

---

## Environment Variables

No runtime environment variables are required for the landing page as provided. If you add analytics, forms, or external services, document them here.

---

## Deployment

Any platform that supports Next.js works. Vercel is recommended:

1. Run `pnpm build` (or your package manager’s equivalent).
2. Deploy the output with your platform (Vercel detects Next.js automatically).

Refer to Next.js production docs if you customize output or routing.

---

## Contributing

- Run `pnpm lint` before pushing changes.
- Keep sections small and composable in `src/screens/OurTestRedesign`.
- Prefer Tailwind utilities and existing UI primitives before adding new dependencies.

---

## License

This repository is for internal/assessment use. If you intend to open‑source or redistribute, add a proper license file and update this section.
