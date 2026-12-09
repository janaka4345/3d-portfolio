---
slug: "lendloop"
title: "LendLoop"
tagline: "Domain-sliced neighborhood tool-lending platform with Convex-authoritative RBAC, EXIF-stripping image BFF, zero-trust n8n automation, and AWS digest-promoted CD."
summary: "A production-grade neighborhood tool-lending board built with Next.js, Convex, Clerk, n8n, and AWS ECS Express Mode—enforcing 5 ESLint-isolated vertical slices, atomic UTC loan conflict auto-decline, bidirectional signed webhook automation, and 135 automated tests."
domain: "Community Sharing & Full-Stack Automation"
role: "Lead Full-Stack Engineer"
teamContext: "Solo Engineer (End-to-End Architecture, Backend, Frontend, Automation, Security & AWS CI/CD)"
timeframe: "2026"
order: 2
featured: true
pillars:
  - "fullstack-frontend"
  - "backend-data"
  - "cloud-devsecops"
skills:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "Convex"
  - "Modular Monolith"
  - "Transactional Outbox"
  - "n8n"
  - "AWS"
  - "Docker"
  - "CI/CD"
  - "Vitest"
  - "Playwright"
  - "RBAC & Security"
  - "Observability"
  - "Clean Architecture"
highlights:
  - label: "Automated Tests"
    value: "135 tests (≥80% domain)"
  - label: "Architecture"
    value: "5 slices · ESLint seams"
  - label: "Cloud Delivery"
    value: "4-env AWS @sha256: CD"
visibility: "open-source"
liveUrl: "https://lendloop-dev.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/lendloop"
---

## Executive Summary

**LendLoop** enables neighbors to list tools with sanitized photos, coordinate conflict-free loans over UTC calendar dates, and receive automated transactional notifications and daily overdue reminders—while keeping public discovery completely free of lender personally identifiable information (PII).

What looks on the surface like a community CRUD application is actually a set of non-trivial distributed-systems, security, and operational challenges: zero-PII public discovery and EXIF/GPS image hygiene, atomic conflict resolution for concurrent loan requests, zero-staleness server-authoritative RBAC, zero-trust bidirectional webhook automation, and build-once `@sha256:` container promotion across four AWS environments.

| Dimension | Implementation Highlights |
| --- | --- |
| **Core Stack** | Next.js 16 (App Router, standalone), React 19, TypeScript 6, Tailwind CSS v4, Convex, Clerk, n8n, Sharp, Sentry |
| **Architecture** | 5 vertical domain slices (`listings`, `lending`, `users`, `automation`, `audit`) + zero-dependency pure domain core (`src/domain/`), mechanically enforced via ESLint |
| **Data & Governance** | 6 indexed Convex tables + full-text search index + atomic non-PII `Audit Log` + 3 bounded-batch retention crons + token-bucket rate limiting (`@convex-dev/rate-limiter`) |
| **Security Posture** | Convex-authoritative RBAC, EXIF/GPS-stripping WebP BFF, 60s HS256 JWT + `bodySha256` webhooks, constant-time token verification with zero-downtime rotation, runtime-derived CSP, non-root read-only container (`USER 10001`) |
| **Cloud & CI/CD** | 4-environment (`dev → qa → staging → prod`) build-once pipeline on Amazon ECR + Amazon ECS Express Mode (`ap-southeast-2`), 3 least-privilege GitHub OIDC IAM roles, Grype CVE scan, Gitleaks, `@sha256:` digest promotion & rollback |
| **Verification** | 135 automated tests across Vitest unit (≥80% pure domain coverage gate), `convex-test` RBAC & lifecycle matrix, and Playwright E2E (including live signed `n8n → Mailpit` delivery and authenticated golden-path flows) |

---

## Role & Team Context

I designed, built, and shipped LendLoop end-to-end as **Lead Full-Stack Engineer**, owning:

