---
slug: "recruitment-assessment-suite"
title: "Recruitment Reference & Assessment Suite"
tagline: "Four-app recruitment and proctored assessment suite (~587 endpoints) with SQLAlchemy tenant hooks, RJSF forms, and Vertex AI pipelines."
summary: "Owned the service-oriented Vertex AI and OpenAI integration stack while contributing across the FastAPI modular monolith and three React SPAs within a 6–8 member Agile team over 34+ sprints—covering SQLAlchemy tenant hooks, RJSF forms, Stripe billing, and multi-portal workflows."
domain: "HR Tech & Assessments"
role: "Full-Stack & AI Integration Engineer"
teamContext: "Cross-functional Agile product team (6–8 members; iterative delivery across 34+ sprints)"
timeframe: "34+ Sprints (Commercial)"
order: 9
featured: false
pillars:
  - "backend-data"
  - "fullstack-frontend"
  - "ai-systems"
  - "cloud-devsecops"
skills:
  - "Python"
  - "FastAPI"
  - "Modular Monolith"
  - "SQLAlchemy"
  - "Redis"
  - "Celery"
  - "WebSockets"
  - "Multi-Tenancy"
  - "Stripe"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Query"
  - "Design Systems"
  - "Vertex AI"
  - "OpenAI"
  - "Prompt Engineering"
  - "Docker"
  - "AWS"
  - "RBAC & Security"
  - "Observability"
highlights:
  - label: "Multi-Portal Scale"
    value: "4 apps · ~587 endpoints · 119 migrations"
  - label: "AI Evaluation Stack"
    value: "Vertex AI + OpenAI pipelines · metered"
  - label: "Tenant & Billing Core"
    value: "ORM-level tenancy · Stripe + multi-SMS"
visibility: "anonymized"
---

## Executive Summary

**Recruitment Reference & Assessment Suite** is a multi-tenant hiring verification and candidate-evaluation platform coordinating **four applications**: one Python FastAPI modular monolith (~587 API endpoints and ~119 Alembic migrations delivered across 34+ sprints) and **three specialized React 18 / TypeScript SPAs** serving agency recruiters, external candidates and referees, and embedded third-party ATS/recruitment platform integrations.

The suite unifies dynamic JSON-Schema questionnaires, web and phone reference checks, browser-proctored candidate assessments, branded PDF report generation, Stripe subscription and credit-wallet billing, multi-provider SMS/email orchestration, national background-check webhooks, and deterministic service-oriented Google Vertex AI + OpenAI pipelines for question generation, reference summaries, and sentiment scoring.

---

## Role & Team Context

Within a **6–8 member cross-functional Agile product team** shipping iteratively across **34+ sprints**, I served as **Full-Stack & AI Integration Engineer** with primary ownership of the **AI integration stack** alongside cross-stack contributions to the FastAPI core and React portals:

- **AI Integration Stack Ownership:** Designed and built the service-oriented Google Cloud Vertex AI (`google-cloud-aiplatform`) and OpenAI-compatible assessment pipelines—defining structured JSON/DTO output contracts parsed with Pydantic v2 for custom question generation, executive reference summaries, and response sentiment scoring, metered per tenant in `AIUsageHistory` with explicit partial-failure handling so human-authored reference data stays intact on provider errors.
- **Core Backend & Multi-Portal Collaboration:** Contributed across the FastAPI modular monolith (`Core`, `Infrastructure`, `Shared Kernel`, `BuildingBlocks`, `Billing`, `Common`), SQLAlchemy `do_orm_execute` / `before_flush` / `after_commit` hooks, provider adapter factories (Stripe, multi-gateway SMS, S3, national background-check webhooks), and the three React SPAs—including dynamic RJSF JSON-Schema forms, proctored assessment flows, and shared internal design-system components.

---

## Problem & Constraints

Evolving a commercial recruitment verification and assessment suite over 34+ sprints imposed four core architectural constraints:

1. **Distinct Security Boundaries Across Three Personas:** Agency recruiters, external candidates/referees, and embedded third-party ATS/recruitment platforms require incompatible authentication lifecycles, authorization scopes, and bundle profiles. Merging them into one SPA would bloat external candidate loads and blur trust boundaries.
2. **Default Multi-Tenant Scoping Across ~587 Endpoints:** With ~119 MySQL 8 migrations evolving across four persistence modules (`app`, `identity`, `billing`, `common`), relying on manual `WHERE tenant_id = ...` clauses in every handler invites accidental cross-tenant reads while super-admin and background jobs still need controlled cross-tenant access.
3. **Tenant-Customizable Questionnaires & Browser Proctoring:** Agencies author custom reference and skills questionnaires without engineering deployments, while candidate assessments must coordinate timers, media capture, and focus monitoring inside standard browsers without treating client-side checks as tamper-proof.
4. **Metered AI & Heterogeneous Third-Party Providers:** Hiring workflows span Vertex AI / OpenAI inference, Stripe subscriptions and credit wallets, multi-provider SMS gateways (Twilio, Telnyx, regional gateways), AWS S3, and national background-check webhooks—requiring isolated provider factories and per-tenant usage accounting.

---

## Architecture & Key Decisions

The backend is a **Modular Monolith with Shared Kernel** backed by **four logical persistence modules** (`app`, `identity`, `billing`, `common`) in MySQL 8 (`aiomysql`/`pymysql`), fronted by three persona-isolated React 18 / Vite SPAs sharing a versioned internal design-system package (Tailwind CSS, Radix, and Blueprint primitives) and deployed via multi-stage Docker images, Nginx Alpine, Bitbucket Pipelines, and AWS ECR.

<figure data-diagram-title="4-App Security Boundary & Provider Adapter Topology">
<svg viewBox="0 0 820 384" width="820" height="384" role="img" aria-label="4-App Security Boundary and Provider Adapter Topology for Recruitment Reference and Assessment Suite">
  <defs>
    <marker id="ra-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ra-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
    <marker id="ra-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="384" rx="12" fill="#0F172A" />

  <rect x="24" y="20" width="244" height="68" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="146" y="42" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Recruiter / Agency SPA</text>
  <text x="146" y="59" text-anchor="middle" fill="#BAE6FD" font-size="9">Auth: JWT (4h) + Refresh (14d)</text>
  <text x="146" y="74" text-anchor="middle" fill="#94A3B8" font-size="9">Builders · Stripe Wallets · Reports</text>

  <rect x="288" y="20" width="244" height="68" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="410" y="42" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="600">Candidate / Referee SPA</text>
  <text x="410" y="59" text-anchor="middle" fill="#FCD34D" font-size="9">Auth: 24h Invitation Token Exchange</text>
  <text x="410" y="74" text-anchor="middle" fill="#94A3B8" font-size="9">RJSF Forms · Proctoring · Typing Tests</text>

  <rect x="552" y="20" width="244" height="68" rx="8" fill="#1E293B" stroke="#10B981" stroke-width="1.5" />
  <text x="674" y="42" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">External Integration SPA</text>
  <text x="674" y="59" text-anchor="middle" fill="#A7F3D0" font-size="9">Auth: Scoped API-Key Depends()</text>
  <text x="674" y="74" text-anchor="middle" fill="#94A3B8" font-size="9">Embedded Dispatch · 3rd-Party ATS Sync</text>

  <line x1="146" y1="88" x2="146" y2="116" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ra-arrow-sky)" />
  <line x1="410" y1="88" x2="410" y2="116" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ra-arrow-sky)" />
  <line x1="674" y1="88" x2="674" y2="116" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ra-arrow-sky)" />

  <rect x="24" y="122" width="772" height="84" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="40" y="142" fill="#38BDF8" font-size="11" font-weight="700">FastAPI Modular Monolith (~587 Endpoints · Core / Shared Kernel / Billing / Common)</text>

  <rect x="38" y="154" width="236" height="40" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="156" y="171" text-anchor="middle" fill="#E0F2FE" font-size="10" font-weight="600">SQLAlchemy Tenant Hooks</text>
  <text x="156" y="185" text-anchor="middle" fill="#BAE6FD" font-size="9">do_orm_execute + before_flush Audit</text>

  <rect x="288" y="154" width="236" height="40" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="406" y="171" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">after_commit Domain Events</text>
  <text x="406" y="185" text-anchor="middle" fill="#94A3B8" font-size="9">Celery / ARQ · WebSockets · Sentry</text>

  <rect x="538" y="154" width="244" height="40" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="660" y="171" text-anchor="middle" fill="#ECFDF5" font-size="10" font-weight="600">Provider Adapter Factories</text>
  <text x="660" y="185" text-anchor="middle" fill="#A7F3D0" font-size="9">Billing · Multi-SMS · Webhooks · AI</text>

  <line x1="184" y1="206" x2="184" y2="236" stroke="#64748B" stroke-width="1.5" marker-end="url(#ra-arrow-1)" />
  <line x1="596" y1="206" x2="596" y2="236" stroke="#10B981" stroke-width="1.5" marker-end="url(#ra-arrow-em)" />

  <rect x="24" y="242" width="320" height="122" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4" />
  <text x="184" y="264" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">MySQL 8 — 4 Persistence Modules</text>
  <text x="184" y="282" text-anchor="middle" fill="#94A3B8" font-size="9">119 Alembic Migrations (34+ Sprints)</text>
  <rect x="42" y="294" width="134" height="26" rx="5" fill="#0F172A" stroke="#334155" />
  <text x="109" y="311" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="600">app · identity</text>
  <rect x="190" y="294" width="136" height="26" rx="5" fill="#0F172A" stroke="#334155" />
  <text x="258" y="311" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="600">billing · common</text>
  <text x="184" y="346" text-anchor="middle" fill="#94A3B8" font-size="9">AIUsageHistory Token Metering &amp; Audit Logs</text>

  <rect x="364" y="242" width="432" height="122" rx="8" fill="#1E293B" stroke="#10B981" stroke-width="1.4" />
  <text x="580" y="264" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">External Provider Adapter Layer</text>
  <rect x="380" y="278" width="192" height="34" rx="5" fill="#0F172A" stroke="#334155" />
  <text x="476" y="299" text-anchor="middle" fill="#F1F5F9" font-size="9">Stripe Subscriptions &amp; Wallets</text>
  <rect x="588" y="278" width="192" height="34" rx="5" fill="#0F172A" stroke="#334155" />
  <text x="684" y="299" text-anchor="middle" fill="#F1F5F9" font-size="9">Multi-SMS Gateways &amp; S3 Vault</text>
  <rect x="380" y="320" width="192" height="34" rx="5" fill="#0F172A" stroke="#334155" />
  <text x="476" y="341" text-anchor="middle" fill="#F1F5F9" font-size="9">National Background-Check Hooks</text>
  <rect x="588" y="320" width="192" height="34" rx="5" fill="#064E3B" stroke="#10B981" />
  <text x="684" y="341" text-anchor="middle" fill="#A7F3D0" font-size="9">Vertex AI + OpenAI DTO Pipelines</text>
