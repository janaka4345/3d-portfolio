---
slug: "care-workforce-operations-platform"
title: "Care Workforce Operations Platform"
tagline: "Multi-tenant workforce operations platform with 429 endpoints across 9 PostgreSQL schemas, logical CQRS, and Transactional Outbox delivery."
summary: "Developed a deterministic, multi-tenant care-workforce operations platform managing worker onboarding, compliance expiry, shift allocation, mobile self-service, and real-time notifications. Scaled to 429 FastAPI endpoints across 9 PostgreSQL schemas and 1,034 TypeScript/TSX frontend files using logical CQRS, contextvars tenancy, and a Transactional Outbox."
domain: "Workforce Operations"
role: "Full-Stack Software Engineer"
teamContext: "Cross-functional Agile product team (6–8 members: engineers, QA, product)"
timeframe: "Commercial Engagement"
order: 7
featured: false
pillars:
  - "backend-data"
  - "fullstack-frontend"
  - "cloud-devsecops"
skills:
  - "Python"
  - "FastAPI"
  - "Modular Monolith"
  - "PostgreSQL"
  - "SQLAlchemy"
  - "Redis"
  - "Celery"
  - "WebSockets"
  - "Multi-Tenancy"
  - "Transactional Outbox"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Query"
  - "Docker"
  - "pytest"
  - "RBAC & Security"
  - "Clean Architecture"
highlights:
  - label: "API Surface"
    value: "429 Endpoints · 9 Schemas"
  - label: "Frontend Scale"
    value: "1,034 TS/TSX Modules"
  - label: "Reliability"
    value: "Transactional Outbox + CQRS"
visibility: "anonymized"
---

## Executive Summary

**Care Workforce Operations Platform** is a strictly deterministic, transactional multi-tenant workforce and care-services operations platform. It centralizes the full operational lifecycle for care organizations—worker onboarding and credentialing across 15+ profile sub-entities, compliance document tracking and automated expiry enforcement, worker availability, client and site management, live shift allocation and locking, multi-channel notifications, mobile worker self-service (released shifts, digital timesheets, document uploads, and policy acknowledgements), configurable master data, and operational reporting.

Built across a **1,034-module React/TypeScript SPA** (520 TSX + 514 TS files) and a **Python 3.12 FastAPI modular monolith** exposing **429 endpoint implementations across 9 module-aligned PostgreSQL schemas**, the platform prioritizes transactional correctness, optimistic concurrency on shift bookings, and reliable post-commit notification delivery.

| Dimension | Implementation Highlights |
| --- | --- |
| **Domain** | Care-Services Workforce Management, Shift Allocation & Locking, Compliance Expiry Automation, Mobile Worker Self-Service |
| **Backend Core** | Python 3.12, FastAPI, Uvicorn/Gunicorn, Pydantic v2 (`pydantic-settings`), Async SQLAlchemy 2.0 (`asyncpg`), PostgreSQL (9 module schemas), Alembic, `structlog` |
| **Frontend & Mobile** | React 18.3, TypeScript 5.7, Vite 6.2 (520 TSX + 514 TS files), React Router 7, TanStack React Query 5, Zustand 5, Axios + `axios-auth-refresh`, Mantine 7 + Mantine DataTable, Zod, Tiptap, Google Maps API, plus dedicated Mobile API module |
| **Concurrency & Tenancy** | ASGI `contextvars` multi-tenancy with Redis metadata caching, Logical CQRS, Repository + `Specification` query builders, `version_id_col` optimistic concurrency, `AuditTrail` session listeners |
| **Async & Realtime** | Transactional Outbox (`outbox_messages`), Celery + Celery Beat, Redis Pub/Sub + FastAPI WebSockets, `aiosmtplib` / `msgraph-sdk`, Twilio SMS, Firebase push, `aioboto3` S3 presigned URLs |
| **Security & Delivery** | `PyJWT`, `pwdlib` (Argon2/bcrypt), `pyotp` TOTP 2FA, `slowapi` rate limiting, multi-stage Docker (Python 3.12-slim + Node/Nginx), `ruff`, `mypy`, `pytest` + Testcontainers |

