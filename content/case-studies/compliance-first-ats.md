---
slug: "compliance-first-ats"
title: "Compliance-First Applicant Tracking System"
tagline: "13-module FastAPI monolith and React 19 SPA with CI-enforced architecture boundaries, OpenAPI codegen, and LangGraph + pgvector matching."
summary: "Built a compliance-first applicant tracking and registration-auditing platform across three frontend surfaces and 13 schema-isolated backend modules. Enforced module boundaries with import-linter, eliminated API drift via OpenAPI-to-TypeScript codegen and Schemathesis, and integrated PII-redacted LangGraph + pgvector candidate matching."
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

**Compliance-First Applicant Tracking System** is a multi-tenant recruitment and registration-auditing platform engineered for regulated care-staffing organizations. It unifies the entire hiring and compliance lifecycle—job posting, high-volume resume intake, AI-assisted rubric scoring and semantic talent-pool matching, AI-summarized phone screening, assessments, interview scheduling, public candidate registration-pack collection, document verification audits, and hiring handoff.

The platform pairs a **three-surface React 19 SPA** (recruiter/admin workspace, super-admin console, and public candidate portal) with a **13-module Python 3.12 FastAPI modular monolith**, backed by 13 schema-isolated PostgreSQL + `pgvector` schemas, CI-enforced architecture and OpenAPI contract gates, and Terraform-provisioned AWS ECS Fargate infrastructure.

| Dimension | Implementation Highlights |
| --- | --- |
| **Domain** | Care-Sector Staffing ATS, Compliance Registration-Pack Collection, Document Verification Audits, AI Candidate Matching & Screening |
| **Backend Core** | Python 3.12+, FastAPI, Pydantic v2, Async SQLAlchemy 2.0 (`asyncpg`), PostgreSQL + `pgvector` (13 module schemas), Alembic, `import-linter`, `mypy --strict`, `ruff` |
| **Frontend Surfaces** | React 19.1, TypeScript 5.9, Vite 7.1, React Router 7.9, TanStack Query 5.90, `@tanstack/react-virtual`, Zustand 5, Mantine 8.3, Zod 4, TipTap 3, React DnD, `openapi-typescript` |
| **AI Orchestration** | Dedicated `ai_orchestration` module: LangGraph workflows, provider-agnostic LLM adapters (OpenAI, Anthropic, AWS Bedrock), `pgvector` HNSW hybrid search, PII redaction, offline evals |
| **Resilience & Security** | Stage/group/section RBAC, `X-API-Key` M2M auth, in-memory JWT + rotating `HttpOnly` refresh cookies, RFC 7807 `ProblemDetails`, OpenTelemetry, `tenacity` + `pybreaker`, Celery DLQ, direct-to-S3 presigned uploads |
| **Cloud & Quality Gates** | Terraform (AWS VPC, RDS PostgreSQL + `pgvector`, ElastiCache Redis, S3, ECR, ALB, Secrets Manager, ECS Fargate), immutable containers, `pytest` + Testcontainers, Schemathesis, Vitest + RTL + MSW, Playwright, `gitleaks` |

---

## Role & Team Context

Within an **8–10 member cross-functional Agile product team** organized around vertical module and feature slices, I contributed as a **Full-Stack & AI Systems Engineer** focused on architectural governance, vertical-slice delivery, and automated quality gates:

- **Modular Backend & Contract Governance:** Engineered vertical FastAPI modules following the 4-layer `domain` / `infrastructure` / `features` / `public_api` convention, enforced cross-module boundaries with `import-linter`, and standardized OpenAPI 3.1 → `openapi-typescript` codegen and Schemathesis contract testing in CI.
- **High-Throughput Frontend Surfaces:** Delivered feature-sliced React 19 workflows with virtualized candidate boards, cursor-based pagination, tiered TanStack Query caching with WebSocket invalidation, and direct-to-S3 presigned compliance document uploads.
- **Stateful AI Orchestration:** Contributed to the `ai_orchestration` LangGraph + `pgvector` module covering structured Pydantic v2 rubric scoring, hybrid semantic candidate matching, PII-redacted phone-screen summaries, and human-in-the-loop recruiter approvals.

