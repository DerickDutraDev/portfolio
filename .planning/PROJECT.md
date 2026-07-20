# Portfólio — Derick Dutra

## Current State (v1.0)

**Shipped:** 2026-07-20

v1.0 is complete. The portfolio has:
- Skills section with DualSense controller UI mapped to skill categories (Languages, Frameworks, Databases, DevOps, Design), displayed via retro terminal monitor with carousel cycling
- Experience & Education section with Univértix (Ciência da Computação 2024–2028) and Freelancer timeline entries
- Other existing sections preserved: Hero (scrambled text), Projects, Contact (reveal-email), custom cursor (GSAP), smooth scroll (Lenis), interactive grid background

## What This Is

Portfolio website for Derick Dutra, a Brazilian Fullstack Developer and Computer Science student. Features interactive sections including a DualSense controller-driven skills explorer, project showcase, experience timeline, and contact information.

## Core Value

Showcase technical skills and projects through an engaging, interactive portfolio that demonstrates frontend expertise.

## Requirements

### Validated

- ✓ Hero section with scrambled text animation
- ✓ Experience timeline with education sidebar (Univértix, Freelancer)
- ✓ Project cards grid
- ✓ Contact section with reveal-email
- ✓ Custom cursor with GSAP
- ✓ Smooth scroll with Lenis
- ✓ Background interactive grid canvas
- ✓ Skills section with DualSense controller + retro monitor (JS icon idle state)
- ✓ Skills sections refined to match reference design faithfully
- ✓ Education timeline shows Univértix with location Minas Gerais/Matipó

### Active

- (None — next milestone not yet defined)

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
| Keep current skills content | User wants to preserve existing skill list | ✓ Done |
| Copy reference idle state | Match naqeebali.me monitor idle (JS icon) | ✓ Done |
| Timeline role/company render swap | Emphasize role as primary heading matching reference | ✓ Done |
| Dot halo via box-shadow | Create visual gap between dot and timeline line | ✓ Done |

## Next Milestone Goals

*(To be defined — run `/gsd-new-milestone` to start next milestone)*

---

*Last updated: 2026-07-20 — v1.0 archived*
