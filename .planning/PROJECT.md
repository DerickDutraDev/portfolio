# Portfólio — Derick Dutra

## What This Is

Portfolio website for Derick Dutra, a Brazilian Fullstack Developer and Computer Science student. Features interactive sections including a DualSense controller-driven skills explorer, project showcase, experience timeline, and contact information.

## Core Value

Showcase technical skills and projects through an engaging, interactive portfolio that demonstrates frontend expertise.

## Requirements

### Validated

- ✓ Hero section with scrambled text animation — existing
- ✓ Experience timeline with education sidebar — existing
- ✓ Project cards grid — existing
- ✓ Contact section with reveal-email — existing
- ✓ Custom cursor with GSAP — existing
- ✓ Smooth scroll with Lenis — existing
- ✓ Background interactive grid canvas — existing
- ✓ Skills section with DualSense controller + retro monitor — existing

### Active

- [ ] Refine skills section to match reference design faithfully

### Out of Scope

- Backend services or API integration — static portfolio
- Blog or CMS functionality — not planned

## Context

Built with React 19 + TypeScript 6 + Vite 8 + Tailwind CSS 4. GSAP for animations, Lenis for smooth scrolling. The skills section currently uses a DualSense controller SVG with interactive zones mapped to skill categories, displayed in a retro terminal monitor via a carousel.

## Constraints

- **Tech Stack**: React 19, TypeScript 6, Vite 8, Tailwind CSS 4 — must stay within this stack
- **Styling**: Tailwind CSS utility classes + custom CSS in index.css
- **Icons**: Simple Icons CDN (https://cdn.simpleicons.org) for skill icons

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| DualSense controller UI | Interactive engagement, unique portfolio differentiator | ✓ Good |
| Retro terminal monitor | Matches gaming/tech aesthetic of controller | ✓ Good |
| Simple Icons CDN | Free, consistent icon set for tech skills | ✓ Good |
| Keep current skills content | User wants to preserve existing skill list | — Pending |
| Copy reference idle state | Match naqeebali.me monitor idle (JS icon) | — Pending |

---

*Last updated: 2026-07-20 after initialization*
