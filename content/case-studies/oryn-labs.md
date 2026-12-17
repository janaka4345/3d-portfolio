---
slug: "oryn-labs"
title: "Oryn Labs"
tagline: "Static-first corporate engineering platform with viewport-deferred islands, 4 Zod-validated Server Actions, and automated 100/100 Lighthouse verification."
summary: "Rebuilt a crawl-invisible static prototype into a Next.js 16 App Router platform with 12 SSG routes, 4 Server Actions over a 3-mode EmailTransport, WCAG AA/AAA dual-theme tokens, 59 Vitest tests, and a 3-gate local production verification harness."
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
  - "Clean Architecture"
highlights:
  - label: "Core Web Vitals"
    value: "100/100 Lighthouse (Mobile & Desktop)"
  - label: "Zero-Bloat Architecture"
    value: "12 static SSG routes · 0 3rd-party JS"
  - label: "Release Verification"
    value: "59 Vitest + 3-gate local audit harness"
visibility: "open-source"
liveUrl: "https://orynlabs.site"
repoUrl: "https://github.com/janaka4345/orynlabs"
---

## Executive Summary

**Oryn Labs** is a corporate engineering platform and multi-channel lead-capture application built with **Next.js 16 App Router**, **React 19**, and **Tailwind CSS v4**. The rebuild replaced a legacy static prototype—where case studies lived in crawl-invisible modals, forms were mocked in browser memory, and render-blocking stylesheets plus card-wide blurs degraded mobile performance—with 12 statically pre-rendered routes, WCAG AA/AAA dual-theme tokens, and four Zod-validated Server Actions.

To prevent performance, accessibility, and technical SEO regressions, the repository ships an executable local harness (`pnpm verify:production`) that boots `next start` and enforces Schema.org JSON-LD contracts, multi-viewport Playwright E2E checks (`375px`, `768px`, `1440px`), and **100/100/100/100 Lighthouse 13 scores on Mobile and Desktop** across 8 routes, backed by **59 Vitest tests** across 12 suites.

---

## Role & Team Context

I architected and delivered Oryn Labs end-to-end as **Solo Engineer**:

- **Static-First & Island Hydration:** Promoted case studies, insights, and legal pages into 12 statically pre-rendered routes (`dynamicParams = false`) and built the `useInViewLoad`, `LazyToaster`, and `ConsultationProvider` deferred hydration boundaries.
- **Lead Capture & Domain Core:** Implemented the pure TypeScript pod estimator (`estimator.ts`), UTC-safe weekday slot generator, four Zod v4 Server Actions (including 5 MB multipart resume uploads), and the 3-mode `EmailTransport` strategy adapter.
- **Design System, SEO & Verification:** Authored the Tailwind CSS v4 `@theme inline` WCAG AA/AAA token system, `1200×630` `next/og` social cards, route-specific Schema.org `@graph` markup, the Vitest suite, and `scripts/verify-production.mjs`.

---

## Problem & Constraints

Rebuilding the prototype to represent Oryn Labs' **AI Velocity Pods**, **SaaS Engineering**, **Cloud-Native Systems**, and **Cybersecurity & DevSecOps** practices surfaced four constraints:

1. **Crawl-Invisible Modal Content:** Case studies and engineering insights existed only inside client-side JavaScript modals, leaving them unindexable with no canonical URLs or structured metadata.
2. **Mocked, Unprotected Lead Forms:** Consultation bookings, career applications, direct inquiries, and newsletter signups were simulated in browser memory with no server validation, spam mitigation, resume upload handling, or outbound email—while legal links pointed to dead placeholders.
3. **Throttled Mobile CWV & GPU Bottlenecks:** Render-blocking external font stylesheets, card-wide `backdrop-filter: blur()` layers, eager full-page widget hydration, and missing `prefers-reduced-motion` rules hurt mobile Lighthouse scores and layout stability.
4. **Contrast & Brand Token Debt:** Inherited Light and Dark color pairings failed WCAG AA contrast thresholds and had no automated checks to catch regressions.

---

## Architecture & Key Decisions

