---
slug: "compliance-first-ats"
title: "Compliance-First Applicant Tracking System"
tagline: "13-module FastAPI monolith and React 19 SPA with CI-enforced architecture boundaries, OpenAPI codegen, and LangGraph + pgvector matching."
summary: "Owned the full AI orchestration stack (LangGraph workflows, OpenAI/Bedrock adapters, pgvector HNSW matching, PII-redacted summaries, offline evals) while contributing cross-module FastAPI/React 19 delivery and OpenAPI contract governance within an 8–10 member Agile team."
domain: "Care-Sector HR Tech"
role: "Full-Stack & AI Systems Engineer"
teamContext: "Cross-functional Agile product team (8–10 members across vertical feature slices)"
timeframe: "Commercial Engagement"
order: 5
featured: false
pillars:
  - "backend-data"
  - "cloud-devsecops"
  - "ai-systems"
  - "fullstack-frontend"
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
  - "LangGraph"
  - "OpenAI"
  - "AWS Bedrock"
  - "pgvector"
  - "AI Guardrails & Evals"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Query"
  - "AWS"
  - "Terraform"
  - "Docker"
  - "CI/CD"
  - "Playwright"
  - "Vitest"
  - "pytest"
  - "Contract Testing"
  - "RBAC & Security"
  - "Observability"
highlights:
  - label: "Modularity"
    value: "13 Schema-Isolated Modules"
  - label: "Contract Safety"
    value: "OpenAPI → TS + Schemathesis"
  - label: "Quality Gates"
    value: "Vitest · Playwright · pytest"
visibility: "anonymized"
---

## Executive Summary

**Compliance-First Applicant Tracking System** is a multi-tenant recruitment and registration-auditing platform for regulated care-staffing organizations. It unifies job posting, high-volume resume intake, AI-assisted rubric scoring and semantic talent-pool matching, PII-redacted phone-screen summarization, assessments, interview scheduling, public candidate registration-pack collection, document verification audits, and hiring handoff.

The platform pairs a **three-surface React 19 / TypeScript SPA** (recruiter/admin workspace, super-admin console, and public candidate portal) with a **13-module Python 3.12 FastAPI modular monolith** backed by 13 schema-isolated PostgreSQL + `pgvector` schemas, CI-enforced architecture and OpenAPI contract gates, and Terraform-provisioned AWS ECS Fargate infrastructure.

---

## Role & Team Context

Within an **8–10 member cross-functional Agile product team** organized around vertical feature slices, I served as **Full-Stack & AI Systems Engineer** with primary ownership of the **end-to-end AI orchestration stack** alongside cross-module backend, frontend, and contract-governance delivery:

- **AI Orchestration Stack Ownership:** Architected and built the dedicated `ai_orchestration` module—spanning provider-agnostic LLM adapters (OpenAI, Anthropic, AWS Bedrock), stateful LangGraph workflows, `pgvector` HNSW embedding persistence and hybrid semantic matching, PII-redacted phone-screen transcript summaries, strict Pydantic v2 structured outputs, offline evaluation datasets, and manual-review fallback paths.
- **Cross-Module Backend, Frontend & Contract Governance:** Contributed across vertical FastAPI modules (`domain` / `infrastructure` / `features` / `public_api`), helped lock `import-linter` boundaries and OpenAPI 3.1 → `openapi-typescript` + Schemathesis CI contract gates, and delivered feature-sliced React 19 workflows with virtualized candidate boards (`@tanstack/react-virtual`), tiered TanStack Query caching, WebSocket invalidation, and direct-to-S3 presigned compliance uploads.

---

## Problem & Constraints

Scaling a compliance-heavy care-staffing ATS across parallel feature teams surfaced four structural engineering constraints:

1. **Preventing Cross-Module Erosion Across 13 Domains:** With 13 business domains evolving concurrently in one repository, unchecked internal imports or shared database tables would quickly collapse the codebase into an untestable monolith.
2. **Eliminating Client/API Route & Payload Drift:** Rapid parallel delivery introduced an early route-parameter ambiguity between `/{screen_id}/phone-transcript` and `/applications/{application_id}/phone-transcript`—proving that manual PR review alone cannot keep TypeScript clients and FastAPI routers synchronized.
3. **High-Volume Candidate Boards & Sensitive Compliance Intake:** Care-staffing pipelines process large applicant pools alongside multi-document registration packs containing identity records, tax identifiers, regional address fields, and signed compliance artifacts that must not bottleneck API memory or browser rendering.
4. **Privacy-Safe, Auditable AI in Regulated Hiring:** Resume rubric scoring, semantic talent search, and phone-screen summarization had to redact PII before external LLM inference, preserve provider portability across regions, degrade safely on provider outages, and keep recruiters in explicit human-in-the-loop control.

---

## Architecture & Key Decisions

The frontend follows a **"thin routes, fat features"** React 19 architecture serving three lazy-loaded surfaces from a single immutable Nginx container promoted unchanged across `dev → QA → prod` via startup runtime environment injection. On the backend, 13 schema-isolated FastAPI modules run inside one ECS Fargate deployable provisioned via Terraform (VPC, RDS PostgreSQL + `pgvector`, ElastiCache Redis, S3, ECR, ALB, and Secrets Manager).

<figure data-diagram-title="Runtime Topology vs. Build-Time CI Contract Gates">
<svg viewBox="0 0 820 434" width="820" height="434" role="img" aria-label="Runtime topology of three React 19 surfaces, AWS ALB edge, 13-module FastAPI monolith, and data stores, visually separated from build-time CI contract gates including import-linter, openapi-typescript, and Schemathesis">
  <defs>
    <marker id="ats-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ats-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
    <marker id="ats-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="434" rx="12" fill="#0F172A" />

  <!-- Runtime Section Label -->
  <text x="24" y="22" fill="#94A3B8" font-size="9" font-weight="700">RUNTIME REQUEST &amp; DATA PATH (AWS ECS FARGATE)</text>

  <!-- Top Row: 3 React Surfaces -->
  <rect x="24" y="32" width="244" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="146" y="54" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Recruiter / Admin Surface</text>
  <text x="146" y="72" text-anchor="middle" fill="#94A3B8" font-size="9">Virtualized Boards · WS Invalidation</text>

  <rect x="288" y="32" width="244" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="410" y="54" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Super-Admin Console</text>
  <text x="410" y="72" text-anchor="middle" fill="#94A3B8" font-size="9">Tenant Provisioning · RBAC Policies</text>

  <rect x="552" y="32" width="244" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="674" y="54" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Public Candidate Portal</text>
  <text x="674" y="72" text-anchor="middle" fill="#94A3B8" font-size="9">Registration Packs · Direct-to-S3</text>

  <!-- Runtime Edge Band -->
  <line x1="146" y1="90" x2="146" y2="114" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />
  <line x1="410" y1="90" x2="410" y2="114" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />
  <line x1="674" y1="90" x2="674" y2="114" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />

  <rect x="24" y="120" width="772" height="38" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="410" y="143" text-anchor="middle" fill="#E0F2FE" font-size="10.5" font-weight="700">AWS ALB · Typed OpenAPI Client · In-Memory JWT + Rotating HttpOnly Cookies · RFC 7807 ProblemDetails</text>

  <line x1="410" y1="158" x2="410" y2="180" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />

  <!-- Modular Monolith Box -->
  <rect x="24" y="186" width="772" height="76" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="40" y="206" fill="#38BDF8" font-size="11" font-weight="700">Python 3.12 FastAPI — 13-Module Monolith (public_api Facades · Direct Depends() Handlers)</text>

  <rect x="38" y="216" width="174" height="34" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="125" y="237" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">domain · infrastructure</text>

  <rect x="224" y="216" width="174" height="34" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="311" y="237" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">features (Depends())</text>

  <rect x="410" y="216" width="184" height="34" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="502" y="237" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="600">ai_orchestration Module</text>

  <rect x="606" y="216" width="176" height="34" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="694" y="237" text-anchor="middle" fill="#FEF3C7" font-size="10" font-weight="600">tenacity · pybreaker · OTel</text>

  <!-- Data & Infrastructure Layer -->
  <line x1="160" y1="262" x2="160" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />
  <line x1="420" y1="262" x2="420" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />
  <line x1="670" y1="262" x2="670" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />

  <rect x="24" y="290" width="272" height="44" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4" />
  <text x="160" y="310" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">13 PostgreSQL + pgvector Schemas</text>
  <text x="160" y="325" text-anchor="middle" fill="#94A3B8" font-size="8.5">Per-Module DeclarativeBase &amp; Alembic</text>

  <rect x="314" y="290" width="212" height="44" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.4" />
  <text x="420" y="310" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Redis + Celery + DLQ</text>
  <text x="420" y="325" text-anchor="middle" fill="#94A3B8" font-size="8.5">Idempotency · max_retries=5 · Flower</text>

  <rect x="544" y="290" width="252" height="44" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.4" />
  <text x="670" y="310" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">S3 Vault &amp; Partner APIs</text>
  <text x="670" y="325" text-anchor="middle" fill="#94A3B8" font-size="8.5">Presigned Uploads · Payroll &amp; Assessments</text>

  <!-- Build-Time CI Governance (Separated from Runtime) -->
  <line x1="24" y1="352" x2="796" y2="352" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" />
  <rect x="24" y="364" width="772" height="54" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.4" stroke-dasharray="6 3" />
  <text x="410" y="384" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">BUILD-TIME CI GOVERNANCE (NON-RUNTIME PR GATES)</text>
  <text x="410" y="403" text-anchor="middle" fill="#A7F3D0" font-size="9">import-linter Contracts · OpenAPI 3.1 → openapi-typescript Codegen · Schemathesis Fuzzing · mypy --strict · gitleaks</text>
