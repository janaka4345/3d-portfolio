---
slug: "lendloop"
title: "LendLoop"
tagline: "Domain-sliced neighborhood tool-lending platform with ESLint-enforced seams, EXIF-stripping image BFF, and digest-promoted AWS delivery."
summary: "Solo-engineered full-stack tool-lending platform built with Next.js 16, Convex, Clerk, n8n, and AWS ECS Express Mode—enforcing 5 ESLint-isolated backend slices, atomic UTC loan conflict resolution, bidirectional signed webhooks, and 153 automated tests."
domain: "Community Sharing & Full-Stack Automation"
role: "Lead Full-Stack Engineer"
teamContext: "Solo Engineer (Architecture, Backend, Frontend, Automation, Security & AWS CD)"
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
  - label: "Zero-Trust Security"
    value: "EXIF-strip BFF · 60s HS256 JWT + RBAC"
  - label: "Immutable Delivery"
    value: "4-env AWS ECS @sha256: digest promotion"
  - label: "Enforced Architecture"
    value: "5 ESLint slices · 153 tests (≥80% core)"
visibility: "open-source"
liveUrl: "https://lendloop-dev.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/lendloop"
---

## Executive Summary

**LendLoop** is a neighborhood tool-lending platform where lenders publish sanitized tool photos, borrowers book non-overlapping UTC date windows, and transactional notifications and daily overdue reminders run through external n8n workflows—without exposing lender personally identifiable information (PII) on public discovery routes.

The core engineering focus was eliminating common failure modes in consumer full-stack apps: leaking home GPS coordinates in smartphone photo uploads, losing role revocations behind stale JWT claims, racing concurrent loan approvals, baking environment variables into Docker images, and shipping brittle webhook integrations without cryptographic verification or idempotency.

---

## Role & Team Context

I designed, implemented, and deployed LendLoop end-to-end as **Solo Engineer**:

- **Modular Monolith & Pure Domain Core:** Modeled five vertical slices (`listings`, `lending`, `users`, `automation`, `audit`) around a zero-dependency TypeScript domain core (`src/domain/`) with ESLint rules enforcing slice boundaries and runtime-only config.
- **Backend, RBAC & Storage Pipeline:** Built the 6-table Convex schema, server-authoritative RBAC guards, dual-path Clerk identity sync, `sharp` EXIF-stripping BFF upload route, anti-IDOR upload ledger, and bounded-batch retention crons.
- **Automation & AWS Delivery:** Built 3 secret-free n8n workflows with bidirectional cryptographic verification, automated Docker Compose local/CI bootstrapping, and a 4-environment Amazon ECR + ECS Express Mode `@sha256:` digest-promotion pipeline backed by 153 automated tests.

---

## Problem & Constraints

Five concrete constraints shaped the architecture:

1. **Zero-PII Public Discovery & Untrusted Image Uploads:** Smartphone photos embed home GPS coordinates in EXIF metadata, while direct uploads expose the app to SVG XSS and decompression bombs. Unauthenticated discovery routes had to strip all lender PII and raw storage IDs.
2. **Concurrent Loan Booking Races:** Multiple borrowers can request overlapping date windows on the same listing. Approval needed atomic conflict resolution over canonical UTC `YYYY-MM-DD` dates with no timezone off-by-one bugs.
3. **Zero-Staleness RBAC & Auth Hydration Races:** Putting roles in Clerk JWT custom claims introduces up to 60 seconds of revocation lag. Worse, client components firing Convex queries during the brief window between Clerk sign-in and `syncCurrentUser` completion throw `UNAUTHENTICATED` errors unless query execution is gated on the synced user record.
4. **Zero-Trust External Automation:** Outbound lifecycle notifications and inbound overdue reminder jobs needed protection against spoofing, payload tampering, replay, and duplicate sends—while keeping exported n8n workflow JSONs free of secrets.
5. **Build-Once Artifact Immutability:** Baking `NEXT_PUBLIC_*` variables at build time breaks artifact parity across environments. The exact container digest scanned in CI had to promote byte-for-byte across `dev`, `qa`, `staging`, and `prod`.

---

## Architecture & Key Decisions

LendLoop runs as a **domain-sliced modular monolith** across five backend slices (`listings`, `lending`, `users`, `automation`, `audit`) sharing a zero-dependency domain core (`src/domain/`). Every client surface—public board, authenticated workbench, 4-tab admin governance panel, and automation activity timeline—reads through surface-specific allow-listed DTOs.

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
  <text x="302" y="304" text-anchor="middle" fill="#64748B" font-size="9">/webhooks/clerk (updated/deleted)</text>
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

### Lint-Enforced Architectural Invariants

Instead of relying on code review to catch boundary erosion, `eslint.config.mjs` enforces three rules in CI:

