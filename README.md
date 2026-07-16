# Ekasi Business Academy — Website

A one-page marketing site for Ekasi Business Academy, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm run build` (or `npm run dev`) needs an internet connection so Next.js can fetch the Google Fonts (Bricolage Grotesque, Source Serif 4, IBM Plex Mono) used in `app/layout.tsx` — after that they're cached locally.

## Structure

- `app/layout.tsx` — fonts + metadata
- `app/page.tsx` — assembles all sections
- `app/globals.css` — design tokens (colors, etc.) as CSS variables, wired into Tailwind via `@theme inline`
- `components/` — one component per section: `Header`, `Hero`, `About`, `Services`, `MissionVision`, `Values`, `WhyUs`, `Closing`, plus `Reveal` (scroll-in animation wrapper), `Skyline` (rooftop motif) and `BridgeDiagram` (animated signature illustration)

## Design notes

- **Palette**: deep charcoal-green ink (`--ink`), warm parchment paper (`--paper`), ochre gold (`--gold` / `--gold-bright`), and veld green (`--green`) — all defined once in `app/globals.css`.
- **Type**: Bricolage Grotesque (display), Source Serif 4 (body), IBM Plex Mono (labels/eyebrows).
- **Signature element**: the animated bridge diagram in the About section, drawing itself in on scroll to visualise "bridging the gap between learning and real-world application."
- **Motion**: staggered word reveal in the hero, scroll-triggered reveals throughout (`Reveal.tsx`), a self-drawing bridge illustration, and a rooftop skyline motif that grows in on scroll in both the hero and footer. Everything respects `prefers-reduced-motion`.

## Deploying

Deploys as-is to Vercel, Netlify, or any Node host that supports Next.js. Run `npm run build && npm start` for a production server, or connect the repo to Vercel for zero-config deploys.