Every marketing, editorial, and legal route pre-renders statically at build time with zero third-party scripts, while interactive forms and widgets hydrate lazily on viewport entry or user intent and submit directly to co-located Next.js Server Actions.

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
  <text x="46" y="158" fill="#38BDF8" font-size="10.5" font-weight="700">Next.js 16 Server Runtime (App Router · Server Actions &amp; Build Artifacts)</text>

  <rect x="46" y="170" width="198" height="52" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="145" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">4 Server Actions (≤ 6 MB)</text>
  <text x="145" y="207" text-anchor="middle" fill="#BAE6FD" font-size="8.6">consultation · careers · contact · newsletter</text>

  <rect x="258" y="170" width="176" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="346" y="191" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Pure Domain Modules</text>
  <text x="346" y="207" text-anchor="middle" fill="#94A3B8" font-size="8.8">estimator.ts · validations · content</text>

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

  <path d="M 706 100 L 706 126 L 32 126 L 32 196 L 42 196" fill="none" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ol-arrow-sky)" />
  <line x1="244" y1="196" x2="254" y2="196" stroke="#64748B" stroke-width="1.5" marker-end="url(#ol-arrow-1)" />
  <line x1="531" y1="170" x2="531" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ol-arrow-1)" />
  <line x1="145" y1="222" x2="145" y2="256" stroke="#10B981" stroke-width="1.5" marker-end="url(#ol-arrow-1)" />
</svg>
<figcaption>Static-first Next.js 16 architecture combining 12 SSG routes, viewport- and intent-deferred client islands, 4 Zod-validated Server Actions, and a 3-mode EmailTransport strategy adapter.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **Typed local TS content modules (`src/lib/content/*`)** | External Headless CMS (Sanity / Contentful) | Eliminated CMS network latency, webhook cache invalidation, and SaaS ops overhead for a 12-route corporate site; accepted that non-engineers cannot edit copy without a PR and redeploy. |
| **Co-located Next.js Server Actions (`src/app/actions/*`)** | Separate REST `/api/*` Route Handlers | Shared Zod v4 validation contracts and native multipart `FormData` binary resume uploads (`bodySizeLimit: "6mb"`) with minimal boilerplate; accepted tighter coupling to the Next.js Server Action runtime. |
| **Stateless `EmailTransport` (`Resend` + `ORYN-*` ref IDs)** | Provisioning Postgres / Supabase | Avoided database migrations, backup ops, and PII retention tables for low-volume enterprise leads; accepted no durable retry queue or lead-status dashboard if Resend experiences an outage. |
| **Viewport-deferred `ssr: false` islands (`useInViewLoad`)** | Eager full-page client hydration | Cut initial mobile JS parse/execute cost to sustain 100/100 throttled Lighthouse Performance; accepted maintaining height-matched `min-h-[...]` placeholders to preserve `CLS = 0` and wiring `onFocus`/`onPointerEnter` so keyboard users are never blocked. |

---

## Hydration Budget, Server Actions & Technical SEO

### Deferred Client Hydration & Rendering Budget

- **Viewport- & Intent-Gated Islands (`useInViewLoad`):** Below-the-fold widgets (`LazyNewsletterForm`, `LazyInsightsPreview`, `LazyServicePillarsTabs`, `LazyDirectInquiryForm`, `LazyContactFaq`) mount behind an `IntersectionObserver` (default `"300px 0px"` root margin, with `LazyNewsletterForm` passing `"200px 0px"`) paired with `onFocus` and `onPointerEnter` triggers and height-matched placeholders (`min-h-[...]`) to hold `CLS = 0`.
- **Interaction-Deferred Globals & CSS Containment:** `LazyToaster` defers loading `sonner` until the first passive `once: true` `pointerdown` or `keydown` event, while `ConsultationProvider` keeps the 4-step booking wizard unmounted until a CTA is clicked. Self-hosted `next/font/google` variables (**Syne**, **IBM Plex Sans**, **JetBrains Mono**), `.cv-auto` (`content-visibility: auto`) offscreen containment, zero third-party scripts, and removing card-wide `backdrop-filter: blur()` eliminate main-thread and GPU bottlenecks.

### Authoritative Server Actions, `EmailTransport` & Technical SEO

