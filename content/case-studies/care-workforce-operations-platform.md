---
slug: "care-workforce-operations-platform"
title: "Care Workforce Operations Platform"
tagline: "Multi-tenant workforce operations platform with 429 endpoints across 9 PostgreSQL schemas, logical CQRS, and Transactional Outbox delivery."
summary: "Owned multi-tenant FastAPI scheduling, contextvars tenancy, Transactional Outbox delivery, and real-time WebSocket workflows within a 6–8 member Agile team building a strictly deterministic care-workforce operations platform and its 1,034-file React SPA."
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
  - label: "Concurrency & Delivery"
    value: "Transactional Outbox + optimistic locks"
  - label: "Multi-Tenant Core"
    value: "429 endpoints · 9 schemas · contextvars"
  - label: "Query & Live Dispatch"
    value: "Logical CQRS · raiseload · Redis WS"
visibility: "anonymized"
---

## Executive Summary

**Care Workforce Operations Platform** is a strictly deterministic, transactional multi-tenant workforce operations platform for care organizations. It centralizes worker onboarding and credentialing across 15+ profile sub-entities, compliance document expiry enforcement, worker availability, client and site administration, live shift allocation and locking, multi-channel notifications, mobile worker self-service (released shifts, digital timesheets, presigned document uploads, and policy acknowledgements), configurable regional master data, and operational reporting.

Built across a **1,034-file React 18 / TypeScript SPA** (520 TSX + 514 TS files) and a **Python 3.12 FastAPI modular monolith** exposing **429 endpoints across 9 module-aligned PostgreSQL schemas**, the platform intentionally excludes probabilistic AI/LLM dependencies from the critical scheduling and compliance path—prioritizing transactional correctness, optimistic concurrency on shift bookings, and rollback-safe notification delivery.

---

## Role & Team Context

Within a **6–8 member cross-functional Agile product team** (engineers, QA, and product), I served as a **Full-Stack Software Engineer** with primary ownership of core backend scheduling and multi-tenancy subsystems while collaborating across the enterprise React SPA:

- **Multi-Tenant Backend & Scheduling Ownership:** Designed and maintained ASGI `contextvars` tenant resolution with Redis metadata caching and dynamic `SET LOCAL search_path` session binding, Clean/Hexagonal FastAPI modules across `/api/v1` and `/api/v2`, logical CQRS handlers, SQLAlchemy 2.0 `Specification` query builders, `version_id_col` optimistic shift locking, and the Transactional Outbox + Celery Beat compliance and notification pipelines.
- **Real-Time Dispatch & Enterprise SPA Collaboration:** Built Redis Pub/Sub WebSocket channels for live shift boards and contributed across the React 18 / TypeScript / Vite SPA (React Router 7, TanStack Query 5, Zustand 5, Mantine 7)—spanning multi-tab worker profiles, interactive shift allocation boards, configurable master data (banking/payroll, retirement/benefits, and regional address tables), `openpyxl`/CSV operational exports, TOTP 2FA (`pyotp`), and silent JWT refresh (`axios-auth-refresh`).

---

## Problem & Constraints

Operating a high-frequency shift-allocation and compliance platform across multiple care organizations imposed four hard engineering constraints:

1. **Tenant Isolation Without Parameter Pollution:** Across 429 endpoints spanning Configuration (~204), Member (82), Allocation (43), Client (33), Mobile (24), Identity/Tenant/Infra (34), Notification, and Profile domains, threading tenant IDs manually through every use case and repository signature invites omission bugs and audit drift.
2. **Preventing Double-Booked Shifts Under Concurrent Dispatch:** Coordinators on desktop boards and frontline workers on the dedicated 24-endpoint Mobile API frequently claim, reassign, or lock shifts concurrently. Silent lost updates directly break frontline care coverage.
3. **Eliminating Async ORM Performance Traps:** Worker profiles span 15+ relational sub-entities (qualifications, compliance records, availability rules, banking/payroll details, and site preferences). Implicit lazy loading under Async SQLAlchemy 2.0 (`asyncpg`) causes both N+1 query explosions and runtime `MissingGreenlet` crashes, while directory searches degrade into sequential scans without trigram indexing.
4. **Rollback-Safe Multi-Channel Notifications:** Calling Twilio SMS, `aiosmtplib`/Microsoft Graph email (`msgraph-sdk`), or Firebase push inline inside HTTP handlers couples shift mutations to third-party latency and risks emitting phantom alerts for rolled-back transactions—or dropping alerts when workers restart mid-request.

