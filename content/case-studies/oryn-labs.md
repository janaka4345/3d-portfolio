---
slug: "oryn-labs"
title: "Oryn Labs"
tagline: "Static-first corporate engineering platform and multi-channel lead-capture architecture enforcing automated 100/100/100/100 Mobile & Desktop Lighthouse gates."
summary: "A production Next.js App Router platform replacing a legacy static prototype with 12 statically pre-rendered routes, viewport-deferred client islands, 4 Zod-validated Server Actions with a strategy-pattern EmailTransport, WCAG AA/AAA dual-theme tokens, and a 3-gate automated production verification harness."
domain: "Corporate Engineering Platform & SEO Architecture"
role: "Senior Full-Stack Engineer"
teamContext: "Solo Engineer (Architecture, Design System, Full-Stack Lead-Capture, SEO & Automated Verification)"
timeframe: "2026"
order: 8
featured: false
pillars:
  - "fullstack-frontend"
  - "cloud-devsecops"
skills:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "Design Systems"
  - "SEO & Core Web Vitals"
  - "Vitest"
  - "Playwright"
  - "CI/CD"
  - "RBAC & Security"
  - "Clean Architecture"
highlights:
  - label: "Lighthouse Gate"
    value: "100/100/100/100 M & D"
  - label: "Static Footprint"
    value: "12 SSG routes · 0 3P JS"
  - label: "Quality Harness"
    value: "59 Vitest + E2E verify"
visibility: "open-source"
liveUrl: "https://orynlabs.site"
repoUrl: "https://github.com/janaka4345/orynlabs"
---

## Executive Summary

**Oryn Labs** is a production corporate engineering platform and multi-channel lead-capture system built from the ground up with **Next.js 16 App Router**, **React 19**, and **Tailwind CSS v4**. The rebuild replaced a legacy static HTML/CSS/JS marketing prototype—which suffered from crawl-invisible modal content, mocked browser-only forms, render-blocking stylesheets, and GPU-heavy compositing—with a statically pre-rendered, WCAG AA/AAA-compliant, full-stack web application.

Rather than relying on manual QA or ad-hoc spot checks, the platform ships with a **three-gate automated production verification suite** (`pnpm verify:production`) that boots a real `next start` server and programmatically enforces Schema.org JSON-LD contracts, cross-viewport Playwright E2E user journeys (`375px`, `768px`, `1440px`), and **100/100/100/100 Lighthouse scores across Performance, Accessibility, Best Practices, and SEO on both Mobile and Desktop**.

| Dimension | Implementation Highlights |
| --- | --- |
| **Lighthouse Scores** | **100 / 100 / 100 / 100** (Performance, Accessibility, Best Practices, SEO) on both **Mobile & Desktop** across 8 audited routes |
| **Indexable Architecture** | **12 statically pre-rendered routes** (`SSG` + `generateStaticParams` with `dynamicParams = false`) + JSON-LD `@graph` + `next/og` social cards |
| **Full-Stack Lead Capture** | **4 Server Actions** with shared Zod v4 validation, silent honeypot spam mitigation, HTML escaping, and 5 MB binary resume attachments |
| **Third-Party Overhead** | **0** third-party tracking scripts, analytics pixels, or external font stylesheets (`next/font/google` self-hosted variables) |
| **Accessibility & Contrast** | WCAG **AA/AAA** verified Light (default) and Dark semantic tokens, zero-FOUC theme persistence, full keyboard & reduced-motion support |
| **Automated Quality Gates** | **59 Vitest tests** across 12 suites + live `next start` **SEO, Playwright E2E, and Lighthouse 13** production verification harness |

---

## Role & Team Context

I architected and delivered Oryn Labs end-to-end as **Senior Full-Stack Engineer**, owning:

- **Static-First & Island-Hydrated Architecture:** Audited the legacy prototype, elevated all case studies, insights, and legal pages into 12 statically pre-rendered App Router routes, and designed the `useInViewLoad` / `LazyToaster` / `ConsultationProvider` deferred hydration boundaries.
- **Full-Stack Lead-Capture & Domain Core:** Implemented the pure TypeScript pod budget/timeline estimator (`estimator.ts`), UTC-safe weekday slot generator, 4 Zod v4 Server Actions (including 5 MB multipart resume uploads), and the 3-mode `EmailTransport` strategy adapter (`resend`, `fallback`, `memory`).
- **Accessible Dual-Theme Design System & Technical SEO:** Engineered the Tailwind CSS v4 `@theme inline` token system with verified WCAG AA/AAA ratios across Light and Dark modes, programmatic `1200×630` `next/og` social cards, and route-specific Schema.org JSON-LD `@graph` schemas.
- **Executable Production Verification:** Authored the 59-test Vitest suite and `scripts/verify-production.mjs` enforcing SEO contracts, responsive E2E flows, and strict 100/100 Lighthouse gates against a live production build.