1. **Cross-Slice Seams:** `convex/<slice>/**` cannot import internal modules from another slice (`no-restricted-imports`); cross-slice calls must pass through explicit `seam.ts` or `index.ts` entry points.
2. **Pure Domain Core:** `src/domain/**` may only import intra-domain files—zero React, Next.js, Convex, or npm dependencies—so the exact same `Loan` state machine and UTC date math run in browser forms, Convex mutations, and unit tests.
3. **Runtime-Only Config:** `no-restricted-syntax` bans both dot and bracket `process.env.NEXT_PUBLIC_*` access across `src/**`, preventing build-time environment baking.

### Key Architectural Trade-Offs (ADRs 0001–0006)

| Decision (ADR) | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **5-slice modular monolith + pure `src/domain/`** ([ADR-0001](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0001-modular-monolith-and-convex-seams.md)) | Microservices per domain | Avoided distributed transactions across `listings`, `lending`, and `audit` at neighborhood scale; accepted small `seam.ts` boilerplate for lint-enforced decoupling. |
| **Convex-authoritative RBAC + dual-path Clerk sync** ([ADR-0002](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0002-convex-authoritative-rbac-and-dual-path-clerk-sync.md)) | Roles in Clerk JWT custom claims | Accepted one indexed `users` lookup per mutation in exchange for immediate revocations, smaller cookies, and tunnel-free dev/CI via `syncCurrentUser`. |
| **Next.js `sharp` BFF sanitizer + `unoptimized: true`** ([ADR-0003](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0003-sanitized-convex-storage-image-pipeline.md)) | Direct browser-to-storage uploads | Upload bytes transit the Next.js container (bounded to 5 MB, `sharp.cache(false)`, `concurrency(1)`, `limitInputPixels: 40_000_000` for 0.5 GB containers) to guarantee EXIF/GPS stripping and SVG rejection. Disabling `next/image` optimization avoids build-time `remotePatterns` baking. |
| **60s HS256 JWT + rotating service token** ([ADR-0004](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0004-bidirectional-n8n-jwt-and-service-token-contract.md)) | Asymmetric RS256 JWKS / mTLS | Constrained by n8n Cloud Starter runtime limits; accepted shared symmetric secrets mitigated by `N8N_SERVICE_TOKEN_PREVIOUS` dual-token rotation windows. |
| **`force-dynamic` `RootLayout` + `/api/config` + runtime CSP** ([ADR-0005](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0005-build-once-container-and-runtime-config.md)) | Static shell HTML caching | Gave up static root shell caching so one `@sha256:` image runs unchanged across all 4 environments with per-request CSP headers. |
| **Single-account ECR + ECS Express Mode via OIDC** ([ADR-0006](https://github.com/janaka4345/lendloop/blob/main/docs/adr/0006-lean-ecr-app-runner-digest-promotion.md)) | Multi-account Terraform/CDK | Chose single-account runbook provisioning to keep evaluation-scale cost near zero; later migrated from App Runner's sunset to ECS Express Mode (`ap-southeast-2`) via `scripts/deploy-ecs-express.mjs`. |

---

## Data Model, Security & Bidirectional Automation

### Atomic `Loan` State Machine & RBAC

Authoritative state lives in 6 indexed Convex tables (`users`, `listings`, `listingImageUploads`, `loans`, `automationActivities`, `auditLogs`), paired with UTC `YYYY-MM-DD` arithmetic (`src/domain/dates.ts`) and an explicit state machine (`src/domain/loan.ts`).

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
  <text x="570" y="114" text-anchor="middle" fill="#A7F3D0" font-size="9">Lender marks returned</text>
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

Approving a `pending` loan runs inside a single Convex ACID transaction: it confirms no `approved` loan overlaps `[startDate, endDate]`, transitions the target loan to `approved`, auto-declines every overlapping `pending` request on that listing, inserts `automationActivities` outbox rows, and appends non-PII `auditLogs` in the same commit.

Authorization relies on centralized Convex guards (`requireIdentity`, `requireRole("admin")`, `requireListingLender`, `requireLoanParticipant`). To eliminate the Clerk-to-Convex hydration race during login, authenticated client queries gate on the synced `User` record (`auth-query-gating.test.ts` covers all 18 state combinations), while Svix-verified `POST /webhooks/clerk` handles `user.updated` and GDPR-friendly `user.deleted` tombstones (`displayName: "Deleted User"`, photo cleanup, pending loan cancellation).

Every uploaded photo passes client `OffscreenCanvas` resizing and the Clerk-authenticated `POST /api/uploads/listing-image` BFF, which re-encodes to WebP (max 1600×1600, q82) while stripping EXIF/GPS/XMP. `listingImageUploads` enforces `@convex-dev/rate-limiter` token buckets (10 uploads/min, max 10 pending per user) and verifies uploader ownership before attaching blobs; an hourly cron (`:15 UTC`) purges orphaned uploads after 2 hours alongside daily 90-day automation and 365-day audit retention crons.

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
  <text x="295" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">GET /api/n8n/overdue-loans</text>
  <text x="295" y="218" text-anchor="middle" fill="#BAE6FD" font-size="9">Cursor Batches of 100</text>

  <line x1="378" y1="207" x2="412" y2="207" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="418" y="176" width="174" height="62" rx="8" fill="#1E293B" stroke="#334155" />
  <text x="505" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">SMTP Delivery</text>
  <text x="505" y="218" text-anchor="middle" fill="#94A3B8" font-size="9">retryOnFail + Error Split</text>

  <line x1="592" y1="207" x2="622" y2="207" stroke="#64748B" stroke-width="1.5" marker-end="url(#ll-arrow-3)" />

  <rect x="628" y="176" width="160" height="62" rx="8" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="708" y="201" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">POST /overdue-reminders/ack</text>
  <text x="708" y="218" text-anchor="middle" fill="#BAE6FD" font-size="9">X-Idempotency-Key</text>
</svg>
<figcaption>Bidirectional n8n contract: Convex outbox signs 60s HS256 JWT + bodySha256 outbound, while scheduled overdue reminders authenticate with constant-time rotating tokens and daily idempotency keys inbound.</figcaption>
</figure>

- **Outbound (`01-loan-notification.json`):** A scheduled Convex action signs a 60-second HS256 JWT (`iss`, `aud`, `jti`, `bodySha256`) via Web Crypto. n8n verifies the token, recomputes SHA-256 over the raw body, deduplicates on `jti`, sends SMTP, and returns synchronously; Convex retries transient errors up to 3 times with ±20% jitter.
- **Inbound (`02-overdue-reminders.json`):** Authenticates via constant-time `crypto.subtle.verify` on `X-N8N-Service-Token` (accepting `N8N_SERVICE_TOKEN_PREVIOUS` during rotation), paginates `/api/n8n/overdue-loans` in batches of 100, isolates per-recipient SMTP errors via `retryOnFail` + `continueErrorOutput`, and acknowledges via `X-Idempotency-Key: overdue_reminder:<loanId>:<YYYY-MM-DD>`.
- **Ops & Secret Hygiene (`03-error-handler.json`):** Routes WF1/WF2 failures into zero-PII alerts. Exported workflow JSONs use `__REPLACE_ON_IMPORT__` placeholders enforced by `pnpm check:workflows`, while `n8n/init/bootstrap.mjs` provisions local/CI credentials automatically in Docker Compose.

---

## Build-Once AWS Delivery & Hardening

The digest-pinned `node:22-alpine` container strips `npm`, `yarn`, and `corepack`, runs as non-root `USER 10001` on a read-only root filesystem (`cap_drop: [ALL]`, `no-new-privileges:true`), and exposes `/healthz` and `/readyz` probes. Three least-privilege GitHub OIDC IAM roles build once, scan with Grype (`critical`, `only-fixed`), push to immutable Amazon ECR (`ap-southeast-2`), and promote the exact `@sha256:` digest sequentially across `dev → qa → staging → prod` on **Amazon ECS Express Mode** with SSM `SecureString` secrets and an account-level billing alert. Sentry runs with `sendDefaultPii: false` and explicit header/email scrubbing.

---

## Outcomes & Engineering Impact

- **153 Automated Tests Across 3 Layers:** Verified under `pnpm check` and secret-free PR CI—147 Vitest tests (`≥80%` line/branch coverage gate on `src/domain/`, including 18 parameterized Clerk→Convex auth-gating tests and a negative-case `convex-test` RBAC matrix) plus 6 Playwright E2E tests covering live signed `n8n → Mailpit` delivery and authenticated golden-path flows.
- **Mechanical Architecture & Supply-Chain Gates:** ESLint blocks cross-slice imports, domain-core framework leaks, and `NEXT_PUBLIC_*` env baking on every commit, paired with Gitleaks, `pnpm audit`, Grype CVE scanning, and `pnpm check:workflows`.
- **Byte-for-Byte Promotion & Fast Rollback:** Promoting immutable `@sha256:` digests from `dev` through `prod` removes "works in staging" drift and enables minutes-level zero-rebuild container rollbacks.

### Trade-Offs, Limitations & What I'd Do Differently

- **Runbook AWS Provisioning & ADR Drift:** AWS infrastructure was provisioned via a single-account runbook rather than Terraform/CDK to keep evaluation-scale cost near zero. When App Runner was retired and the pipeline moved to ECS Express Mode in `ap-southeast-2`, `.github/workflows/` was updated via `scripts/deploy-ecs-express.mjs`, but `ADR-0006` still documents the original `us-east-1` App Runner plan—a real reminder to supersede ADRs in the same PR as infrastructure migrations.
- **Symmetric Webhook Signing:** Because WF1 uses HS256, compromising n8n would expose the shared signing key. Moving `convex/automation/crypto.ts` to asymmetric RS256/JWKS (or mTLS) is the first security upgrade for higher-scale production.
- **Rollback Coupling to Schema Discipline:** `promote.yml` defaults `skip_convex_deploy: true` during container rollbacks, which assumes strict expand-and-contract discipline on Convex schema changes—any breaking schema removal would block container-only rollback.