- **Domain & Modular Architecture:** Defined the ubiquitous domain model (`Listing`, `Loan`, `User`, `Automation Activity`, `Audit Log`), the zero-dependency pure TypeScript domain core (`src/domain/`), and the ESLint-enforced cross-slice seam boundaries.
- **Backend, RBAC & Data Governance:** Implemented the 6 indexed Convex tables, centralized server-side authorization guards, dual-path Clerk synchronization (authenticated shell sync + Svix webhooks), anti-IDOR image upload ledger, and bounded-batch retention crons.
- **Frontend & Security Hardening:** Built the four distinct user surfaces (Public Discovery Board, Authenticated Borrower/Lender Workbench, 4-Tab Admin Governance Panel, and Live Automation Activity Timeline) alongside the `sharp` BFF image sanitizer and runtime-derived CSP middleware.
- **Automation & AWS Delivery:** Authored 3 secret-free n8n workflows with bidirectional cryptographic verification, automated Docker Compose local/CI bootstrapping, and the 4-environment Amazon ECR + ECS Express Mode `@sha256:` digest-promotion pipeline.

---

## Problem & Constraints

Building a trustworthy neighborhood sharing platform surfaced five strict engineering and security constraints:

1. **Zero-PII Public Discovery & Image Hygiene:** Smartphone photos leak home GPS coordinates in EXIF metadata, and untrusted uploads introduce SVG XSS and decompression-bomb risks. Meanwhile, the unauthenticated public board must expose zero lender personal details or raw storage identifiers.
2. **Conflict-Free Concurrent Scheduling:** Multiple borrowers can request overlapping date ranges on the same tool; approvals must resolve conflicts atomically across UTC calendar dates without race conditions or timezone off-by-one bugs.
3. **Zero-Staleness Server-Authoritative RBAC:** Storing roles in Clerk JWT custom claims introduces up to 60 seconds of revocation lag and bloats session cookies, while relying solely on webhooks breaks tunnel-free local development and CI.
4. **Zero-Trust External Automation:** Outbound lifecycle notifications and daily overdue reminders must resist spoofing, payload tampering, replay attacks, and duplicate email sends—without silent batch failures or leaked credentials in exported n8n JSONs.
5. **Build-Once, Digest-Promoted Delivery:** Baking `NEXT_PUBLIC_*` environment variables at build time breaks artifact immutability. The exact container image scanned in CI had to run byte-for-byte unchanged across `dev`, `qa`, `staging`, and `prod` with instant zero-rebuild rollback.

---

## Architecture & Key Decisions

LendLoop separates capabilities across four surfaces backed by surface-specific allow-listed DTOs, organized as a **domain-sliced modular monolith** across five vertical slices (`listings`, `lending`, `users`, `automation`, `audit`) around a zero-dependency pure domain core (`src/domain/`).