---

## Problem & Constraints

Rebuilding the legacy marketing prototype to showcase Oryn Labs' **AI Velocity Pods**, **SaaS Engineering**, **Cloud-Native Systems**, and **Cybersecurity & DevSecOps** practices surfaced four structural blockers:

1. **Crawl-Invisible Modal Content:** Case studies and engineering insights existed solely inside client-side JavaScript modals—unindexable by search engines and lacking shareable canonical URLs or structured metadata.
2. **Simulated, Unprotected Lead Forms:** Consultation bookings, career applications, direct inquiries, and newsletter signups were mocked in browser memory with zero server validation, spam mitigation, file upload handling, or email delivery—while `Privacy Policy` and `Terms of Service` links looped back to dead placeholders.
3. **Throttled Mobile CWV & GPU Bottlenecks:** Render-blocking external font stylesheets, card-wide `backdrop-filter: blur()` compositing layers, eager full-page widget hydration, and missing `prefers-reduced-motion` rules degraded mobile Lighthouse performance and layout stability.
4. **Contrast & Brand Token Debt:** Inherited contrast pairings failed WCAG AA thresholds across light and dark surfaces and lacked deterministic automated verification against regressions.

---

## Architecture & Key Decisions

Every marketing, editorial, and legal route pre-renders statically at build time for instant FCP/LCP, while interactive workflows hydrate lazily on viewport entry or user intent and submit directly to type-safe Next.js Server Actions.

<figure data-diagram-title="Static-First Island-Hydrated Full-Stack Architecture">
<svg viewBox="0 0 820 360" width="820" height="360" role="img" aria-label="Oryn Labs static-first architecture connecting 12 SSG routes and lazy client islands to Next.js 16 Server Actions, pure domain modules, next/og, and decoupled EmailTransport modes">
  <defs>
    <marker id="ol-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ol-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="360" rx="12" fill="#0F172A" />

  <rect x="18" y="18" width="784" height="96" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="34" y="38" fill="#38BDF8" font-size="10.5" font-weight="700">Browser (Zero Third-Party Scripts · Self-Hosted next/font Variables)</text>

  <rect x="34" y="50" width="180" height="50" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="124" y="71" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">12 SSG HTML Routes</text>
  <text x="124" y="87" text-anchor="middle" fill="#BAE6FD" font-size="9">dynamicParams = false · CLS = 0</text>

  <rect x="228" y="50" width="186" height="50" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="321" y="71" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Lazy Client Islands</text>
  <text x="321" y="87" text-anchor="middle" fill="#94A3B8" font-size="9">useInViewLoad + LazyToaster</text>

  <rect x="428" y="50" width="184" height="50" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="520" y="71" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Consultation Wizard</text>
  <text x="520" y="87" text-anchor="middle" fill="#94A3B8" font-size="9">4-Step + Live Pod Estimator</text>

  <rect x="626" y="50" width="160" height="50" rx="6" fill="#1E293B" stroke="#38BDF8" />
  <text x="706" y="71" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">RHF + Zod v4</text>
  <text x="706" y="87" text-anchor="middle" fill="#BAE6FD" font-size="9">Shared Schema + Honeypot</text>

  <rect x="18" y="138" width="784" height="98" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" />
  <text x="42" y="158" fill="#38BDF8" font-size="10.5" font-weight="700">Next.js 16 Server Runtime (App Router · Server Actions &amp; Build Artifacts)</text>

  <rect x="34" y="170" width="204" height="52" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="136" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">4 Server Actions (≤ 6 MB)</text>
  <text x="136" y="207" text-anchor="middle" fill="#BAE6FD" font-size="8.8">consultation · careers · contact · brief</text>

  <rect x="252" y="170" width="182" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="343" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Pure Domain Modules</text>
  <text x="343" y="207" text-anchor="middle" fill="#94A3B8" font-size="8.8">estimator.ts · validations · content</text>

  <rect x="448" y="170" width="166" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="531" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">next/og Social Pipeline</text>
  <text x="531" y="207" text-anchor="middle" fill="#94A3B8" font-size="8.8">1200×630 PNG · Brand Arc SVG</text>

  <rect x="628" y="170" width="158" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="707" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Technical SEO</text>
  <text x="707" y="207" text-anchor="middle" fill="#94A3B8" font-size="8.8">JSON-LD @graph · Sitemap</text>

  <rect x="18" y="260" width="784" height="82" rx="10" fill="#111827" stroke="#10B981" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="34" y="280" fill="#10B981" font-size="10.5" font-weight="700">Decoupled EmailTransport Strategy Seam (src/lib/email/transport.ts)</text>

  <rect x="34" y="290" width="242" height="40" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="155" y="308" text-anchor="middle" fill="#ECFDF5" font-size="10" font-weight="700">Resend API Transport</text>
  <text x="155" y="322" text-anchor="middle" fill="#A7F3D0" font-size="8.5">Production HTML + 5 MB Resume Buffers</text>

  <rect x="292" y="290" width="242" height="40" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="413" y="308" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Structured Console Fallback</text>
  <text x="413" y="322" text-anchor="middle" fill="#94A3B8" font-size="8.5">Zero-Secret Local &amp; Preview Testing</text>

  <rect x="550" y="290" width="236" height="40" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="668" y="308" text-anchor="middle" fill="#FEF3C7" font-size="10" font-weight="600">In-Memory Test Transport</text>
  <text x="668" y="322" text-anchor="middle" fill="#FCD34D" font-size="8.5">59 Deterministic Vitest Assertions</text>

  <path d="M 706 100 L 706 126 L 26 126 L 26 196 L 32 196" fill="none" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ol-arrow-sky)" />
  <line x1="238" y1="196" x2="248" y2="196" stroke="#64748B" stroke-width="1.5" marker-end="url(#ol-arrow-1)" />
  <line x1="531" y1="170" x2="531" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ol-arrow-1)" />
  <line x1="136" y1="222" x2="136" y2="256" stroke="#10B981" stroke-width="1.5" marker-end="url(#ol-arrow-1)" />
