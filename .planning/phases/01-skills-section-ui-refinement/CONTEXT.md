# Phase 1 — Skills Section UI Refinement: User Decisions

## Reference Target

- **Site**: https://naqeebali.me/
- **Section**: /SKILLS "The Stack"
- **Goal**: Faithfully match the reference layout, styling, and monitor idle state

## User Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Skills content | Keep current skills (no change to categories/items) | Preserve existing skill list specific to Derick's stack |
| Monitor idle state | Copy reference (JS icon + "JavaScript" text) | Match reference idle state instead of current "+" icon |
| Design approach | Faithful reproduction of reference | "Fielmente igual" — visually identical to naqeebali.me |

## Current Implementation

- **Skills.tsx**: Section wrapper with `/skills` label, "The Stack" title, controller + monitor layout
- **ControllerContext.tsx**: 5 categories (Languages, Frameworks, Design & UX, Databases, DevOps & Cloud), 22 skills total, mapped to DualSense buttons
- **ControllerSvg.tsx**: Interactive DualSense SVG with GSAP glow animations
- **Monitor.tsx**: Retro terminal with green/yellow/red dots, idle shows "+" icon
- **TrackpadCarousel.tsx**: Auto-rotating skill carousel with fade animations
- **Keyboard navigation**: WASD for D-pad, arrows for face buttons, Q/E for bumpers, Tab/R for triggers, Z/C for sticks

## Reference Observations

- Same DualSense controller + retro monitor concept
- 6 categories (adds "AI & ML" category)
- Different skill items (Go, Three.js, Prisma, Kubernetes, GitHub Actions, Framer, Storybook, OpenAI, Claude, etc.)
- Monitor idle shows JavaScript icon + "JavaScript" label
- Keyboard hints displayed below controller
- Specific spacing, font sizes, and color palette to match

## Key Changes Needed (Visual Only)

1. **Monitor idle state**: Replace "+" icon with JavaScript icon (from Simple Icons CDN) + "JavaScript" text
2. **Layout/spacing**: Match reference padding, gaps, and proportions
3. **Typography**: Match font sizes, weights, and colors for headings and labels
4. **Category labels**: May need styling alignment with reference
5. **CSS refinements**: Update skills-section CSS to match reference visual