---

## Role & Team Context

Within a **6–8 member cross-functional Agile product team** (engineers, QA, and product), I contributed as a **Full-Stack Software Engineer** across both the enterprise React/Vite SPA and the FastAPI modular monolith:

- **Enterprise Frontend Delivery:** Built and maintained feature-organized React 18 / TypeScript workflows across the 1,034-module SPA—covering multi-section worker profiles (15+ sub-entities), client/site administration, interactive shift allocation boards, configurable master data (banking/payroll, retirement/benefits, and regional address master data), CSV/Excel operational exports, TOTP 2FA onboarding, and silent JWT refresh.
- **Modular Backend & Data Architecture:** Engineered Clean/Hexagonal FastAPI modules across versioned `/api/v1` and `/api/v2` routers, implementing logical CQRS use-case handlers, composable SQLAlchemy 2.0 `Specification` queries, `contextvars` tenant resolution, and explicit unit-of-work transaction boundaries.
- **Real-Time Scheduling & Reliable Messaging:** Implemented WebSocket + Redis Pub/Sub synchronization for live shift boards, optimistic concurrency guards on shift allocation mutations, and Transactional Outbox + Celery Beat workflows for compliance enforcement and multi-channel notifications.

---

## Problem & Constraints

Operating a high-frequency shift-allocation and compliance platform for multiple care organizations presented four core engineering challenges:

1. **Pervasive Multi-Tenancy Without Parameter Pollution:** Across 429 endpoints spanning Configuration (~204), Member (82), Allocation (43), Client (33), Mobile (24), Identity/Tenant/Infra (34), Notification, and Profile domains, threading tenant identifiers manually through every service and repository signature is error-prone and difficult to audit.
2. **Preventing Double-Booked Shifts Under Concurrent Dispatch:** Multiple coordinators and mobile workers frequently claim, reassign, or lock shifts simultaneously. Lost updates or race conditions directly disrupt frontline care coverage.
3. **Eliminating Async ORM Performance Traps:** Rich worker profiles span 15+ relational sub-entities (qualifications, compliance records, availability rules, banking/payroll details, and site preferences). Uncontrolled lazy loading in Async SQLAlchemy 2.0 triggers both N+1 query explosions and runtime `MissingGreenlet` errors.
4. **Guaranteeing Notification Delivery & Compliance Enforcement:** Sending SMS, email, or push alerts inline inside HTTP handlers couples shift mutations to third-party latency and risks sending notifications for rolled-back transactions—or dropping alerts entirely if a worker crashes mid-request.

---

## Architecture & Key Decisions

The backend is structured as a **Clean/Hexagonal Modular Monolith** with strict domain ownership: 9 module-aligned PostgreSQL schemas isolate persistence, while cross-module collaboration passes exclusively through typed Python `Protocol` interfaces rather than concrete repository imports.

- **Versioned APIs & Dedicated Mobile Surface:** FastAPI routers are organized into versioned `/api/v1` and `/api/v2` namespaces alongside a dedicated 24-endpoint Mobile API module purpose-built for frontline workers—supporting released-shift discovery, shift acceptance, digital timesheet submission, document uploads via S3 presigned URLs (`aioboto3`), policy acknowledgements, and Firebase push-token registration.
- **Unit-of-Work & Automated Audit Trails:** Worker mutations across 15+ sub-entities execute within explicit unit-of-work transaction boundaries paired with SQLAlchemy `AuditTrail` session listeners, capturing deterministic before/after change records without duplicating audit boilerplate across handlers.
- **Defense-in-Depth Authentication & Rate Limiting:** Authentication combines `PyJWT` access/refresh tokens with silent frontend refresh (`axios-auth-refresh`), `pwdlib` Argon2/bcrypt password hashing, `pyotp` TOTP 2FA verification, and `slowapi` rate limiting on sensitive endpoints.