</svg>
<figcaption>Static-first Next.js 16 architecture combining 12 SSG routes, viewport- and intent-deferred client islands, 4 Zod-validated Server Actions, and a 3-mode EmailTransport strategy adapter.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Chosen Approach | Alternative Considered | Engineering Rationale |
| --- | --- | --- | --- |
| **Content Storage** | Strongly typed local TypeScript modules (`src/lib/content/*`) | External Headless CMS (Sanity / Contentful) | Eliminates network latency, webhook cache invalidation, and CMS ops overhead while keeping typed seams ready for future CMS adapters. |
| **Form Mutations** | Co-located Next.js Server Actions (`src/app/actions/*`) | Separate REST API Route Handlers (`/api/*`) | Shares typed request/response contracts with Zod v4 and handles native multipart `FormData` resume uploads with minimal boilerplate. |
| **Lead Persistence** | Stateless outbound delivery via `EmailTransport` (`ORYN-*` reference IDs) | Provisioning Postgres / Supabase | Avoids database migrations, PII retention tables, and backup overhead for low-volume enterprise leads while keeping inbox/CRM traceability. |
| **Client Hydration** | Viewport-deferred `next/dynamic(..., { ssr: false })` islands + sized skeletons | Eager full-page client hydration | Cuts initial JS parse/execute cost on throttled mobile to sustain 100/100 Lighthouse Performance while preserving `CLS = 0`. |

---

## Core Web Vitals Hydration, Server Actions & SEO Pipeline

### Reaching 100/100 Mobile & Desktop Lighthouse Without Sacrificing Interactivity

- **Viewport- & Intent-Gated Islands (`useInViewLoad`):** Below-the-fold widgets (`LazyNewsletterForm`, `LazyInsightsPreview`, `LazyServicePillarsTabs`, `LazyDirectInquiryForm`, `LazyContactFaq`) mount behind an `IntersectionObserver` (`200px` root margin) paired with `onFocus` and `onPointerEnter` triggers and height-matched placeholders (`min-h-[...]`) for zero Cumulative Layout Shift.
- **Interaction-Deferred Global Primitives & CSS Budget:** `LazyToaster` defers loading `sonner` until the first passive `pointerdown` or `keydown` event, while `ConsultationProvider` keeps the 4-step wizard unmounted until a `Book Consultation` CTA is clicked. Self-hosted `next/font/google` variables (**Syne**, **IBM Plex Sans**, **JetBrains Mono**), `.cv-auto` (`content-visibility: auto`) offscreen containment, and removing card-wide `backdrop-filter: blur()` eliminate main-thread and GPU bottlenecks.

