# Axiom Software Consultancy Website — PRD

## Problem Statement
Build a static website for a computer software consultancy service using HTML, JavaScript, and CSS. All pages must be static, content must be real, and the site is for study purposes only.

## Architecture
- **Stack**: React (CRA) + Tailwind CSS + Framer Motion
- **Design System**: Swiss Brutalism (Archetype 4) — sharp edges, monochrome + Klein Blue (#002FA7)
- **Fonts**: Outfit (headings), IBM Plex Sans (body), IBM Plex Mono (overlines)
- **Icons**: Phosphor Icons (@phosphor-icons/react)
- **Toasts**: Sonner via Shadcn UI
- **Backend**: Not used (static site only)

## User Personas
- Students studying web development and consultancy site design
- Developers looking for a reference implementation of a Swiss Brutalism marketing site

## Core Requirements (Static)
- [x] Home page with hero, stats, services preview, clients band, CTA
- [x] About page with story, values, timeline, mission
- [x] Services page with 6 detailed services and engagement process
- [x] Portfolio page with 4 case studies
- [x] Team page with 6 leadership members and culture section
- [x] Contact page with form and 3 office locations
- [x] Shared Navbar with desktop + mobile responsive menu
- [x] Shared Footer with massive "Let's Talk" CTA

## What's Been Implemented (Dec 2025)
- All 6 pages fully built with realistic static content
- Navigation works across all pages
- Contact form with toast notification (static, no backend)
- Mobile responsive navigation toggle
- Framer Motion entrance animations
- All data-testid attributes for testing
- Design follows Swiss Brutalism guidelines

## Prioritized Backlog
- P2: Add scroll-to-top on route change
- P2: Add SEO meta tags per page
- P3: Add light/dark mode toggle
- P3: Add page transition animations between routes

## Next Tasks
- Consider adding a blog/insights section
- Add testimonials carousel on home page
- Implement actual email sending for contact form
