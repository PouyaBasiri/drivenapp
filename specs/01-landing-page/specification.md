# Specification — Landing Page

**Feature ID:** `landing-page`
**Status:** Draft
**Author:** AI Skill Market Team
**Created:** 2026-12-13

---

## Overview

The landing page is the public-facing entry point of the AI Skill Market. It showcases featured skills, explains the platform's value proposition, and drives user registration.

---

## Requirements

### R1 — Hero Section
- MUST display a headline: "Discover AI-Powered Skills"
- MUST display a subtitle describing the marketplace
- MUST include a CTA button: "Get Started" linking to `/auth/register`
- MUST include a secondary CTA: "Browse Skills" linking to skill list

### R2 — Featured Skills Section
- MUST display a grid of featured/promoted skills (3–6 cards)
- Each card MUST show: skill thumbnail, title, author, price, rating
- MUST link each card to the skill detail page (`/skills/:id`)

### R3 — How It Works Section
- MUST display a 3-step explainer: Create → Publish → Earn
- Each step MUST have an icon, title, and description

### R4 — Footer
- MUST include copyright notice
- MUST include links: Privacy, Terms, Contact

### R5 — Responsive Design
- MUST be mobile-first responsive
- MUST work on all screen sizes (mobile, tablet, desktop)

### R6 — SEO
- MUST have proper meta tags (title, description, Open Graph)

---

## Acceptance Criteria

| ID | Criterion | How to Verify |
|----|-----------|---------------|
| AC1 | Hero section renders with headline and CTAs | Visual inspection |
| AC2 | Featured skills load from API | Skills display in grid |
| AC3 | How It Works section displays 3 steps | Visual inspection |
| AC4 | Footer renders with links | Visual inspection |
| AC5 | Page is responsive | Resize browser to mobile width |
| AC6 | Lighthouse score ≥ 90 | Run Lighthouse audit |