<figure data-diagram-title="LendLoop System Architecture & Bounded Monolith">
<svg viewBox="0 0 820 350" width="820" height="350" role="img" aria-label="LendLoop system architecture connecting Next.js standalone container, Clerk auth, Convex backend, n8n automation, SMTP, and Sentry">
  <defs>
    <marker id="ll-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ll-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="350" rx="12" fill="#0F172A" />
  <rect x="20" y="128" width="144" height="84" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="92" y="156" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Browser</text>
  <text x="92" y="174" text-anchor="middle" fill="#94A3B8" font-size="10">Next.js App Router</text>
  <text x="92" y="191" text-anchor="middle" fill="#64748B" font-size="9">HTTPS + Runtime CSP</text>
  <rect x="210" y="24" width="184" height="74" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="302" y="48" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">Next.js Standalone</text>
  <text x="302" y="65" text-anchor="middle" fill="#BAE6FD" font-size="9.5">Sharp EXIF-Strip BFF</text>
  <text x="302" y="81" text-anchor="middle" fill="#BAE6FD" font-size="9">/api/config · /healthz · /readyz</text>

  <rect x="210" y="246" width="184" height="72" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="302" y="272" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Clerk Auth</text>
  <text x="302" y="289" text-anchor="middle" fill="#94A3B8" font-size="9.5">JWT Sessions + Svix Webhooks</text>
  <text x="302" y="304" text-anchor="middle" fill="#64748B" font-size="9">/webhooks/clerk (user.deleted)</text>
  <rect x="438" y="96" width="166" height="148" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.5" />
  <text x="521" y="122" text-anchor="middle" fill="#38BDF8" font-size="12" font-weight="700">Convex Backend</text>
  <text x="521" y="142" text-anchor="middle" fill="#F1F5F9" font-size="10">5 Domain Slices</text>
  <text x="521" y="160" text-anchor="middle" fill="#94A3B8" font-size="9.5">6 Indexed Tables</text>
  <text x="521" y="177" text-anchor="middle" fill="#94A3B8" font-size="9.5">Authoritative RBAC</text>
  <text x="521" y="194" text-anchor="middle" fill="#94A3B8" font-size="9.5">_storage + Rate Limiter</text>
  <text x="521" y="211" text-anchor="middle" fill="#94A3B8" font-size="9.5">3 Retention Crons</text>
  <text x="521" y="229" text-anchor="middle" fill="#64748B" font-size="8.5">ESLint Seam Enforced</text>
  <rect x="646" y="106" width="154" height="90" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="723" y="130" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">n8n Automation</text>
  <text x="723" y="148" text-anchor="middle" fill="#A7F3D0" font-size="9.5">WF1 Notify (60s JWT)</text>
  <text x="723" y="164" text-anchor="middle" fill="#A7F3D0" font-size="9.5">WF2 Overdue (09:00 UTC)</text>
  <text x="723" y="180" text-anchor="middle" fill="#A7F3D0" font-size="9.5">WF3 Zero-PII Error Alert</text>

  <rect x="646" y="246" width="154" height="72" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="723" y="274" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Mailpit / SMTP</text>
  <text x="723" y="292" text-anchor="middle" fill="#94A3B8" font-size="9.5">Local CI Inbox &amp; Cloud</text>

  <rect x="646" y="24" width="154" height="58" rx="8" fill="#1E293B" stroke="#475569" stroke-dasharray="4 3" stroke-width="1.2" />
  <text x="723" y="49" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="600">Sentry (Optional)</text>
  <text x="723" y="66" text-anchor="middle" fill="#94A3B8" font-size="9">Zero-PII Scrubbed · No-op</text>
  <line x1="164" y1="144" x2="206" y2="74" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
  <line x1="164" y1="170" x2="434" y2="170" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ll-arrow-sky)" />
  <text x="302" y="162" text-anchor="middle" fill="#BAE6FD" font-size="9">Realtime Queries &amp; Mutations</text>

  <line x1="164" y1="196" x2="206" y2="274" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
  <line x1="394" y1="68" x2="436" y2="120" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
  <text x="435" y="79" text-anchor="start" fill="#94A3B8" font-size="8.5">WebP Upload</text>

  <line x1="394" y1="282" x2="436" y2="226" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
  <line x1="394" y1="53" x2="642" y2="53" stroke="#64748B" stroke-dasharray="4 3" stroke-width="1.2" marker-end="url(#ll-arrow-1)" />
  <line x1="604" y1="136" x2="642" y2="136" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ll-arrow-sky)" />
  <line x1="646" y1="166" x2="608" y2="166" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
  <line x1="723" y1="196" x2="723" y2="242" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-1)" />
</svg>
<figcaption>Domain-sliced modular monolith spanning Next.js standalone BFF, Clerk identity, Convex authoritative backend, and bidirectional zero-trust n8n automation.</figcaption>
</figure>

### Lint-Enforced Modular Boundaries

Rather than relying on code-review vigilance to prevent architectural drift, `eslint.config.mjs` mechanically enforces three invariants on every commit and CI run:

1. **Cross-Slice Seam Isolation:** Each backend slice (`convex/<slice>/**`) is blocked via `no-restricted-imports` from importing internal files of any other slice—only explicit `seam.ts` or `index.ts` entry points are permitted.
2. **Pure Domain Isolation:** `src/domain/**` is restricted to intra-domain imports only—zero React, Next.js, Convex, or npm imports. The exact same `Loan` state machine and UTC overlap math execute identically in browser forms, Convex mutations, and fast unit tests.
3. **Zero Build-Time Env Baking:** `no-restricted-syntax` bans every `process.env.NEXT_PUBLIC_*` access across `src/**`, guaranteeing build-once container portability.