- **Four Server Actions (`consultation.ts`, `careers.ts`, `contact.ts`, `newsletter.ts`):** Configured with `bodySizeLimit: "6mb"` and `poweredByHeader: false` in `next.config.ts`. `submitConsultationRequest` (`ORYN-CONS-XXXXXX`) ignores client-computed totals and recomputes `calculateEstimate(serviceTier, teamSize)` server-side to prevent quote spoofing, while `getUpcomingWeekdays()` uses `Date.UTC` and `Intl.DateTimeFormat(..., { timeZone: "UTC" })` so server and browser generate identical weekday slots. `submitCareerApplication` (`ORYN-APP-XXXXXX`) validates `.pdf`/`.doc`/`.docx` extensions, MIME types, and `≤ 5 MB` buffers before attaching via `Buffer.from(await resumeFile.arrayBuffer())`.
- **Spam Mitigation & 3-Mode `EmailTransport`:** All four actions enforce Zod `safeParse` field errors, silent-success `website` honeypots (returning `{ ok: true }` with synthetic confirmations without invoking `EmailTransport`, denying bots detection feedback), and `escapeHtml()` sanitization before dispatching through `src/lib/email/transport.ts` (`resend` in production, structured `fallback` console logs in zero-secret local/preview environments, and `memory` via `createInMemoryEmailTransport()` for tests).
- **12 SSG Routes & Structured Metadata:** Static routes (`/`, `/services`, `/careers`, `/contact`, 3 `/case-studies/[slug]`, 3 `/insights/[slug]`, `/privacy`, `/terms`) export `generateStaticParams()` with `dynamicParams = false`, emit route-specific JSON-LD `@graph` nodes (`Organization`, `WebSite`, `ProfessionalService`, 5 `JobPosting` entries, `ContactPage`, `FAQPage`, `Article`, `BreadcrumbList`), ship typed `sitemap.ts`/`robots.ts`/`manifest.ts`, and render `1200×630` PNG social cards via `next/og` `ImageResponse`.

---

## Dual-Theme Design System & Local Production Verification

- **WCAG AA/AAA Light & Dark Tokens:** Semantic Tailwind CSS v4 `@theme inline` tokens in `src/app/globals.css` enforce verified contrast ratios across Light (default: `#F4F6FB`/`#0F1424`, `5.45:1` primary `#2B5CE6`/`#FFFFFF`, `5.58:1` muted `#5A6478`) and Dark (`#0F1424`/`#F4F6FB`, `6.0:1` primary `#5B8CFF`, `8.4:1` muted `#A3B0C8`, `10.3:1` `#1FD1C4` accent), paired with zero-FOUC theme persistence, adaptive `OrynLogo` ink, skip-to-content navigation, Radix focus trapping, and global `prefers-reduced-motion: reduce` support.
- **Layer 1 — 59 Vitest Tests (12 Suites):** Exercises all four Server Actions (valid payloads, Zod field errors, honeypot silent success, HTML escaping, oversized/bad-MIME resume rejection, and binary attachments via `setEmailTransportForTesting()`), pure estimator math, and SEO/OG artifact invariants without brittle module mocks.
- **Layer 2 — Local 3-Gate Verification Harness (`scripts/verify-production.mjs`):** Allocates a free port, boots a local `next start` server, and runs three sequential gates: (1) HTTP 200, metadata, PNG magic-byte (`0x89 0x50 0x4E 0x47`), JSON-LD `@type` (including 5 `JobPosting` entries), and zero-broken-link checks across all 12 routes; (2) Playwright E2E sweeps at `375px`, `768px`, and `1440px` (`scrollWidth <= innerWidth`, zero console/page errors, theme reload persistence, 4-step consultation wizard, and PDF resume upload); and (3) isolated headless Chrome **Lighthouse 13 Mobile & Desktop audits** across 8 routes failing below **100/100/100/100** (retrying up to 5 attempts per route to smooth local OS CPU spikes).

---

## Outcomes & Engineering Impact

- **100/100/100/100 Mobile & Desktop Lighthouse Gates:** Verified across 8 representative routes in headless Chrome under throttled emulation with zero third-party scripts and `CLS = 0`.
- **Crawlable Architecture & Hardened Lead Capture:** Replaced an unindexable modal prototype with 12 SSG routes, Schema.org `@graph` coverage, and 4 Zod-validated Server Actions supporting 5 MB binary resume attachments.
- **Executable Pre-Release Verification:** Encoding SEO contracts, Playwright E2E checks, and Lighthouse thresholds into `pnpm verify:production` alongside 59 Vitest tests turned Core Web Vitals, SEO, and accessibility checks into repeatable pre-release gates.

### Trade-Offs, Limitations & What I'd Do Differently

- **Honeypot-Only Spam Protection:** Silent `website` honeypots stop naive bots, but there is no edge rate limiting or Turnstile/CAPTCHA against targeted spam or repeated 5 MB multipart POSTs to `submitCareerApplication`.
- **No Durable Lead Persistence or Delivery Retry:** Stateless `EmailTransport` avoids DB ops and PII tables, but if Resend fails, the lead is not queued or persisted and the user must resubmit.
- **Local-Only Verification Harness:** `pnpm verify:production` runs locally against `next start` (with up to 5 Lighthouse retries per route for local CPU jitter); no `.github/workflows/` CI pipeline enforces it on pull requests yet.
- **Minor Action Consistency:** `careers.ts` generates reference IDs with `crypto.randomUUID()` while `consultation.ts` uses `Math.random().toString(36)`, and `escapeHtml` is duplicated across action files rather than shared.