---

## Architecture & Key Decisions

The backend is structured as a **Clean/Hexagonal Modular Monolith**: 9 module-aligned PostgreSQL schemas isolate persistence, while cross-module collaboration passes strictly through typed Python `Protocol` interfaces wired via `Depends` rather than concrete repository imports.

<figure data-diagram-title="Multi-Tenant CQRS, Transactional Outbox & Real-Time Dispatch">
<svg viewBox="0 0 820 398" width="820" height="398" role="img" aria-label="Multi-Tenant CQRS, atomic in-transaction Transactional Outbox write to PostgreSQL, Celery worker polling, and post-commit Redis Pub/Sub WebSocket dispatch for Care Workforce Operations Platform">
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
    <marker id="cw-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="398" rx="12" fill="#0F172A" />

  <!-- Clients -->
  <rect x="24" y="18" width="368" height="54" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="208" y="40" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Enterprise Web SPA (React 18 · 1,034 TS/TSX Files)</text>
  <text x="208" y="58" text-anchor="middle" fill="#94A3B8" font-size="9">Shift Boards · 15+ Worker Sub-Entities · TOTP 2FA · TanStack Query</text>

  <rect x="428" y="18" width="368" height="54" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="612" y="40" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Frontline Mobile Client (24-Endpoint Mobile API)</text>
  <text x="612" y="58" text-anchor="middle" fill="#94A3B8" font-size="9">Released Shifts · Digital Timesheets · S3 Presigned Uploads · Push</text>

  <line x1="208" y1="72" x2="208" y2="96" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#cw-arrow-sky)" />
  <line x1="612" y1="72" x2="612" y2="96" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#cw-arrow-sky)" />

  <!-- Middleware Band -->
  <rect x="24" y="102" width="772" height="38" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="410" y="125" text-anchor="middle" fill="#E0F2FE" font-size="10.5" font-weight="700">ASGI contextvars Tenant Middleware (Redis Cache · SET LOCAL search_path) · PyJWT + slowapi</text>

  <line x1="410" y1="140" x2="410" y2="162" stroke="#64748B" stroke-width="1.5" marker-end="url(#cw-arrow-1)" />

  <!-- FastAPI Modular Monolith -->
  <rect x="24" y="168" width="772" height="96" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="40" y="188" fill="#38BDF8" font-size="11" font-weight="700">Python 3.12 FastAPI Modular Monolith (429 Endpoints · Protocol Cross-Module Boundaries)</text>

  <!-- In-Transaction Group -->
  <rect x="38" y="198" width="500" height="54" rx="7" fill="#0F172A" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="3 2" />
  <text x="50" y="212" fill="#FCD34D" font-size="8.5" font-weight="700">SINGLE ATOMIC UNIT-OF-WORK TRANSACTION</text>

  <rect x="46" y="218" width="154" height="28" rx="5" fill="#1E293B" stroke="#334155" />
  <text x="123" y="236" text-anchor="middle" fill="#F1F5F9" font-size="9" font-weight="600">Logical CQRS + Specs</text>

  <rect x="208" y="218" width="166" height="28" rx="5" fill="#1E293B" stroke="#F59E0B" />
  <text x="291" y="236" text-anchor="middle" fill="#FEF3C7" font-size="9" font-weight="600">version_id_col + AuditTrail</text>

  <rect x="382" y="218" width="148" height="28" rx="5" fill="#064E3B" stroke="#10B981" />
  <text x="456" y="236" text-anchor="middle" fill="#ECFDF5" font-size="9" font-weight="600">In-Tx Outbox Write</text>

  <!-- Post-Commit Event Box -->
  <rect x="554" y="198" width="228" height="54" rx="7" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.2" />
  <text x="668" y="220" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="700">Post-Commit Domain Events</text>
  <text x="668" y="238" text-anchor="middle" fill="#BAE6FD" font-size="8.5">Fires Only After session.commit()</text>

  <!-- Atomic Commit Arrow from In-Tx Group -> PostgreSQL -->
  <line x1="288" y1="252" x2="288" y2="284" stroke="#F59E0B" stroke-width="1.6" />
  <line x1="288" y1="284" x2="152" y2="284" stroke="#F59E0B" stroke-width="1.6" />
  <line x1="152" y1="284" x2="152" y2="306" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#cw-arrow-amber)" />
  <text x="218" y="278" text-anchor="middle" fill="#FCD34D" font-size="8.5">Atomic Commit (409 on StaleDataError)</text>

  <!-- Post-Commit Arrow -> Redis Pub/Sub + WebSockets -->
  <line x1="668" y1="252" x2="668" y2="306" stroke="#38BDF8" stroke-width="1.6" marker-end="url(#cw-arrow-sky)" />
  <text x="730" y="286" text-anchor="middle" fill="#BAE6FD" font-size="8.5">Live Broadcast</text>

  <!-- Bottom Row: PostgreSQL -> Celery, and Redis Pub/Sub -->
  <rect x="24" y="312" width="256" height="66" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="152" y="334" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">PostgreSQL (9 Module Schemas)</text>
  <text x="152" y="351" text-anchor="middle" fill="#94A3B8" font-size="9">Async SQLAlchemy 2.0 · pg_trgm GIN</text>
  <text x="152" y="366" text-anchor="middle" fill="#A7F3D0" font-size="8.5">outbox_messages · AuditTrail Tables</text>

  <!-- PostgreSQL outbox_messages -> Celery -->
  <line x1="280" y1="345" x2="318" y2="345" stroke="#10B981" stroke-width="1.6" marker-end="url(#cw-arrow-em)" />
  <text x="299" y="336" text-anchor="middle" fill="#A7F3D0" font-size="8">Poll</text>

  <rect x="324" y="312" width="224" height="66" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="436" y="334" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="600">Celery Workers + Beat</text>
  <text x="436" y="351" text-anchor="middle" fill="#A7F3D0" font-size="9">Idempotent SMS / Email / Push</text>
  <text x="436" y="366" text-anchor="middle" fill="#A7F3D0" font-size="8.5">Nightly Compliance Expiry Sweeps</text>

  <rect x="566" y="312" width="230" height="66" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="681" y="334" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Redis Pub/Sub + WebSockets</text>
  <text x="681" y="351" text-anchor="middle" fill="#94A3B8" font-size="9">Live Shift Boards &amp; Alerts</text>
  <text x="681" y="366" text-anchor="middle" fill="#64748B" font-size="8.5">Tenant Metadata Cache · Broker</text>