</svg>
<figcaption>Three persona-isolated React portals authenticated over distinct security boundaries into a FastAPI modular monolith with session-level tenant hooks and provider adapter factories.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **Service-Oriented Vertex AI / OpenAI DTO Pipelines** | Stateful LangGraph agent loops or streaming chat orchestration | Keeps prompts, structured Pydantic v2 DTO parsing, and `AIUsageHistory` metering deterministic and auditable, accepting synchronous request latency and requiring explicit partial-failure UX states on provider timeouts. |
| **Session-Level SQLAlchemy `do_orm_execute` Tenancy** | Manual `WHERE tenant_id = ...` predicates in every endpoint | Eliminates repetitive scoping boilerplate across ~587 endpoints, while introducing implicit query behavior that demands narrowly scoped `execution_options(include_all_tenants=True)` bypasses for super-admin queries and explicit tenant hydration in background workers. |
| **Three Persona-Isolated React SPAs** | Single monolithic SPA serving recruiters, candidates, and embedded ATS users | Isolates trust models (4h JWT + 14d refresh vs. 24h invitation token exchange vs. scoped API-key `Depends()`) and keeps candidate bundles lean, at the cost of multi-app state divergence (Redux Toolkit + React Query 3 on older portals vs. Zustand 4 + TanStack Query 4 on the integration portal) and design-system submodule sync overhead. |
| **Dynamic JSON-Schema Forms (RJSF + AJV/Zod)** | Hardcoding per-agency React questionnaire components | Enables agencies to author arbitrary reference and evaluation templates without frontend deploys, shifting complexity from compile-time TypeScript types to runtime schema validation, versioning discipline, and response-to-report mapping. |
| **Modular Monolith Across 4 Persistence Modules** | Splitting into microservices early in the product lifecycle | Accelerated 34+ sprints of schema and feature evolution (~119 migrations) in one FastAPI deployable while leaving clear future extraction seams for heavy PDF report rendering, async AI synthesis, and high-volume SMS dispatch. |