---

## Problem & Constraints

Scaling a compliance-heavy staffing ATS across parallel feature teams surfaced four structural engineering challenges:

1. **Preventing Cross-Module Coupling Across 13 Domains:** With 13 distinct business domains evolving concurrently in one repository, unchecked cross-module imports or shared database tables would quickly collapse the codebase into an untestable monolith.
2. **Eliminating Frontend/Backend Route & Payload Drift:** Rapid parallel development can silently introduce contract mismatches—exemplified early on by a phone-transcript path-parameter collision between client and API—requiring automated contract governance rather than manual review alone.
3. **Keeping Large Candidate Boards & Document Packs Responsive:** Care-staffing pipelines process high-volume applicant pools alongside multi-document registration packs containing sensitive identity, tax identifiers, regional address fields, and signed compliance records.
4. **Integrating Auditable AI Without Compromising Privacy:** Resume scoring, semantic talent search, and phone-screen summarization needed to accelerate recruiter throughput while redacting PII before external inference, maintaining provider portability, and keeping humans in control of hiring decisions.

---

## Architecture & Key Decisions

The frontend follows a **"thin routes, fat features"** React 19 architecture serving three lazy-loaded surfaces (Recruiter/Admin, Super-Admin, and Public Candidate) from a single immutable Nginx container promoted across `dev` → `QA` → `prod` via runtime environment injection.

- **Virtualized Boards & Tiered Caching:** High-volume candidate boards combine server-side cursor pagination with `@tanstack/react-virtual` list virtualization, paired with tiered TanStack Query staleness policies and native WebSocket invalidation backed by FastAPI WebSockets + Redis Pub/Sub.
- **Zero-Trust Auth & Direct-to-S3 Uploads:** Browser access tokens live strictly in-memory in Zustand (never `localStorage`) and pair with rotating `HttpOnly`/`Secure`/`SameSite=Lax` refresh cookies (`argon2-cffi` password hashing). Sensitive registration-pack uploads stream directly from the browser to Amazon S3 via presigned multipart URLs, keeping binary payloads off API memory.
- **Immutable AWS ECS Fargate Delivery:** Terraform provisions the full AWS topology—VPC, RDS PostgreSQL with `pgvector`, ElastiCache Redis, S3, ECR, ALB, AWS Secrets Manager, and ECS Fargate—while Bitbucket Pipelines runs `gitleaks`, `pip-audit`, and `pnpm audit` alongside test suites on every PR.

---

## Modular Monolith & Contract Governance

To give vertical feature teams independent velocity without premature microservice overhead, the FastAPI backend enforces strict structural and contract boundaries in CI.