</svg>
<figcaption>Runtime AWS ECS Fargate topology across three lazy-loaded React 19 surfaces and 13 FastAPI modules, separated cleanly from build-time CI contract and architecture gates.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **Direct Async `Depends()` Handlers** | In-process mediator or command/event bus | Gives up bus indirection in exchange for traceable, strongly typed control flow and trivial dependency overrides in `pytest`, delegating auth, correlation IDs, and DB sessions to FastAPI dependencies and ASGI middleware. |
| **13 Module-Owned Schemas in One RDS Cluster** | 13 microservices or one shared ORM schema | Shares PostgreSQL compute/IO (deferring DB extraction until a hot module like `ai_orchestration` requires it), while keeping cross-stage hiring transactions simple and enforcing isolation via per-module `DeclarativeBase` registries, Alembic lineages, and CI `import-linter` rules. |
| **Uniform 4-Layer Modules (`domain`/`infrastructure`/`features`/`public_api`)** | Ad-hoc per-feature folder layouts | Introduces file ceremony (`router.py`, `handler.py`, `schemas.py`) across all 13 modules in exchange for predictable vertical-slice ownership across an 8–10 member team. |
| **In-Memory Access JWT + Rotating `HttpOnly` Refresh Cookies** | Storing JWTs in `localStorage` | Requires explicit reload-bootstrap and 401-retry coordination (`PersistSession` + `axios-auth-refresh`, covered by Vitest/Playwright auth suites), eliminating `localStorage` XSS token theft. |
| **Tiered Query Staleness (`15–30 min`) + WebSocket Invalidation** | Polling every board view or disabling client caching | Reduces API load by caching static reference data (`15–30 min staleTime`) while keeping virtualized cursor-paged candidate boards (`@tanstack/react-virtual`) fresh via targeted WebSocket invalidation—at the cost of disciplined cache-key contracts. |

---

## Contract Governance & Integration Resilience