</svg>
<figcaption>Atomic in-transaction commits (CQRS writes, version_id_col locking, AuditTrail, and outbox_messages) to PostgreSQL, decoupled from Celery outbox polling and post-commit Redis Pub/Sub WebSocket broadcasts.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **9-Schema Modular Monolith + `Protocol` Seams** | Splitting into 9 microservices or one flat ORM metadata registry | Preserves single-database ACID transactions across scheduling, compliance, and client invariants while keeping clean extraction seams for future high-variance modules (`notification`, `reports`). |
| **Logical CQRS on One PostgreSQL Cluster** | Dual read/write datastores with event-sourced projections | Separates read use cases (`SearchMembersUseCase`) from write commands (`BookAllocationUseCase`) without paying dual-store eventual-consistency overhead. |
| **15+ Decomposed Worker Sub-Entities** | Storing worker onboarding/compliance in monolithic wide tables | Matches tabbed UI workflows and minimizes payload size, at the cost of requiring explicit unit-of-work transaction boundaries (`async with session.begin():`) and `AuditTrail` session listeners for cross-entity mutations. |
| **Explicit `Specification` Eager Loads + `raiseload("*")`** | Implicit ORM lazy loading or ad-hoc per-endpoint SQL | Requires upfront eager-load graph declarations (`selectinload`/`joinedload`), but eliminates async `MissingGreenlet` crashes and N+1 regressions by failing fast in development. |
| **Isolated Pre-Deploy Alembic Migrations** | Running schema migrations inside FastAPI `lifespan` startup | Adds a dedicated CI/CD release step, preventing slow or unreachable tenant databases from blocking ASGI container readiness during rolling deploys. |

---

## Multi-Tenancy, Concurrency & Query Performance

Request scoping, concurrency control, and directory search follow uniform patterns across all 9 domains:

- **ASGI `contextvars` Tenancy & Dynamic Session Binding:** `TenantMiddleware` resolves tenant metadata once per request (backed by Redis caching), binds it into Python `contextvars.ContextVar`, and pairs it with dynamic `async_sessionmaker` / `SET LOCAL search_path` scoping. Downstream handlers consume tenant context transparently without parameter pollution, while `PyJWT`, `pwdlib` (Argon2/bcrypt), `pyotp` TOTP 2FA, and `slowapi` rate limiting protect authentication and high-churn endpoints.
- **Optimistic Shift Locking (`StaleDataError` → `409 Conflict`):** Shift allocation tables enforce SQLAlchemy `version_id_col` optimistic concurrency. Global `@app.exception_handler` hooks map `StaleDataError` deterministically to HTTP `409 Conflict` (alongside `RequestValidationError` → `400` and generic `500` responses tagged with `trace_id`), giving coordinators immediate conflict feedback instead of silent overwrites.
- **Async ORM Guardrails & Trigram Search:** Composable `Specification` query builders (`SearchMemberSpec`) combine explicit `selectinload`/`joinedload` graphs with `raiseload("*")` guardrails, while PostgreSQL `pg_trgm` GIN indexes keep case-insensitive directory searches (`ILIKE '%term%'`) off sequential scans as tenant rosters grow.

---

## Transactional Outbox & Compliance Automation

External communication, live dispatch updates, and regulatory compliance maintenance are decoupled from synchronous HTTP transactions:

- **In-Transaction Outbox + Post-Commit Dispatch:** Domain events raised during shift bookings, releases, or profile updates write to `outbox_messages` inside the **exact same database transaction** as the business mutation. Only after `await session.commit()` succeeds do post-commit hooks broadcast live updates over FastAPI WebSockets + Redis Pub/Sub, while dedicated Celery workers poll `outbox_messages` to dispatch Twilio SMS, `aiosmtplib`/Microsoft Graph email, and Firebase push notifications with idempotent state transitions.
- **Deterministic Compliance Sweeps & Mobile Self-Service:** Celery Beat runs nightly maintenance jobs that scan worker compliance documents, automatically deactivate workers with expired mandatory credentials, and archive stale allocation logs—replacing manual expiry tracking with deterministic, auditable nightly sweeps. Frontline workers interact through the 24-endpoint Mobile API for released shifts, digital timesheets, and `aioboto3` S3 presigned document uploads.

---

## Outcomes & Engineering Impact

- **Modular Scale Without Repository Coupling:** Supported **429 FastAPI endpoints across 9 module-aligned PostgreSQL schemas** and a **1,034-file React/TypeScript SPA** while enforcing cross-module boundaries through typed Python `Protocol` interfaces and Clean/Hexagonal layering.
- **Race-Free Scheduling & Idempotent, Rollback-Safe Notifications:** `version_id_col` optimistic locking (`409 Conflict`), Redis Pub/Sub WebSocket channels, and in-transaction `outbox_messages` writes eliminated shift double-booking races and decoupled multi-channel SMS/email/push delivery from API latency.
- **Repeatable Quality & Containerized Delivery:** CI pipelines enforced `ruff`, `mypy`, `pytest`, frontend ESLint/build checks, isolated pre-deploy Alembic migrations, and multi-stage Docker builds (Python 3.12-slim + Node/Nginx).

### Trade-Offs, Limitations & What I'd Do Differently

- **Strict Non-AI Boundary & Future Human-in-the-Loop Seams:** Keeping this platform 100% deterministic was the right call for shift locking and compliance deactivation; if AI assistance (such as shift-gap triage or document extraction) is added later, it belongs in a bounded, auditable module with mandatory human approval before mutating worker or allocation state.
- **Full Concurrency & Tenant-Isolation Integration Harness:** While CI enforces lint, static typing, and unit tests, expanding automated `pytest` + `httpx.AsyncClient` + `testcontainers-postgres` integration suites to fuzz concurrent shift-booking races (`409 Conflict`) and cross-tenant `SET LOCAL search_path` isolation on every PR would close the remaining verification gap.
- **Future Module Extraction Path:** Running all 9 schemas inside one FastAPI deployable accelerated feature velocity, but isolating high-burst `notification` dispatch or heavy `openpyxl` reporting onto dedicated worker replicas—and eventually separate services via the existing `Protocol` boundaries—is the cleanest scaling lever as tenant concurrency grows.