### Four Server Actions, Pure Domain Estimator & Technical SEO

- **Authoritative Server Actions & Strategy `EmailTransport`:** `submitConsultationRequest` (`ORYN-CONS-XXXXXX`) recomputes pod pricing server-side via pure `calculateEstimate(tier, teamSize)` so clients cannot spoof quotes, alongside `UTC`-safe weekday slot generation. `submitCareerApplication` (`ORYN-APP-XXXXXX`) validates `.pdf`/`.doc`/`.docx` extensions, MIME types, and `≤ 5 MB` binary resume buffers (`bodySizeLimit: "6mb"`). All four actions enforce `safeParse` field errors, silent-success `website` honeypots, and `escapeHtml()` sanitization before dispatching through `EmailTransport` (`resend`, `fallback`, or `memory`).
- **12 SSG Routes, Schema.org `@graph` & `next/og` Cards:** Static routes (`/`, `/services`, `/careers`, `/contact`, 3 `/case-studies/[slug]`, 3 `/insights/[slug]`, `/privacy`, `/terms`) emit rich JSON-LD `@graph` nodes (`Organization`, `WebSite`, `ProfessionalService`, 5 `JobPosting` entries, `ContactPage`, `FAQPage`, `Article`, `BreadcrumbList`), typed `sitemap.ts`/`robots.ts`/`manifest.ts`, and `1200×630` PNG social cards rendered via `ImageResponse`.

---

## Accessible Dual-Theme Design System & Production Verification

- **WCAG AA/AAA Verified Light & Dark Tokens:** Semantic Tailwind CSS v4 `@theme inline` tokens enforce verified contrast ratios across Light (`#F4F6FB` / `#0F1424`, `5.45:1` primary, `5.58:1` muted) and Dark (`#0F1424` / `#F4F6FB`, `6.0:1` primary, `8.4:1` muted, `10.3:1` `#1FD1C4` accent), paired with zero-FOUC persistence, adaptive `OrynLogo` ink, skip-to-content navigation, Radix focus trapping, and global `prefers-reduced-motion: reduce` support.
- **Layer 1 — 59 Vitest Unit & Integration Tests (12 Suites):** Exercises all four Server Actions (valid payloads, Zod field errors, honeypot silent success, HTML escaping, oversized/bad-MIME resume rejection, binary attachments via `createInMemoryEmailTransport()`), estimator math across pod tiers/sizes, and SEO/OG artifact completeness without brittle module mocks.
- **Layer 2 — Live Production Verification Suite (`scripts/verify-production.mjs`):** Allocates a free port, boots `next start`, and runs three sequential release gates: (1) HTTP 200, metadata, PNG magic-byte (`0x89 0x50 0x4E 0x47`), JSON-LD `@type`, and zero-broken-link crawl checks across all 12 routes; (2) Playwright E2E sweeps at `375px`, `768px`, and `1440px` (`scrollWidth <= innerWidth`, zero console/page errors, theme reload persistence, 4-step consultation wizard, and PDF resume upload); and (3) isolated headless Chrome **Lighthouse 13 Mobile & Desktop audits** failing below **100/100/100/100**.

---

## Outcomes & Engineering Impact

- **100 / 100 / 100 / 100 Lighthouse Across Mobile & Desktop:** Sustained perfect scores across 8 representative routes on throttled mobile and desktop emulation with zero third-party script overhead and zero layout shift.
- **Full-Crawlability & Production Lead Pipeline:** Transformed an unindexable modal prototype into 12 statically pre-rendered routes with rich Schema.org JSON-LD `@graph` coverage and 4 hardened Server Actions supporting binary resume attachments.
- **Regression-Proof Release Confidence:** Encoding SEO contracts, multi-viewport Playwright E2E journeys, and 100/100 Lighthouse thresholds into a single `pnpm verify:production` command turned non-functional performance and accessibility goals into automated build guarantees.