- **Closing Route Drift with Automated Contracts:** Early in development, an ambiguity between `/{screen_id}/phone-transcript` and `/applications/{application_id}/phone-transcript` exposed the fragility of hand-maintained client paths. We standardized on the application-scoped route and locked FastAPI's OpenAPI 3.1 schema as the single contract source: `openapi-typescript` generates strongly typed frontend clients, **Schemathesis** fuzzes live endpoints against the schema in CI, and `import-linter` fails PRs on any internal cross-module import or `public_api` cycle.
- **Bounded Retries, Circuit Breakers & DLQ Replay:** API errors standardize on RFC 7807 `ProblemDetails` with `X-Correlation-ID` propagation, `structlog`, and OpenTelemetry tracing. Outbound calls to external payroll/onboarding partners, third-party assessment/reference providers, and LLM APIs share async `httpx` clients wrapped in `tenacity` bounded exponential-backoff retries and `pybreaker` circuit breakers. Async Celery base tasks enforce Redis/DB idempotency keys, `max_retries=5` with jitter, and a dead-letter queue (`dlq`) monitored in Flower with an operator replay path.

---

## Stateful LangGraph & pgvector AI Orchestration

All LLM workflows, embeddings, and evaluation harnesses live inside the isolated `ai_orchestration` module so probabilistic inference never couples into transactional ATS routes.

<figure data-diagram-title="Parallel LangGraph Scoring & pgvector HNSW Matching">
<svg viewBox="0 0 820 292" width="820" height="292" role="img" aria-label="PII-redacted LangGraph AI orchestration fanning out in parallel to structured Pydantic v2 rubric scoring and call summaries with human-in-the-loop approval, alongside pgvector HNSW embedding persistence and hybrid semantic talent-pool search">
  <defs>
    <marker id="ats-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ats-arrow-sky2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
    <marker id="ats-arrow-em2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="292" rx="12" fill="#0F172A" />

  <!-- Left Intake & PII Gate -->
  <rect x="18" y="106" width="132" height="72" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="84" y="132" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Resume / Call Hook</text>
  <text x="84" y="150" text-anchor="middle" fill="#94A3B8" font-size="9">Idempotent Celery</text>
  <text x="84" y="165" text-anchor="middle" fill="#64748B" font-size="8.5">max_retries=5 + DLQ</text>

  <line x1="150" y1="142" x2="176" y2="142" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <rect x="182" y="106" width="132" height="72" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="248" y="132" text-anchor="middle" fill="#FEF3C7" font-size="10.5" font-weight="700">PII Redaction Gate</text>
  <text x="248" y="150" text-anchor="middle" fill="#FCD34D" font-size="9">Strip Identity &amp;</text>
  <text x="248" y="165" text-anchor="middle" fill="#FCD34D" font-size="9">Tax Identifiers</text>

  <line x1="314" y1="142" x2="340" y2="142" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <!-- Center: LangGraph Orchestrator -->
  <rect x="346" y="96" width="174" height="92" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="433" y="122" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">LangGraph Workflow</text>
  <text x="433" y="140" text-anchor="middle" fill="#BAE6FD" font-size="9">Provider-Agnostic Adapter</text>
  <text x="433" y="156" text-anchor="middle" fill="#E0F2FE" font-size="8.5">OpenAI · Anthropic · Bedrock</text>
  <text x="433" y="173" text-anchor="middle" fill="#FCD34D" font-size="8.5">pybreaker + Manual Fallback</text>

  <!-- Parallel Fan-Out: Upper Branch (Structured Scoring & Summaries -> HITL) -->
  <path d="M 520 120 L 548 120 L 548 64 L 574 64" fill="none" stroke="#10B981" stroke-width="1.5" marker-end="url(#ats-arrow-em2)" />
  <rect x="580" y="24" width="222" height="82" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="691" y="47" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">Structured Pydantic v2 Output</text>
  <text x="691" y="64" text-anchor="middle" fill="#A7F3D0" font-size="9">Rubric Scores · Call Summaries</text>
  <text x="691" y="80" text-anchor="middle" fill="#ECFDF5" font-size="8.5">WS Push → Human-in-the-Loop</text>
  <text x="691" y="95" text-anchor="middle" fill="#A7F3D0" font-size="8.5">Offline Eval Benchmark Suites</text>

  <!-- Parallel Fan-Out: Lower Branch (pgvector HNSW Embedding & Hybrid Search) -->
  <path d="M 520 164 L 548 164 L 548 220 L 574 220" fill="none" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky2)" />
  <rect x="580" y="180" width="222" height="82" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="691" y="203" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">pgvector HNSW Index</text>
  <text x="691" y="220" text-anchor="middle" fill="#BAE6FD" font-size="9">Candidate &amp; Job Embeddings</text>
  <text x="691" y="236" text-anchor="middle" fill="#94A3B8" font-size="8.5">Hybrid Vector + SQL Compliance</text>
  <text x="691" y="251" text-anchor="middle" fill="#94A3B8" font-size="8.5">Talent-Pool Search &amp; Recall</text>
