---
slug: "recruitment-assessment-suite"
title: "Recruitment Reference & Assessment Suite"
tagline: "Four-application recruitment and proctored assessment suite (~587 endpoints) with SQLAlchemy tenant hooks, RJSF forms, Stripe billing, and Vertex AI pipelines."
summary: "Architected and delivered a multi-tenant recruitment reference-checking and candidate-assessment suite spanning one FastAPI modular monolith and three specialized React portals. Implemented session-level SQLAlchemy tenant isolation, dynamic JSON-Schema assessment integrity flows, Stripe credit/subscription billing, and service-oriented Vertex AI + OpenAI pipelines across 34+ Agile sprints."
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
  - label: "Platform Scale"
    value: "4 Apps · ~587 Endpoints"
  - label: "Delivery"
    value: "34+ Sprints · 119 Migrations"
  - label: "Integrations"
    value: "Stripe · Multi-SMS · Vertex AI"
visibility: "anonymized"
---

## Executive Summary

**Recruitment Reference & Assessment Suite** is a multi-tenant recruitment operations, reference-checking, and candidate-evaluation platform coordinating **four applications**: one Python FastAPI modular monolith (~587 API endpoints and ~119 Alembic migrations delivered iteratively across 34+ sprints) and **three specialized React SPAs** serving agency recruiters, external candidates and referees, and third-party ATS/recruitment platform integrations.

The suite unifies end-to-end hiring verification—dynamic JSON-Schema questionnaires, web and phone reference checks, proctored candidate assessments, branded PDF report generation, Stripe subscription and credit-wallet billing, multi-provider SMS/email orchestration, national background-check webhooks, and service-oriented Vertex AI + OpenAI pipelines for question generation, executive summaries, and sentiment analysis.

| Dimension | Implementation Highlights |
| --- | --- |
| **Domain** | Recruitment Reference Checking, Proctored Candidate Assessments, Branded Evaluation Reports, Metered Credit & Subscription Billing |
| **Topology** | 4 coordinated applications: 1 FastAPI Modular Monolith (~587 endpoints, ~119 Alembic migrations across 34+ sprints) + 3 React SPAs |
| **Backend Core** | Python 3.12+, FastAPI, Uvicorn/Gunicorn, Pydantic v2, SQLAlchemy 2.0, Alembic, MySQL 8 (`aiomysql`/`pymysql`), 4 persistence modules (`app`, `identity`, `billing`, `common`), `structlog`, Sentry |
| **Frontends** | React 18, TypeScript, Vite, React Router 6, TanStack React Query, Zustand / Redux Toolkit, Axios + `axios-auth-refresh`, RJSF (React JSON Schema Form) + AJV / Zod, Tailwind CSS, Radix, Lexical, Stripe.js, shared internal design system |
| **Integrations & AI** | Stripe subscriptions/wallets/webhooks, multi-provider SMS gateways (Twilio, Telnyx, regional gateways), AWS S3, Firebase, national background-check webhooks, Google Vertex AI + OpenAI-compatible structured DTO pipelines (`AIUsageHistory`) |
| **Async & Delivery** | Celery / ARQ + FastAPI `BackgroundTasks`, FastAPI WebSockets, multi-stage Docker builds, Nginx Alpine, Bitbucket Pipelines, AWS ECR |

---

## Role & Team Context

Within a **6–8 member cross-functional Agile product team** shipping continuously across **34+ sprints**, I contributed as a **Full-Stack & AI Integration Engineer** focused on platform runtime architecture, multi-tenant data isolation, candidate assessment flows, and shared UI consistency:

- **Backend Runtime & Multi-Tenant Architecture:** Designed and maintained modular monolith boundaries across `Core`, `Infrastructure`, `Shared Kernel`, `BuildingBlocks`, `Billing`, and `Common`, implementing automatic SQLAlchemy `do_orm_execute` tenant query filtering, `before_flush` audit/tenant hooks, and `after_commit` domain event dispatch.
- **Multi-Portal Frontend & Design System:** Built workflows across the three React SPAs—including dynamic RJSF JSON-Schema questionnaire rendering, proctored candidate assessment flows, and third-party ATS report previews—while aligning UI primitives through a shared internal design-system package.
- **Provider Adapters & Service-Oriented AI:** Integrated provider-agnostic factories for Stripe billing, multi-gateway SMS, S3 storage, and national background-check webhooks, alongside structured Vertex AI and OpenAI-compatible pipelines with metered `AIUsageHistory` token accounting.

---

## Problem & Constraints

Building a commercial recruitment verification and assessment suite for agencies and enterprise hiring teams introduced four distinct architectural constraints:

1. **Enforcing Distinct Security Boundaries Across Three Personas:** Agency recruiters, external candidates/referees, and embedded third-party ATS/recruitment platforms have fundamentally different authentication lifecycles, authorization scopes, and UX footprints. Collapsing them into one monolithic SPA would bloat bundles and blur trust boundaries.
2. **Guaranteeing Cross-Tenant Isolation Across ~587 Endpoints:** With 119 database migrations and hundreds of handlers evolving over 34+ sprints, relying on manual `WHERE tenant_id = ...` clauses in every query invites accidental cross-tenant leakage.
3. **Supporting Tenant-Customizable Questionnaires & Proctored Integrity:** Agencies require arbitrary reference and skills questionnaires without engineering deployments, while candidate assessments must enforce timing, media capture, and focus integrity reliably inside standard browsers.
4. **Coordinating Heterogeneous Third-Party Providers & Metered Billing:** Reference and assessment workflows fan out across Stripe subscriptions/credit wallets, multi-provider SMS gateways, national background-check webhooks, and AI generation services—requiring clean provider isolation and accurate usage metering.

---

## Architecture & Key Decisions

The backend follows a **Modular Monolith with Shared Kernel** architecture (`Core`, `Infrastructure`, `Shared Kernel`, `BuildingBlocks`, `Billing`, and `Common`) backed by **four logical persistence modules** (`app`, `identity`, `billing`, and `common`) in MySQL 8.

- **Session-Level SQLAlchemy Multi-Tenancy:** Rather than relying on per-endpoint tenant filters, SQLAlchemy `do_orm_execute` event hooks automatically append tenant predicates to ORM queries, `before_flush` hooks stamp tenant ownership and audit metadata on writes, and `after_commit` hooks dispatch domain events only after durable database commits.
- **Service-Oriented AI Pipelines (Structured DTOs & Metering):** AI features—custom assessment/question generation, executive reference summaries, and response sentiment analysis—run as deterministic, service-oriented request/response pipelines via Google Cloud Vertex AI (`google-cloud-aiplatform`) and an OpenAI-compatible assessment client. Prompts enforce strict JSON/DTO schemas parsed with Pydantic v2, and every call records model and token consumption in `AIUsageHistory` for tenant billing and observability.
- **Shared Internal Design System & Progressive Frontend Evolution:** Earlier portals standardized on Redux Toolkit + React Query while the newer integration portal adopted Zustand 4 + TanStack React Query 4, all sharing a versioned internal design-system submodule (Tailwind CSS, Radix, and Blueprint primitives) to preserve visual consistency across independent Vite deployments.

---

## Multi-Portal Security Boundaries

Splitting the user experience into **three dedicated React SPAs** behind one FastAPI modular monolith isolates authentication mechanisms, bundle sizes, and deployment cadences per persona.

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

- **Recruiter / Agency Portal:** Authenticated with standard 4-hour JWT access tokens and 14-day refresh tokens (`PyJWT` + `passlib[bcrypt]`), providing candidate/referee workflow management, drag-and-drop questionnaire and assessment builders, Stripe subscription and credit-wallet administration, and super-admin controls.
- **Candidate / Referee Portal:** Uses a short-lived **24-hour invitation token exchange** rather than persistent accounts, keeping friction minimal for external referees and applicants while isolating proctored assessment sessions from agency privileges.
- **External-Platform Integration Portal:** Authenticates embedded third-party ATS/recruitment platform sessions via scoped API-key `Depends()` guards, enabling recruiters to create candidates, dispatch web or phone reference checks, preview branded PDF reports, and sync finalized evaluation packages back into their third-party ATS without leaving their primary workflow.

---

## Assessment Integrity & Provider Adapters

Two specialized subsystems carry the highest operational complexity across the suite:

- **Dynamic JSON-Schema Forms & Proctored Assessment Engine:** Tenant-defined reference and evaluation questionnaires render dynamically from JSON Schema via **RJSF (React JSON Schema Form)** and AJV/Zod validation, eliminating per-client form deployments. Candidate assessments layer a browser-based integrity engine combining countdown timers, sequenced add-on modules, timed typing tests, fullscreen enforcement, webcam/screen capture, digital signatures, and focus/mouse-activity telemetry—paired with server-side timing validation so client-side checks are reinforced on submission.
- **Provider-Agnostic Adapter Factories:** External dependencies sit behind clean factory abstractions:
  - **Stripe Billing Engine:** Manages recurring tenant subscriptions, metered credit wallets, promotional codes, and idempotent Stripe webhook reconciliation.
  - **Multi-Provider SMS & Communications:** Routes candidate and referee reminders across Twilio, Telnyx, and regional SMS gateways alongside email and Firebase notifications.
  - **Background Checks & Storage:** Coordinates asynchronous national background-check provider requests and webhook callbacks while storing branded PDF reports and proctoring artifacts in AWS S3.

---

## Outcomes & Engineering Impact

- **Sustained Multi-Sprint Architecture Evolution:** Scaled smoothly across **34+ Agile sprints**, **~587 API endpoints**, and **~119 Alembic migrations** spanning 4 persistence modules and 4 coordinated applications.
- **Zero Cross-Tenant Query Leakage:** Automatic SQLAlchemy `do_orm_execute` filtering, `before_flush` auditing, and persona-isolated authentication models enforced strict tenant and portal boundaries by default.
- **Reusable Multi-Portal Foundation & Metered AI:** A shared internal design system kept three specialized React SPAs visually cohesive, while provider adapter factories and `AIUsageHistory` token accounting enabled transparent usage metering across Stripe billing, multi-SMS outreach, and Vertex AI / OpenAI pipelines.