---

## Multi-Tenancy, CQRS & Real-Time Scheduling

To keep 429 endpoints predictable under concurrent coordinator and mobile traffic, request scoping, query composition, and real-time updates follow a uniform pipeline from middleware to PostgreSQL.

<figure data-diagram-title="Multi-Tenant CQRS, WebSocket & Transactional Outbox">
<svg viewBox="0 0 820 374" width="820" height="374" role="img" aria-label="Multi-Tenant CQRS, WebSocket, and Transactional Outbox architecture for Care Workforce Operations Platform">
  <defs>
    <marker id="cw-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="cw-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
    <marker id="cw-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="374" rx="12" fill="#0F172A" />

  <rect x="24" y="20" width="368" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="208" y="44" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Enterprise Web SPA (React 18 · 1,034 TS/TSX Modules)</text>
  <text x="208" y="62" text-anchor="middle" fill="#94A3B8" font-size="9">Shift Boards · 15+ Worker Sub-Entities · TOTP 2FA · TanStack Query</text>

  <rect x="428" y="20" width="368" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="612" y="44" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Frontline Mobile Client (Dedicated Mobile API)</text>
  <text x="612" y="62" text-anchor="middle" fill="#94A3B8" font-size="9">Released Shifts · Digital Timesheets · Presigned Uploads · Push</text>

  <line x1="208" y1="78" x2="208" y2="104" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#cw-arrow-sky)" />
  <line x1="612" y1="78" x2="612" y2="104" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#cw-arrow-sky)" />

  <rect x="24" y="110" width="772" height="40" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="410" y="134" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="700">ASGI contextvars Tenant Middleware (Redis Metadata Cache) · PyJWT + slowapi Rate Limits</text>

  <line x1="410" y1="150" x2="410" y2="174" stroke="#64748B" stroke-width="1.5" marker-end="url(#cw-arrow-1)" />

  <rect x="24" y="180" width="772" height="82" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="40" y="200" fill="#38BDF8" font-size="11" font-weight="700">Python 3.12 FastAPI Modular Monolith (429 Endpoints · Protocol Cross-Module Boundaries)</text>

  <rect x="38" y="212" width="236" height="38" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="156" y="229" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Logical CQRS Handlers</text>
  <text x="156" y="243" text-anchor="middle" fill="#94A3B8" font-size="9">Specification + selectinload / joinedload</text>

  <rect x="288" y="212" width="236" height="38" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="406" y="229" text-anchor="middle" fill="#FEF3C7" font-size="10" font-weight="600">Optimistic Concurrency</text>
  <text x="406" y="243" text-anchor="middle" fill="#FCD34D" font-size="9">version_id_col Shift Locking + AuditTrail</text>

  <rect x="538" y="212" width="244" height="38" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="660" y="229" text-anchor="middle" fill="#ECFDF5" font-size="10" font-weight="600">Post-Commit Domain Events</text>
  <text x="660" y="243" text-anchor="middle" fill="#A7F3D0" font-size="9">Atomic Write to outbox_messages</text>

  <line x1="156" y1="262" x2="156" y2="294" stroke="#64748B" stroke-width="1.5" marker-end="url(#cw-arrow-1)" />
  <line x1="406" y1="262" x2="406" y2="294" stroke="#10B981" stroke-width="1.5" marker-end="url(#cw-arrow-em)" />
  <line x1="660" y1="262" x2="660" y2="294" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#cw-arrow-sky)" />

  <rect x="24" y="300" width="256" height="54" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4" />
  <text x="152" y="322" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">PostgreSQL (9 Module Schemas)</text>
  <text x="152" y="340" text-anchor="middle" fill="#94A3B8" font-size="9">Async SQLAlchemy 2.0 · outbox_messages</text>

  <rect x="296" y="300" width="244" height="54" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.4" />
  <text x="418" y="322" text-anchor="middle" fill="#ECFDF5" font-size="10" font-weight="600">Celery Workers + Celery Beat</text>
  <text x="418" y="340" text-anchor="middle" fill="#A7F3D0" font-size="9">Idempotent SMS/Email/Push · Expiry Jobs</text>

  <rect x="556" y="300" width="240" height="54" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.4" />
  <text x="676" y="322" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Redis Pub/Sub + WebSockets</text>
  <text x="676" y="340" text-anchor="middle" fill="#94A3B8" font-size="9">Live Allocation &amp; Notification Channels</text>