</svg>
<figcaption>Parallel ai_orchestration flows: PII-redacted LangGraph workflows produce validated Pydantic v2 rubric scores and call summaries for recruiter approval while persisting embeddings to pgvector HNSW for hybrid semantic + SQL compliance search.</figcaption>
</figure>

- **Provider-Agnostic Adapters & Graceful Degradation:** LangGraph workflows route through an internal adapter layer supporting OpenAI, Anthropic, and AWS Bedrock. When a provider times out or trips a `pybreaker` circuit breaker, jobs degrade cleanly to manual recruiter review rather than blocking candidate progression.
- **Parallel Scoring vs. Hybrid `pgvector` HNSW Matching:** Async intake jobs validate resume rubric scores and phone-screen summaries against strict Pydantic v2 schemas (benchmarked against offline eval datasets) and push updates over WebSockets for explicit recruiter approval, while simultaneously writing candidate and job embeddings into PostgreSQL `pgvector` HNSW indexes so talent-pool search blends semantic recall with transactional SQL compliance filters (certifications, availability, and role eligibility).

---

## Outcomes & Engineering Impact

- **Parallel Vertical-Slice Delivery:** 13 schema-isolated FastAPI modules and three lazy-loaded React 19 surfaces allowed an 8–10 member team to ship vertical features concurrently without cross-module coupling or schema collisions.
- **Automated Contract & Security Gates:** Turning architecture rules (`import-linter`), API contracts (`openapi-typescript` + Schemathesis), static checks (`mypy --strict`, `ruff`, `gitleaks`, `pip-audit`/`pnpm audit`), and multi-layer tests (`pytest` + Testcontainers, Vitest + RTL + MSW, Playwright) into automated PR gates eliminated recurring client/API route drift.
- **Hardened Compliance Intake & Auditable AI Workflows:** Direct-to-S3 presigned multipart uploads, in-memory JWTs with rotating `HttpOnly` refresh cookies, virtualized cursor-paged boards, and PII-redacted LangGraph + `pgvector` workflows delivered responsive recruiting UX inside strict care-sector compliance guardrails.

### Trade-Offs, Limitations & What I'd Do Differently

- **Shared RDS Scaling & Next-Horizon Isolation:** Running 13 schemas inside one RDS PostgreSQL cluster accelerated delivery, but high-concurrency reporting and strict regional data residency will eventually warrant RDS read replicas for analytics dashboards and PostgreSQL Row-Level Security (RLS) or per-region tenant sharding.
- **Zero-Downtime Rolling Deployments & Webhook Buffering:** Pair ECS Fargate rolling deployments with strict expand-and-contract Alembic migrations so schema changes never break active tasks, and place SQS/EventBridge buffers ahead of voice-transcript and intake webhook bursts rather than absorbing spikes directly into Celery/Redis.
- **Customer-Selectable Private-VPC Inference:** Extending the existing provider-agnostic adapter layer to support per-tenant AWS Bedrock / private-VPC endpoints would satisfy enterprise care providers with strict zero-egress inference policies without altering LangGraph workflow logic.
