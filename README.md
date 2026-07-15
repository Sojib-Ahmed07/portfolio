# Sojib Ahmed — Portfolio

Personal portfolio site for Sojib Ahmed, a junior full-stack developer.
Built with React + Vite, animated with Framer Motion.

**Live projects featured:** NexMart (multi-vendor marketplace) & Craftora (e-commerce platform)

## Tech stack

- **React 19** + **Vite** — build tooling
- **Framer Motion** — scroll reveals, spotlight/tilt cards, magnetic buttons, custom cursor
- **lucide-react** + **react-icons** — iconography
- Plain CSS with CSS custom properties (no framework) — see `src/index.css` for the design tokens

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/   # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
                # + shared: Background, CustomCursor, ScrollProgress, TiltCard, MagneticButton
  data/         # techIcons.jsx — skill/tech name -> icon lookup
  hooks/        # usePrefersReducedMotion, useFinePointer
  index.css     # design tokens + global utility classes
public/
  Sojib_Ahmed_CV.pdf   # served by the "Download CV" button in the Hero section
```

## Notes

- Custom cursor, tilt, and magnetic-button effects are automatically disabled on touch
  devices and for users with `prefers-reduced-motion` enabled.
- To update content, edit the `PROJECTS` / `CATEGORIES` / `TIMELINE` / `CONTACTS` arrays
  at the top of the matching component file — the layout and animation are decoupled
  from the data.