</svg>
<figcaption>ASGI contextvars tenant isolation, logical CQRS with optimistic shift locking, Transactional Outbox dispatch, and Redis Pub/Sub WebSocket channels.</figcaption>
</figure>

- **ASGI `contextvars` Multi-Tenancy:** Incoming requests resolve tenant metadata once at the ASGI middleware layer (backed by Redis caching) and bind the active tenant context into Python `contextvars`. Downstream repositories and services consume tenant scope transparently without polluting handler signatures.
- **Logical CQRS & Composable `Specification` Queries:** Commands and queries are separated into focused use-case handlers. Read paths compose reusable SQLAlchemy 2.0 `Specification` filters with explicit `selectinload` and `joinedload` eager-loading graphs, eliminating N+1 queries and preventing async `MissingGreenlet` errors across nested worker entities.
- **Optimistic Concurrency & Real-Time WebSocket Channels:** Shift allocation tables enforce SQLAlchemy `version_id_col` optimistic locking so concurrent booking attempts fail cleanly with conflict feedback rather than silently overwriting assignments. Committed allocation and alert updates fan out across FastAPI WebSockets backed by a Redis Pub/Sub backplane to keep multi-user dispatch boards synchronized in real time.

---

## Transactional Outbox & Compliance Automation

External communication and regulatory compliance maintenance are decoupled from synchronous HTTP transactions through durable, idempotent background pipelines:

- **Transactional Outbox (`outbox_messages`):** Domain events raised during shift allocations, releases, or profile changes persist into an `outbox_messages` table inside the exact same database transaction as the business mutation. Dedicated Celery workers poll and dispatch notifications across Twilio SMS, `aiosmtplib` / Microsoft Graph email (`msgraph-sdk`), and Firebase push channels with idempotent state transitions—guaranteeing zero lost alerts and zero phantom notifications on transaction rollback.
- **Scheduled Compliance Lifecycle Enforcement:** Celery Beat executes daily automated maintenance jobs that scan worker compliance documents, automatically deactivate workers whose mandatory credentials have expired, and purge stale completed allocation logs—turning manual coordinator spreadsheets into deterministic, auditable automation.
- **Configurable Regional Master Data & Exports:** Over 200 configuration endpoints allow each tenant to manage customizable banking/payroll tables, retirement/benefits rules, regional address master data, and operational `openpyxl` / CSV reports without code deployments.

---

## Outcomes & Engineering Impact

- **Enterprise Scale with Clear Boundaries:** Scaled cleanly to **429 FastAPI endpoints across 9 PostgreSQL schemas** and **1,034 TypeScript/TSX frontend modules** while preserving module isolation via `Protocol` interfaces and Clean/Hexagonal layering.
- **Race-Free Scheduling & Zero-Drift Notifications:** Optimistic concurrency (`version_id_col`), Redis Pub/Sub WebSocket channels, and the `outbox_messages` Transactional Outbox eliminated shift double-booking races and decoupled multi-channel SMS/email/push delivery from API latency.
- **Automated Quality & Containerized Delivery:** Maintained strict quality gates via `ruff`, `mypy`, `pytest` + Testcontainers, frontend lint/build checks, and multi-stage Docker builds (Python 3.12-slim + Node/Nginx) across CI.