<figure data-diagram-title="13-Module Monolith & Contract Pipeline">
<svg viewBox="0 0 820 356" width="820" height="356" role="img" aria-label="13-Module FastAPI Monolith and OpenAPI contract governance pipeline">
  <defs>
    <marker id="ats-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ats-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="356" rx="12" fill="#0F172A" />

  <!-- Top Row: 3 React Surfaces -->
  <rect x="24" y="20" width="244" height="62" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="146" y="44" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Recruiter / Admin Surface</text>
  <text x="146" y="62" text-anchor="middle" fill="#94A3B8" font-size="9">Virtualized Boards · WS Invalidation</text>

  <rect x="288" y="20" width="244" height="62" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="410" y="44" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Super-Admin Console</text>
  <text x="410" y="62" text-anchor="middle" fill="#94A3B8" font-size="9">Tenant Provisioning · RBAC Policies</text>

  <rect x="552" y="20" width="244" height="62" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="674" y="44" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Public Candidate Portal</text>
  <text x="674" y="62" text-anchor="middle" fill="#94A3B8" font-size="9">Registration Packs · Direct-to-S3</text>

  <!-- Contract Gate Band -->
  <line x1="146" y1="82" x2="146" y2="112" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />
  <line x1="410" y1="82" x2="410" y2="112" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />
  <line x1="674" y1="82" x2="674" y2="112" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#ats-arrow-sky)" />

  <rect x="24" y="118" width="772" height="44" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="410" y="145" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">CI Contract Gate: FastAPI OpenAPI 3.1 → openapi-typescript Codegen + Schemathesis Fuzzing + RFC 7807 ProblemDetails</text>

  <line x1="410" y1="162" x2="410" y2="188" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />

  <!-- Modular Monolith Box -->
  <rect x="24" y="194" width="772" height="78" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="40" y="214" fill="#38BDF8" font-size="11" font-weight="700">Python 3.12 FastAPI — 13-Module Monolith (import-linter CI Contracts · public_api Facades Only)</text>

  <rect x="38" y="224" width="174" height="36" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="125" y="246" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">domain · infrastructure</text>

  <rect x="224" y="224" width="174" height="36" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="311" y="246" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">features (Depends())</text>

  <rect x="410" y="224" width="184" height="36" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="502" y="246" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="600">ai_orchestration Module</text>

  <rect x="606" y="224" width="176" height="36" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="694" y="246" text-anchor="middle" fill="#FEF3C7" font-size="10" font-weight="600">tenacity · pybreaker · OTel</text>

  <!-- Data & Infrastructure Layer -->
  <line x1="160" y1="272" x2="160" y2="296" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />
  <line x1="410" y1="272" x2="410" y2="296" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />
  <line x1="660" y1="272" x2="660" y2="296" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-1)" />

  <rect x="24" y="302" width="272" height="40" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4" />
  <text x="160" y="326" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">13 PostgreSQL + pgvector Schemas (Alembic)</text>

  <rect x="314" y="302" width="212" height="40" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.4" />
  <text x="420" y="326" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Redis + Celery Workers + DLQ</text>

  <rect x="544" y="302" width="252" height="40" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.4" />
  <text x="670" y="326" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">S3 Vault · External Payroll &amp; Assessment APIs</text>
</svg>
<figcaption>Three lazy-loaded React 19 surfaces governed by an OpenAPI 3.1 + Schemathesis contract gate over 13 schema-isolated FastAPI modules.</figcaption>
</figure>

- **13 Schema-Isolated Business Modules:** Each business module follows an identical 4-layer structure (`domain`, `infrastructure`, `features`, `public_api`), owns its own PostgreSQL schema and Alembic migration lineage, and exposes cross-module capabilities strictly through `public_api`. CI runs `import-linter` contracts on every PR so internal cross-module imports fail the build immediately.
- **OpenAPI Codegen & Schemathesis Fuzzing:** After standardizing an early phone-transcript path-parameter collision, the team locked FastAPI's OpenAPI 3.1 schema as the single contract source: `openapi-typescript` generates strongly typed frontend clients while **Schemathesis** fuzzes live endpoints against the schema to catch response or status drift before merge.
- **Observability & Integration Resilience:** API errors follow RFC 7807 `ProblemDetails` with `X-Correlation-ID` propagation, `structlog` structured logs, and OpenTelemetry tracing. Outbound calls to external payroll/onboarding partners and third-party assessment/reference providers are wrapped with `httpx`, `tenacity` retries, and `pybreaker` circuit breakers, while async tasks enforce Celery idempotency and dead-letter queues (`dlq`) monitored via Flower.

---

## Stateful LangGraph & pgvector Pipeline

AI capabilities are encapsulated inside a dedicated `ai_orchestration` module so LLM orchestration, embeddings, and evaluation suites remain decoupled from core transactional ATS workflows.