### Architecture Decision Records (ADRs 0001–0006)

Every major architectural decision is documented with explicit context and accepted trade-offs in the repository's `docs/adr/` directory:

| ADR | Decision | Key Trade-Off Accepted |
| --- | --- | --- |
| **[ADR-0001](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0001-modular-monolith-and-convex-seams.md)** | 5-slice modular monolith + zero-dependency `src/domain/` enforced by ESLint | Slight upfront boilerplate for `seam.ts` files in exchange for mechanical decoupling and shared client/server logic |
| **[ADR-0002](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0002-convex-authoritative-rbac-and-dual-path-clerk-sync.md)** | Convex-authoritative RBAC + login shell sync + Svix webhooks | One extra lightweight `users` lookup per mutation in exchange for zero-staleness revocations and tunnel-free local dev |
| **[ADR-0003](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0003-sanitized-convex-storage-image-pipeline.md)** | Client resize + Next.js `sharp` BFF + Convex `_storage` behind an adapter seam | Upload traffic transits the Next.js container (bounded by 5 MB cap & rate limits) in exchange for guaranteed EXIF/GPS/SVG sanitization |
| **[ADR-0004](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0004-bidirectional-n8n-jwt-and-service-token-contract.md)** | 60s HS256 JWT + `bodySha256` outbound; constant-time rotating token + idempotency inbound | Shared symmetric secrets require coordinated rotation (mitigated by `PREVIOUS` dual-token window) vs. heavier JWKS/mTLS setup |
| **[ADR-0005](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0005-build-once-container-and-runtime-config.md)** | Zero `NEXT_PUBLIC_*` baking; `force-dynamic` `RootLayout` + `GET /api/config` + runtime CSP | Opts out of static HTML caching on the root shell in exchange for true build-once `@sha256:` portability across all environments |
| **[ADR-0006](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0006-lean-ecr-app-runner-digest-promotion.md)** | Single-account ECR + managed container runtime (migrated to ECS Express Mode) with OIDC & SSM | Single-account isolation and runbook-driven AWS setup rather than multi-account Terraform/CDK to keep evaluation-scale cost near zero |

---

## Data Model, Security & Bidirectional Automation

### 6 Indexed Convex Tables & Pure `Loan` State Machine

All authoritative state lives in 6 indexed Convex tables (`users`, `listings`, `listingImageUploads`, `loans`, `automationActivities`, `auditLogs`), paired with canonical UTC `YYYY-MM-DD` date arithmetic (`src/domain/dates.ts`) and an explicit `Loan` state machine (`src/domain/loan.ts`).