---

## Service-Oriented AI Stack & Provider Adapters

AI features and external integrations sit behind explicit service contracts and adapter factories rather than leaking vendor SDKs into domain routes:

- **Structured Vertex AI & OpenAI Pipelines:** Custom assessment question generation, executive reference summaries, and candidate/referee sentiment analysis execute as deterministic request/response pipelines through Google Cloud Vertex AI and an OpenAI-compatible client. Prompts enforce structured JSON/DTO outputs parsed via Pydantic v2, log model and token usage in `AIUsageHistory` for tenant billing and observability, and degrade cleanly to partial-failure states so human-authored reference submissions remain preserved if an upstream model times out.
- **Billing, Communications & Verification Adapters:** A payment-gateway adapter manages recurring tenant subscriptions, metered credit wallets, promotional codes, and Stripe webhook processing; a communications factory routes reminders across Twilio, Telnyx, regional SMS gateways, email, and Firebase; and asynchronous national background-check webhooks persist verification artifacts alongside branded PDF reports in AWS S3.

---

## Multi-Portal Security & Proctored Assessment Flows

- **Persona-Isolated Authentication:** The **Recruiter/Agency SPA** uses 4-hour JWT access tokens and 14-day refresh tokens (`PyJWT` + `passlib[bcrypt]`, silent refresh via `axios-auth-refresh`); the **Candidate/Referee SPA** exchanges short-lived **24-hour invitation tokens** so external participants never manage persistent accounts; and the **External Integration SPA** authenticates embedded third-party ATS sessions through scoped API-key `Depends()` guards for candidate creation, reference dispatch, and branded PDF report sync.
- **Browser-Based Assessment Integrity:** Candidate assessments combine countdown timers, sequenced add-on modules, timed typing tests, digital signatures, and lifecycle-sensitive browser hooks (`useFullscreen`, `useWebcamPermission`, `useAssessmentTabGuard`, `useOutsideMouseTracker`) for fullscreen, webcam/screen capture, and focus telemetry. Submissions transmit structured timing and monitoring metadata alongside responses so client-side controls act as a deterrent reinforced by server-side state and timing records rather than a tamper-proof boundary.

---

## Outcomes & Engineering Impact

- **Sustained Multi-Sprint Architecture Evolution:** Sustained **34+ Agile sprints** of schema and feature delivery (~587 API endpoints and ~119 Alembic migrations) across 4 persistence modules and 4 coordinated applications.
- **Default-Scoped Multi-Tenant Persistence:** Automatic SQLAlchemy `do_orm_execute` filters, `before_flush` tenant/audit stamping, and `after_commit` event dispatch removed manual per-query `tenant_id` boilerplate across hundreds of endpoints while keeping super-admin bypasses explicit.
- **Metered AI & Reusable Multi-Portal Foundation:** Deterministic Vertex AI / OpenAI DTO pipelines with `AIUsageHistory` token accounting and Stripe credit wallets delivered per-tenant usage metering, while a shared internal design system kept three specialized React SPAs visually cohesive.

### Trade-Offs, Limitations & What I'd Do Differently

- **Moving Heavy AI Synthesis & PDF Rendering Off Synchronous HTTP:** Synchronous Vertex AI / OpenAI calls keep request/response flows simple, but tie up API workers during model latency spikes. Offloading executive reference summaries, batch question generation, and branded PDF generation onto durable async queues (Celery/ARQ) with explicit job-status polling and partial-failure UI states would improve tail latency and resilience.
- **Explicit Webhook Idempotency & Replay Persistence:** External billing and background-check callbacks should persist processed event IDs with explicit idempotency keys and bounded retry policies in the database so duplicate deliveries or transient downstream failures never double-charge wallets or corrupt verification state.
- **Unifying Multi-SPA Contracts & Proctoring State Machines:** Across three React portals running different client-state stacks (Redux Toolkit + React Query 3 vs. Zustand 4 + TanStack Query 4), generating a shared OpenAPI TypeScript client would eliminate duplicated HTTP wrappers. Similarly, modeling proctored assessment steps as an explicit resumable state machine backed by server-side checkpoints would better handle browser permission denials, tab refreshes, and intermittent media upload failures.