<figure data-diagram-title="LangGraph & pgvector AI Orchestration">
<svg viewBox="0 0 820 258" width="820" height="258" role="img" aria-label="LangGraph and pgvector AI orchestration pipeline with PII redaction, hybrid search, structured Pydantic outputs, and human-in-the-loop approval">
  <defs>
    <marker id="ats-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="ats-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="258" rx="12" fill="#0F172A" />

  <!-- Top Row -->
  <rect x="18" y="28" width="136" height="66" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="86" y="54" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Resume / Transcript</text>
  <text x="86" y="72" text-anchor="middle" fill="#94A3B8" font-size="9">Async Celery Intake</text>

  <line x1="154" y1="61" x2="182" y2="61" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <rect x="188" y="28" width="144" height="66" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="260" y="54" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="700">PII Redaction Gate</text>
  <text x="260" y="72" text-anchor="middle" fill="#FCD34D" font-size="9">Strip Identity &amp; Tax IDs</text>

  <line x1="332" y1="61" x2="360" y2="61" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <rect x="366" y="24" width="218" height="74" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="475" y="48" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">LangGraph Workflow</text>
  <text x="475" y="65" text-anchor="middle" fill="#BAE6FD" font-size="9">Provider-Agnostic LLM Adapter</text>
  <text x="475" y="81" text-anchor="middle" fill="#E0F2FE" font-size="9">OpenAI · Anthropic · AWS Bedrock</text>

  <line x1="584" y1="61" x2="612" y2="61" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <rect x="618" y="28" width="184" height="66" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="710" y="54" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">pgvector HNSW Search</text>
  <text x="710" y="72" text-anchor="middle" fill="#94A3B8" font-size="9">Hybrid Semantic Talent Pool</text>

  <!-- Bottom Row -->
  <line x1="475" y1="98" x2="475" y2="162" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />
  <line x1="710" y1="94" x2="710" y2="132" stroke="#64748B" stroke-width="1.5" />
  <line x1="710" y1="132" x2="498" y2="132" stroke="#64748B" stroke-width="1.5" />
  <line x1="498" y1="132" x2="498" y2="162" stroke="#64748B" stroke-width="1.5" marker-end="url(#ats-arrow-2)" />

  <rect x="366" y="168" width="218" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="475" y="193" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Structured Pydantic v2 Output</text>
  <text x="475" y="211" text-anchor="middle" fill="#94A3B8" font-size="9">Rubric Scores · Call Summaries · Fallback</text>

  <line x1="366" y1="200" x2="338" y2="200" stroke="#10B981" stroke-width="1.5" marker-end="url(#ats-arrow-em)" />

  <rect x="96" y="168" width="236" height="64" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="214" y="193" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">Human-in-the-Loop Approval</text>
  <text x="214" y="211" text-anchor="middle" fill="#A7F3D0" font-size="9">Recruiter Review · Offline Eval Datasets</text>
</svg>
<figcaption>PII-redacted LangGraph and pgvector HNSW workflow producing validated Pydantic v2 rubric scores and transcripts for recruiter approval.</figcaption>
</figure>

- **Provider-Agnostic LLM Adapters:** LangGraph workflows route through an internal adapter layer supporting OpenAI, Anthropic, and AWS Bedrock, allowing model upgrades or regional compliance routing without rewriting domain workflows.
- **Hybrid `pgvector` HNSW Semantic Matching:** Candidate profiles and job rubrics index into PostgreSQL `pgvector` HNSW indexes, blending semantic similarity with structured compliance filters (certifications, availability, and role eligibility) inside the same transactional database.
- **Structured Outputs, Evals & Graceful Fallback:** Resume rubric scoring and PII-redacted phone-screen transcript summaries validate against strict Pydantic v2 schemas, benchmark against offline evaluation datasets, fall back gracefully to manual workflows on provider degradation, and always require explicit human-in-the-loop recruiter approval.

---

## Outcomes & Engineering Impact

- **Independent Vertical-Slice Velocity:** 13 schema-isolated FastAPI modules and three lazy-loaded React 19 surfaces enabled an 8–10 member team to ship features in parallel without cross-module coupling or schema collisions.
- **Zero-Drift API & Security Posture:** Combining `import-linter`, `mypy --strict`, `ruff`, `openapi-typescript`, Schemathesis, `pytest` + Testcontainers (PostgreSQL & Redis), Vitest + RTL + MSW, Playwright E2E, and `gitleaks` turned architecture boundaries and API contracts into automated PR gates.
- **Production-Ready Compliance & AI Ergonomics:** Direct-to-S3 presigned uploads, in-memory access tokens with rotating `HttpOnly` refresh cookies, virtualized cursor-paged boards, and PII-redacted LangGraph + `pgvector` workflows delivered responsive recruiting UX inside strict care-sector compliance guardrails.