<figure data-diagram-title="Pure Loan State Machine & Atomic Overlap Auto-Decline">
<svg viewBox="0 0 820 270" width="820" height="270" role="img" aria-label="LendLoop pure Loan state machine showing transitions from pending to approved, declined, cancelled, and returned">
  <defs>
    <marker id="ll-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ll-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="270" rx="12" fill="#0F172A" />
  <circle cx="42" cy="126" r="10" fill="#38BDF8" />
  <line x1="52" y1="126" x2="112" y2="126" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-2)" />
  <text x="82" y="114" text-anchor="middle" fill="#94A3B8" font-size="9">UTC Request</text>
  <rect x="118" y="96" width="136" height="60" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="186" y="122" text-anchor="middle" fill="#FEF3C7" font-size="12" font-weight="700">pending</text>
  <text x="186" y="140" text-anchor="middle" fill="#94A3B8" font-size="9.5">Awaiting Lender</text>
  <line x1="254" y1="126" x2="366" y2="126" stroke="#10B981" stroke-width="1.6" marker-end="url(#ll-arrow-em)" />
  <text x="310" y="112" text-anchor="middle" fill="#A7F3D0" font-size="9.5">Lender approves</text>
  <text x="310" y="142" text-anchor="middle" fill="#64748B" font-size="8.5">(auto-declines overlaps)</text>
  <rect x="372" y="96" width="144" height="60" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="444" y="122" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="700">approved</text>
  <text x="444" y="140" text-anchor="middle" fill="#BAE6FD" font-size="9.5">Active UTC Window</text>
  <line x1="516" y1="126" x2="624" y2="126" stroke="#10B981" stroke-width="1.6" marker-end="url(#ll-arrow-em)" />
  <text x="570" y="114" text-anchor="middle" fill="#A7F3D0" font-size="9.5">Lender marks</text>
  <rect x="630" y="96" width="144" height="60" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="702" y="122" text-anchor="middle" fill="#ECFDF5" font-size="12" font-weight="700">returned</text>
  <text x="702" y="140" text-anchor="middle" fill="#A7F3D0" font-size="9.5">Terminal · Immutable</text>
  <path d="M 186 96 L 186 44 L 366 44" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-2)" />
  <text x="276" y="36" text-anchor="middle" fill="#94A3B8" font-size="9">Lender or overlap auto-decline</text>

  <rect x="372" y="18" width="160" height="52" rx="8" fill="#1E293B" stroke="#475569" stroke-width="1.5" />
  <text x="452" y="41" text-anchor="middle" fill="#F1F5F9" font-size="11.5" font-weight="600">declined</text>
  <text x="452" y="57" text-anchor="middle" fill="#94A3B8" font-size="9">Terminal · Reason Logged</text>
  <path d="M 186 156 L 186 218 L 366 218" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-2)" />
  <text x="276" y="210" text-anchor="middle" fill="#94A3B8" font-size="9">Borrower or system cancels</text>

  <path d="M 444 156 L 444 188" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-2)" />
  <text x="536" y="178" text-anchor="middle" fill="#94A3B8" font-size="9">Cancel strictly before startDate UTC</text>

  <rect x="372" y="192" width="160" height="52" rx="8" fill="#1E293B" stroke="#475569" stroke-width="1.5" />
  <text x="452" y="215" text-anchor="middle" fill="#F1F5F9" font-size="11.5" font-weight="600">cancelled</text>
  <text x="452" y="231" text-anchor="middle" fill="#94A3B8" font-size="9">Terminal · Immutable</text>
</svg>
<figcaption>Canonical Loan lifecycle: approving a pending loan atomically auto-declines all overlapping pending requests and schedules notifications in one ACID transaction.</figcaption>
</figure>

When a lender approves a `pending` loan inside a single Convex ACID transaction, the mutation verifies no already-`approved` loan overlaps `[startDate, endDate]`, transitions the target loan to `approved`, and atomically transitions all overlapping `pending` requests for that listing to `declined`—scheduling `loan_declined` notifications and writing matching `auditLogs` entries in the same commit.

### Convex-Authoritative RBAC & Two-Tier Sanitized Image Pipeline

- **Zero-Staleness RBAC & Dual-Path Clerk Sync:** `role` (`user` | `admin`) and `trustedLender` live exclusively in Convex `users`, enforced through centralized guards (`requireIdentity`, `requireRole("admin")`, `requireListingLender`, `requireLoanParticipant`). `syncCurrentUser` provisions identity idempotently from verified JWTs on login (zero tunnels needed in dev/CI), while Svix-verified `POST /webhooks/clerk` handles `user.updated` and GDPR-friendly `user.deleted` tombstones (`displayName: "Deleted User"`, photo deletion, pending loan cancellation).
- **EXIF/GPS-Stripping BFF & Anti-IDOR Storage Seam:** Client `OffscreenCanvas` pre-resizing feeds Clerk-authenticated `POST /api/uploads/listing-image` (5 MB max, raster-only JPEG/PNG/WebP, SVG rejected, `sharp` defensive decode with `limitInputPixels: 40_000_000` re-encoding to WebP and stripping all EXIF/GPS/XMP). Every upload is tracked in `listingImageUploads` under `@convex-dev/rate-limiter` (10 uploads/min, max 10 pending) so mutations verify uploader ownership before attaching and an hourly cron (`:15 UTC`) purges abandoned blobs after 2 hours.

