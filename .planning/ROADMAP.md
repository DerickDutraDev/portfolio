# Roadmap: Portfólio

## Overview

Polish and refine the existing portfolio website, starting with aligning the skills section to the naqeebali.me reference design, then adding an experience/education journey map section.

## Phases

- [x] **Phase 1: Skills Section UI Refinement** — Align skills section layout, styling, and idle state to match naqeebali.me reference faithfully
- [x] **Phase 2: Experience & Education Section** — Add journey map section (/experience) with education timeline and freelance/personal project entries

## Phase Details

### Phase 1: Skills Section UI Refinement
**Goal**: Skills section matches reference design faithfully in layout, spacing, typography, colors, and monitor idle state
**Depends on**: Nothing
**Success Criteria** (what must be TRUE):
  1. Monitor idle state shows JS icon + "JavaScript" instead of "+" icon
  2. Layout, spacing, and typography match reference proportions
  3. All interactive controller zones function correctly
  4. Skill categories display in consistent card/icon layout matching reference
  5. Responsive behavior preserved across breakpoints
**Plans**: 1 plan

Plans:
- [x] 01-01-PLAN.md — Refine monitor idle state, add skill category grid, apply UI-SPEC CSS (typography/layout/colors/responsive)

### Phase 2: Experience & Education Section
**Goal**: Create an interactive journey map in the /experience section, adapted from naqeebali.me's design to reflect Brazilian context (Univértix Minas Gerais/Matipó for education, freelance and personal projects for experience)
**Depends on**: Phase 1
**Success Criteria** (what must be TRUE):
  1. Education timeline shows Univértix with location Minas Gerais/Matipó
  2. Experience entries display freelance projects and personal work
  3. Visual design adapts the original reference to match the portfolio's Brazilian context
  4. Section is responsive and consistent with overall site styling
**Plans**: 1 plan

Plans:
- [x] 02-01-PLAN.md — Update Experience.tsx data (Univértix, Freelancer) and refine CSS to match reference timeline design

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Skills Section UI Refinement | 1/1 | ✓ Complete | 2026-07-20 |
| 2. Experience & Education Section | 1/1 | ✓ Complete | 2026-07-20 |
