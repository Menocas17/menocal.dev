# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** technical recruiters and hiring managers at companies hiring remote full-stack (Rails or Next.js) or frontend (React/Next.js) developers, mostly US-based. They skim the site for a few seconds from a link in a résumé, LinkedIn profile or application, usually on a laptop during work hours.
- **Secondary:** engineers on the hiring loop who open the projects, demo and source to judge architecture and code quality.

## Product Purpose

Personal portfolio of Rodolfo Menocal, a full-stack developer (Ruby on Rails + React/Next.js) with professional Rails experience who leads the architecture of a production system with real users. Success means a reviewer understands within seconds that he ships real software end to end, then opens the FSY case study, the demo, downloads the résumé, or emails him.

## Positioning

- Full-stack developer: Ruby on Rails (professional since Aug 2026, plus FSY Management since Jul 2026) and React / Next.js (strongest in pure programming terms).
- Target roles: full-stack Rails, frontend React, or full-stack Next.js.
- Based in Nicaragua, works across US time zones, bilingual Spanish/English.
- B.S. in Software Development, BYU-Idaho (graduated Dec 2025, verifiable online).
- Works daily with AI coding agents: Claude Code, and the Pi coding agent with Qwen models. Frames himself as the architect and human filter: he designs the system, sets the quality bar, reviews and decides; the AI writes much of the code. Be upfront about this, it is a strength, not a secret.
- Origin story: repaired computers as a kid, moved to the hardware/software boundary, then to architecting web apps. Taking things apart to understand how they work is the through-line.

## Experience

### AG Software (Nicaragua, local company) — Junior Full-Stack Ruby on Rails Developer
- Started as an intern in August 2026, now Junior Full-Stack Ruby on Rails Developer. Use the real start date (Aug 2026) everywhere; do not backdate it.
- Product: a large, complex financial ERP built with Ruby on Rails.
- Work: new features and screens, bugs in financial calculations, PDF document migration issues, backend and frontend work, testing and new testing approaches (Cucumber/Capybara).
- Achievements:
  - Ranked #1 developer on the team with a 96% performance score. The score comes from the company's metrics system: QA rejections, code-review rejections, number of tasks delivered, and deviation from estimated time.
  - Delivered 76+ tasks (features and bug fixes of varying complexity) in the first 3–4 months.
  - Found latent bugs in the system and improved the architecture of models and controllers that misbehaved.

### FSY Management — Lead developer & technical lead (service project for the Church)
- Built as a service for the Church of Jesus Christ for FSY 2026 Managua-Caribe (For the Strength of Youth conference). He is the lead developer and technical lead; one other person helps, he does most of the work.
- Used by 121 staff members; about 600–700 people during the conference week counting youth.
- Replaced Excel, WhatsApp, external apps, manual headcounts and paper handouts.
- Measured outcomes:
  - Check-in of ~700 people on arrival day: from ~3 hours to ~30 minutes (QR check-in).
  - Hotel and camp room distribution: from a full day of manual work to one click, under 1 minute.
  - Agenda, informational videos and automatic alerts (push + email) replace printed material and keep everyone on the same page about when to move to the next activity.
  - Real-time tracking of companies, counselors and youth: who is missing, which companies are incomplete, who didn't arrive.
- Hardest problems: the overall architecture. Turning the conference requirements into an application: database design, backend, separation of responsibilities, role- and area-based authorization (who can see and edit what, including sensitive data of minors), and shipping it as an installable PWA everyone actually uses.
- Stack: Rails 8.1, Hotwire (Turbo + Stimulus), Tailwind CSS v4, ViewComponent, PostgreSQL (UUIDs, jsonb), Solid Queue/Cache/Cable, Web Push, Prawn (PDF), caxlsx/roo (Excel import/export), Active Storage on Cloudflare R2, Docker on Render, Neon, Brevo, GitHub Actions CI/CD (deploys only when tests, Brakeman, bundler-audit and RuboCop pass).
- Scale: ~30k lines, ~56 controllers, ~900 tests (Minitest + Capybara system tests), 569 commits since July 2026.
- Modules: participant registration and imports, hierarchical companies, QR check-in, infirmary, inventory, finances, agenda grid, rooms and hallways, org chart, alerts and notifications, video uploads (up to 4 GB direct to R2), PDF/Excel reports, audit log, interactive tutorial, own design system.
- Repository is private. A demo with fake data is possible. It must be labeled: fake data only (the real app holds minors' sensitive data), and the demo is on a free host so it may take a while to wake up.

## Projects (portfolio order)

1. **FSY Management** — flagship, presented as a case study (problem → architecture → outcomes).
2. **FitShare** — Next.js + Supabase social fitness app. Owner plans to improve it; keep it but secondary.
- Removed: **Notes App** (basic CRUD, slow cold start) and **Conduit** (RealWorld spec clone, reads as a tutorial exercise).

## Evidence on Hand

Real assets are in `public/`:
- Project screenshots: `fitshare.png` (FSY screenshots pending, must use fake data).
- Two portraits: `photo1.jpeg`, `photo2.jpeg`.
- Résumé: `cv_rodolfo_menocal_v1.pdf` (to update with AG Software and FSY, keeping its current visual style).
- BYU-Idaho diploma verification link.

Not yet available, and must not be invented:
- A fake-data FSY demo (an old Render deploy exists but is outdated). For now: screenshots + the production link (fsynicaragua.com), labeled as login-only for the real staff.
- Testimonials.

## Product Principles

- Prove, don't claim: show the work, the architecture and the measured outcomes, not adjectives.
- Be specific to Rodolfo. Anything another developer could copy-paste is filler.
- Respect the reviewer's time: résumé, FSY case study and contact must be reachable in one step.
- Be honest about seniority, the private repo, the fake-data demo, and the AI-assisted workflow.

## Visual Direction

Technological and minimalist. It should impress on first load without reading as AI-generated slop: one authored moment, not a pile of effects. Keep the simplified light/dark theme toggle the owner liked. The hero must be general (full-stack developer who builds software end to end), NOT tied to FSY: FSY is the flagship project, not the whole identity.

## Accessibility & Inclusion

WCAG AA contrast, keyboard navigable, reduced-motion respected. Primary language is English; reviewers may also read Spanish.