### Zero-Trust Bidirectional n8n Automation

<figure data-diagram-title="Zero-Trust Bidirectional n8n Automation Flows">
<svg viewBox="0 0 820 270" width="820" height="270" role="img" aria-label="LendLoop bidirectional n8n automation showing outbound 60-second HS256 JWT notifications and inbound daily overdue reminders with idempotency">
  <defs>
    <marker id="ll-arrow-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ll-arrow-sky3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="270" rx="12" fill="#0F172A" />
  <rect x="18" y="16" width="784" height="110" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="32" y="36" fill="#38BDF8" font-size="11" font-weight="700">WF1: Loan Lifecycle Notifications (Convex → n8n)</text>

  <rect x="32" y="48" width="144" height="62" rx="8" fill="#1E293B" stroke="#334155" />
  <text x="104" y="73" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Loan Mutation</text>
  <text x="104" y="90" text-anchor="middle" fill="#94A3B8" font-size="9">ACID Outbox Insert</text>

  <line x1="176" y1="79" x2="206" y2="79" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="212" y="48" width="166" height="62" rx="8" fill="#1E293B" stroke="#38BDF8" />
  <text x="295" y="73" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">automationActivities</text>
  <text x="295" y="90" text-anchor="middle" fill="#BAE6FD" font-size="9">pending · 60s HS256 JWT</text>

  <line x1="378" y1="79" x2="412" y2="79" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ll-arrow-sky3)" />

  <rect x="418" y="48" width="174" height="62" rx="8" fill="#064E3B" stroke="#10B981" />
  <text x="505" y="73" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">n8n Webhook (WF1)</text>
  <text x="505" y="90" text-anchor="middle" fill="#A7F3D0" font-size="9">JWT + bodySha256 + jti</text>

  <line x1="592" y1="79" x2="622" y2="79" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="628" y="48" width="160" height="62" rx="8" fill="#1E293B" stroke="#334155" />
  <text x="708" y="73" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Sync 200 / Retry</text>
  <text x="708" y="90" text-anchor="middle" fill="#94A3B8" font-size="9">3x Backoff ±20% Jitter</text>
  <rect x="18" y="144" width="784" height="110" rx="10" fill="#111827" stroke="#10B981" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="32" y="164" fill="#10B981" font-size="11" font-weight="700">WF2: Daily Overdue Reminders (09:00 UTC · n8n → Convex)</text>

  <rect x="32" y="176" width="144" height="62" rx="8" fill="#064E3B" stroke="#10B981" />
  <text x="104" y="201" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">n8n Schedule</text>
  <text x="104" y="218" text-anchor="middle" fill="#A7F3D0" font-size="9">Service Token + Rotation</text>

  <line x1="176" y1="207" x2="206" y2="207" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="212" y="176" width="166" height="62" rx="8" fill="#1E293B" stroke="#38BDF8" />
  <text x="295" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">GET /overdue-loans</text>
  <text x="295" y="218" text-anchor="middle" fill="#BAE6FD" font-size="9">Cursor Batches of 100</text>

  <line x1="378" y1="207" x2="412" y2="207" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="418" y="176" width="174" height="62" rx="8" fill="#1E293B" stroke="#334155" />
  <text x="505" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">SMTP Delivery</text>
  <text x="505" y="218" text-anchor="middle" fill="#94A3B8" font-size="9">retryOnFail + Error Split</text>

  <line x1="592" y1="207" x2="622" y2="207" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="628" y="176" width="160" height="62" rx="8" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="708" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">POST /ack Write-Back</text>
  <text x="708" y="218" text-anchor="middle" fill="#BAE6FD" font-size="9">X-Idempotency-Key</text>
</svg>
<figcaption>Bidirectional n8n contract: Convex outbox signs 60s HS256 JWT + bodySha256 outbound, while scheduled overdue reminders authenticate with constant-time rotating tokens and daily idempotency keys inbound.</figcaption>
</figure>

- **Workflow 1 (`01-loan-notification.json`):** Mutations insert a `pending` row in `automationActivities` (serving as transactional outbox, idempotency ledger, and live UI timeline). The scheduled Convex action signs a 60-second HS256 JWT (`iss`, `aud`, `jti`, `bodySha256`) via Web Crypto; n8n verifies the JWT, recomputes SHA-256 over the raw body, deduplicates on `jti`, delivers SMTP, and responds synchronously while Convex retries transient errors up to 3 times with ±20% jitter.
- **Workflow 2 (`02-overdue-reminders.json`):** Authenticates via constant-time `crypto.subtle.verify` on `X-N8N-Service-Token` (supporting `N8N_SERVICE_TOKEN_PREVIOUS` for zero-downtime rotation), paginates overdue loans in batches of 100, isolates per-recipient failures with `retryOnFail` + `continueErrorOutput`, and acknowledges with `X-Idempotency-Key: overdue_reminder:<loanId>:<YYYY-MM-DD>`.
- **Workflow 3 (`03-error-handler.json`) & Automated Bootstrapping:** Captures failures from Workflows 1 & 2 into zero-PII ops alerts. Exported JSONs contain `__REPLACE_ON_IMPORT__` placeholders gated by `pnpm check:workflows`, while `n8n/init/bootstrap.mjs` automatically provisions encrypted credentials and activates workflows in Docker Compose for local dev and CI.

---

## Build-Once AWS Delivery & Testing Strategy

- **Build-Once Hardened Container:** `RootLayout` (`force-dynamic`) validates server `process.env` and serves safe public settings via `GET /api/config` (`Cache-Control: no-store`), while middleware derives per-request CSP headers dynamically. The multi-stage digest-pinned `node:22-alpine` image runs as non-root `USER 10001` on a read-only root filesystem (`cap_drop: [ALL]`, `no-new-privileges:true`) with `/healthz` and `/readyz` probes.
- **4-Environment `@sha256:` Digest Promotion:** Three least-privilege GitHub OIDC IAM roles build once, scan with Grype (`critical`, `only-fixed`), push to immutable Amazon ECR (`ap-southeast-2`), and promote the exact `@sha256:` digest sequentially across `dev → qa → staging → prod` on **Amazon ECS Express Mode** (adapted seamlessly from AWS App Runner's sunset) with zero-rebuild rollback, SSM `SecureString` secrets, and USD 1 AWS Budgets guardrails.
- **Data Minimization & Retention:** Surface-specific DTOs keep PII off public surfaces, Sentry (`sendDefaultPii: false`) scrubs headers/tokens/emails, and 3 bounded-batch Convex crons enforce 2-hour pending upload cleanup, 90-day terminal automation activity pruning, and 365-day audit log retention.

---

## Outcomes & Engineering Impact

- **135 Automated Tests Across 3 Verification Layers:** Unified behind `pnpm check` and secret-free PR CI—combining Vitest unit tests (`≥80%` pure domain line/branch coverage gate on `src/domain/`), a comprehensive `convex-test` negative-case RBAC & lifecycle matrix, and Playwright E2E suites covering live signed `n8n → Mailpit` email delivery and authenticated golden-path flows.
- **Mechanically Enforced Architecture & Supply-Chain Hygiene:** ESLint rules prevent cross-slice imports, domain-core framework leaks, and `NEXT_PUBLIC_*` env baking on every commit, paired with Gitleaks, `pnpm audit`, Grype CVE scanning, and `pnpm check:workflows`.
- **Byte-for-Byte Environment Parity:** Eliminating build-time env baking guarantees that the exact container digest verified in CI and `qa` promotes unchanged to `prod` with minutes-level zero-rebuild rollback.
- **Clear Day-2 Scaling Path:** Because storage (`convex/listings/images.ts`) and webhook crypto (`convex/automation/crypto.ts`) sit behind narrow domain seams, migrating to multi-account Terraform/CDK, RS256 JWKS/mTLS, AWS SES, queue-mode n8n, or S3 + CloudFront OAC requires swapping adapters rather than rewriting business logic.
