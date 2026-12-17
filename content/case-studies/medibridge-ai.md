---
slug: "medibridge-ai"
title: "MediBridge AI"
tagline: "Clinical-safe doctor discovery, PostGIS healthcare catalog stewardship, and supply-chain-hardened AWS delivery inside an 832 MB budget."
summary: "Solo-engineered healthcare navigation and catalog stewardship platform for Sri Lanka—enforcing a deterministic non-LLM Safety Gate, 5 import-linter-isolated backend modules, 183 automated tests (≥90% safety-domain branch coverage), and Sigstore-attested AWS delivery."
domain: "Healthcare AI & Clinical Safety"
role: "Senior Full-Stack Engineer & System Architect"
teamContext: "Solo Engineer (Architecture, Clinical Safety, Backend, Frontend & AWS DevSecOps)"
timeframe: "2026"
order: 1
featured: true
pillars:
  - "ai-systems"
  - "backend-data"
  - "fullstack-frontend"
  - "cloud-devsecops"
skills:
  - "LangGraph"
  - "OpenAI"
  - "AI Guardrails & Evals"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Router"
  - "TanStack Query"
  - "Tailwind CSS"
  - "Python"
  - "FastAPI"
  - "Modular Monolith"
  - "PostgreSQL"
  - "PostGIS"
  - "pgvector"
  - "Redis"
  - "Celery"
  - "AWS"
  - "Docker"
  - "CI/CD"
  - "pytest"
  - "Vitest"
  - "Playwright"
  - "RBAC & Security"
  - "Clean Architecture"
highlights:
  - label: "Clinical Safety Gate"
    value: "Deterministic non-LLM · ≥90% branch cov"
  - label: "Supply-Chain & Quality"
    value: "Sigstore SBOM · 183 tests · 8 lint rules"
  - label: "Production Footprint"
    value: "5-module monolith in 832 MB (t3.micro)"
visibility: "open-source"
liveUrl: "https://dev.medibridge-ai.orynlabs.site/landing-page"
liveUrlLabel: "Live Dev Environment"
repoUrl: "https://github.com/janaka4345/medibridge-ai"
---

## Executive Summary

**MediBridge AI** is a healthcare navigation and catalog stewardship platform built for Sri Lanka. Across five bounded backend modules and three deployable apps (`apps/api`, `apps/web`, `apps/crawler`), v1 guides patients from ordinary-language health concerns to a transparent, provenance-backed shortlist of relevant medical specialists and published hospital channeling schedules—**without crossing into automated medical diagnosis**.

The core engineering challenge was combining fail-closed clinical safety with legal data stewardship and cryptographic supply-chain security inside a strict AWS Free-Tier compute budget (`t3.micro` 1 GB RAM + `db.t4g.micro` RDS PostgreSQL 18.7).

---

## Role & Team Context

I architected and delivered MediBridge AI end-to-end as **Solo Engineer & System Architect**:

- **Domain Modeling & Clinical Oversight:** Defined the ubiquitous glossary separating *Specialty Navigation* from diagnosis, *Published Schedules* from live bookings, and *Verified Profiles* from `unverified_sourced` entries.
- **Backend & AI Systems:** Built the 5-module FastAPI Modular Monolith (`identity`, `safety`, `catalog`, `ingestion`, `discovery`), dual-pass deterministic Safety Gate DSL, explicit 10-node LangGraph `StateGraph`, and isolated Celery/Scrapy ingestion worker.
- **Frontend & Streaming UX:** Built the React 19 / Vite 8 consultation workspace (with a custom Zod v4 SSE parser for the AI SDK v1 `data-*` wire protocol), Catalog Administrator review workbench, and Clinical Reviewer ruleset workbench.
- **DevSecOps & AWS Delivery:** Engineered the 40-char SHA-pinned GitHub Actions pipeline, Sigstore keyless attestation + SPDX SBOM gate, 3-layer hardened Docker Compose stack, and zero-SSH GitHub OIDC → AWS SSM deployment in `ap-southeast-2`.

---

## Problem & Constraints

Three hard constraints drove the design:

1. **The Symptom-to-Specialty Gap:** Patients describing everyday concerns (e.g., *"persistent dizziness and ringing in my left ear for two weeks"*) often do not know whether to channel an ENT Surgeon, a Neurologist, or a General Physician. Generic chatbots invent doctor names, fabricate clinic times, or drift into unsafe diagnostic advice.
2. **Legally Constrained Data Ecosystem:** Primary-source reconnaissance showed that most private hospitals embed **Doc990** iframes or link to **eChannelling** (both prohibit automated scraping in their ToS), while the **Sri Lanka Medical Council (SLMC)** register forbids bulk scraping beyond individual lookups and hospital pages rarely publish SLMC numbers.
3. **Hard Cost & Security Envelope:** The live `dev` environment needed cryptographic supply-chain verification, auto-HTTPS, PostGIS + pgvector parity, and zero-SSH deployment while staying inside Free-Tier EC2 (`t3.micro`, 1 GB RAM) and RDS PostgreSQL 18.7.

### Ubiquitous Domain Language

- **Specialty Navigation** *(never "diagnosis" or "symptom checker")*: Non-diagnostic suggestion of relevant specialties backed by clinician-reviewed mappings, always surfacing uncertainty and a General Physician (`general_medicine`) fallback.
- **Published Schedule** *(never "live slot" or "bookable appointment")*: A channeling day/time/hospital entry observed from an approved source with explicit provenance and freshness metadata.
- **Safety Gate** *(never "AI triage" or "LLM safety filter")*: A deterministic, non-LLM check against clinician-governed red-flag rules that fails closed on emergencies.

---

## Architecture & Key Decisions

MediBridge AI ships as a monorepo with three apps (`apps/api`, `apps/web`, `apps/crawler`), `e2e`, and `infra`. The backend is a **5-module Modular Monolith** organized around inward-pointing Clean Architecture (`domain` → `application` → `infrastructure` → `presentation`), with cross-module imports mechanically restricted to `interface.py` facades via **8 `import-linter` contracts** (5 horizontal encapsulation + 3 vertical dependency inversion).

<figure data-diagram-title="Modular Monolith & Bounded Modules Topology">
<svg viewBox="0 0 820 380" width="820" height="380" role="img" aria-label="MediBridge AI v1 5-module Modular Monolith, isolated Celery/Scrapy crawler, PostgreSQL 18, Redis 8, Clerk Auth, and planned v2 extension seams">
  <defs>
    <marker id="mb-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="380" rx="12" fill="#0F172A" />

  <!-- Top Row: Clients & Edge -->
  <rect x="24" y="20" width="200" height="54" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="124" y="43" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Patient / Admin / Clinician</text>
  <text x="124" y="61" text-anchor="middle" fill="#94A3B8" font-size="10">HTTPS / TLS Browser</text>

  <line x1="224" y1="47" x2="262" y2="47" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <rect x="268" y="20" width="200" height="54" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="368" y="43" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="700">Caddy Edge Proxy</text>
  <text x="368" y="61" text-anchor="middle" fill="#BAE6FD" font-size="10">Auto-HTTPS · HSTS · /api/*</text>

  <line x1="468" y1="47" x2="506" y2="47" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <rect x="512" y="20" width="284" height="54" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="654" y="43" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">apps/web (React 19 + Vite 8)</text>
  <text x="654" y="61" text-anchor="middle" fill="#94A3B8" font-size="10">Zod SSE Parser · Unprivileged Nginx</text>

  <!-- Edge to Core API -->
  <line x1="368" y1="74" x2="368" y2="108" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <!-- Core API Box (5 Shipped Modules) -->
  <rect x="24" y="114" width="548" height="148" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="40" y="135" fill="#38BDF8" font-size="11" font-weight="700">apps/api — 5-Module FastAPI Monolith (8 import-linter contracts · interface.py)</text>

  <rect x="38" y="148" width="122" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="99" y="167" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">identity</text>
  <text x="99" y="182" text-anchor="middle" fill="#94A3B8" font-size="9">Clerk JWKS · RBAC</text>

  <rect x="170" y="148" width="122" height="44" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="231" y="167" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">safety</text>
  <text x="231" y="182" text-anchor="middle" fill="#A7F3D0" font-size="9">Dual-Pass DSL · PII</text>

  <rect x="302" y="148" width="122" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="363" y="167" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">catalog</text>
  <text x="363" y="182" text-anchor="middle" fill="#94A3B8" font-size="9">PostGIS · Schedules</text>

  <rect x="434" y="148" width="124" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="496" y="167" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">ingestion</text>
  <text x="496" y="182" text-anchor="middle" fill="#94A3B8" font-size="9">Crawl Runs · Diffs</text>

  <rect x="38" y="204" width="254" height="44" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="165" y="223" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">discovery (Shipped v1 · Pillar A)</text>
  <text x="165" y="238" text-anchor="middle" fill="#BAE6FD" font-size="9">10-Node LangGraph · AI SDK v1 Wire SSE</text>

  <rect x="304" y="204" width="254" height="44" rx="6" fill="#1E293B" stroke="#475569" stroke-dasharray="4 3" />
  <text x="431" y="223" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-weight="600">Planned v2 Seams (Not Shipped)</text>
  <text x="431" y="238" text-anchor="middle" fill="#64748B" font-size="8.5">records · imaging · mcp-server via interface.py</text>

  <!-- Peer Service (Right Column) -->
  <rect x="600" y="138" width="196" height="96" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.4" />
  <text x="698" y="166" text-anchor="middle" fill="#FEF3C7" font-size="11.5" font-weight="600">apps/crawler (Isolated)</text>
  <text x="698" y="185" text-anchor="middle" fill="#94A3B8" font-size="10">Celery + Scrapy Subprocess</text>
  <text x="698" y="202" text-anchor="middle" fill="#94A3B8" font-size="9">--concurrency=1 · max-tasks=1</text>
  <text x="698" y="219" text-anchor="middle" fill="#FCD34D" font-size="9">crawler_writer DB Role Only</text>

  <line x1="572" y1="186" x2="596" y2="186" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <!-- Bottom Row: Data & External Services -->
  <rect x="24" y="294" width="230" height="64" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="139" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">PostgreSQL 18 (AWS RDS)</text>
  <text x="139" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">PostGIS 3 · pg_trgm · pgvector</text>

  <rect x="272" y="294" width="160" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="352" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Redis 8</text>
  <text x="352" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">Broker · Rate Limits</text>

  <rect x="450" y="294" width="164" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="532" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">OpenAI + LangSmith</text>
  <text x="532" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">Redacted Traces · Evals</text>

  <rect x="632" y="294" width="164" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="714" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Clerk Auth</text>
  <text x="714" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">RS256 JWKS · Svix Hooks</text>

  <!-- Vertical Connectors to Data Layer -->
  <line x1="139" y1="262" x2="139" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="352" y1="262" x2="352" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="532" y1="262" x2="532" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="698" y1="234" x2="698" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
</svg>
<figcaption>Shipped v1 topology: 5-module FastAPI Modular Monolith (apps/api), isolated Celery/Scrapy crawler (apps/crawler), React 19 SPA (apps/web), PostgreSQL 18, Redis 8, and Clerk Auth—with dashed v2 extension seams reserved for future pillars.</figcaption>
</figure>

### Key Architectural Trade-Offs (ADRs 0001–0006)

| Decision (ADR) | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **5-module monolith + isolated `apps/crawler` + 8 `import-linter` contracts** (`ADR-0001`) | Day-one microservices; in-process Scrapy | Isolated Scrapy's Twisted reactor from FastAPI's `asyncio` loop without distributed service overhead; accepted `interface.py` facade boilerplate and per-module admin routes. |
| **Clerk RS256 JWKS + Postgres sole RBAC + 24h server-side guest sessions** (`ADR-0002`) | Roles in Clerk `publicMetadata`; `sessionStorage`-only guests | Accepted an indexed Postgres role lookup per request to enforce dual-control (`approved_by != created_by`), instant Svix revocation, and atomic opt-in guest transfer. |
| **Dual-pass deterministic non-LLM Safety Gate (typed JSON DSL)** (`ADR-0003`) | LLM-only safety classifier | Accepted clinician-maintained ruleset authoring in exchange for fail-closed, prompt-injection-proof emergency interception. |
| **PostgreSQL 18 (`PostGIS 3` + `pg_trgm` + `pgvector`) + decoupled schedules + `crawler_writer`** (`ADR-0004`) | Combined doctor/schedule table; hiding unverified doctors | Matches Sri Lankan hospital pages, prevents an empty v1 catalog via transparent `unverified_sourced` badging, and confines crawler blast radius to `ingestion` tables. |
| **Explicit 10-node `StateGraph` + `data-*` SSE cards + buffered prose scan** (`ADR-0005`) | Autonomous tool-calling agent; unbuffered token streaming with `reset-step` | Accepted ~1s prose buffering so banned diagnostic phrasing never flashes on screen before retraction, while structured `data-*` cards stream progressively. |
| **GHCR `@sha256:` + Sigstore/SBOM + Free-Tier EC2/RDS + Caddy + OIDC/SSM** (`ADR-0006`) | ECS Fargate + ALB + NAT + ElastiCache (~USD 70–110/mo) | Accepted single-host `dev` topology and manual bootstrap to keep monthly spend near zero while preserving full supply-chain attestation and zero-SSH deploys. |

---

## Deterministic Clinical Safety & LangGraph Pipeline

Instead of an autonomous tool-calling loop, `discovery` executes an explicit 10-node **LangGraph `StateGraph`** (`pass1_safety_gate`, `intake_extract`, `pass2_safety_gate`, `clarify`, `specialty_navigation`, `catalog_search`, `response_synthesis`, `prose_guardrail`, `emergency_response`, `degraded_response`).

<figure data-diagram-title="Dual-Pass Safety Gate & LangGraph StateGraph">
<svg viewBox="0 0 820 270" width="820" height="270" role="img" aria-label="MediBridge AI deterministic dual-pass safety gate and primary LangGraph StateGraph pipeline">
  <defs>
    <marker id="mb-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="mb-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F87171" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="270" rx="12" fill="#0F172A" />

  <!-- Row 1: Main Pipeline -->
  <rect x="18" y="34" width="110" height="58" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="73" y="59" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Patient Turn</text>
  <text x="73" y="75" text-anchor="middle" fill="#94A3B8" font-size="9">Chat or Card Edit</text>

  <line x1="128" y1="63" x2="154" y2="63" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="160" y="28" width="136" height="70" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="228" y="52" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">pass1_safety_gate</text>
  <text x="228" y="68" text-anchor="middle" fill="#A7F3D0" font-size="9">Pre-LLM Lexical</text>
  <text x="228" y="82" text-anchor="middle" fill="#A7F3D0" font-size="9">Negation-Aware</text>

  <line x1="296" y1="63" x2="322" y2="63" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="328" y="34" width="130" height="58" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="393" y="58" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">intake_extract</text>
  <text x="393" y="74" text-anchor="middle" fill="#94A3B8" font-size="9">LLM JSON · 10s / 600t</text>

  <line x1="458" y1="63" x2="484" y2="63" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="490" y="28" width="144" height="70" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="562" y="52" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">pass2_safety_gate</text>
  <text x="562" y="68" text-anchor="middle" fill="#A7F3D0" font-size="9">Typed JSON Predicate</text>
  <text x="562" y="82" text-anchor="middle" fill="#A7F3D0" font-size="9">DSL (Zero eval/regex)</text>

  <line x1="634" y1="63" x2="660" y2="63" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="666" y="34" width="136" height="58" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="734" y="58" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">specialty_nav</text>
  <text x="734" y="74" text-anchor="middle" fill="#BAE6FD" font-size="9">Rule Map + LLM Rank</text>

  <!-- Emergency Hard Stop Branch -->
  <line x1="228" y1="98" x2="228" y2="178" stroke="#F87171" stroke-width="1.5" marker-end="url(#mb-arrow-red)" />
  <line x1="562" y1="98" x2="562" y2="132" stroke="#F87171" stroke-width="1.5" />
  <line x1="562" y1="132" x2="250" y2="132" stroke="#F87171" stroke-width="1.5" />
  <line x1="250" y1="132" x2="250" y2="178" stroke="#F87171" stroke-width="1.5" marker-end="url(#mb-arrow-red)" />

  <rect x="112" y="184" width="236" height="62" rx="8" fill="#450A0A" stroke="#F87171" stroke-width="1.5" />
  <text x="230" y="209" text-anchor="middle" fill="#FEE2E2" font-size="11" font-weight="700">1990 Suwa Seriya / ETU Hard Stop</text>
  <text x="230" y="227" text-anchor="middle" fill="#FCA5A5" font-size="10">Deterministic Emergency Copy · Zero LLM Override</text>

  <!-- Row 2: Search -> Synthesis -> Guardrail -> Stream -->
  <line x1="734" y1="92" x2="734" y2="178" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="666" y="184" width="136" height="62" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="734" y="209" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">catalog_search</text>
  <text x="734" y="227" text-anchor="middle" fill="#94A3B8" font-size="9">PostGIS · DB-ID Hydrate</text>

  <line x1="666" y1="215" x2="640" y2="215" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="504" y="184" width="130" height="62" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="569" y="209" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">prose_guardrail</text>
  <text x="569" y="227" text-anchor="middle" fill="#94A3B8" font-size="9">Policy Scan · Max 1 Retry</text>

  <line x1="504" y1="215" x2="478" y2="215" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-2)" />

  <rect x="366" y="184" width="106" height="62" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="419" y="209" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">AI SDK v1 SSE</text>
  <text x="419" y="227" text-anchor="middle" fill="#BAE6FD" font-size="9">6 data-* Parts</text>
</svg>
<figcaption>Primary safety and grounding path of the 10-node LangGraph StateGraph (clarify, response_synthesis, and degraded_response branches omitted for readability).</figcaption>
</figure>

- **Fail-Closed Dual-Pass Safety Gate:** Pass 1 runs a negation-aware lexical screen before any LLM token is spent. Pass 2 evaluates normalized intake against a typed JSON predicate DSL (`all_of`, `any_of`, `not`—zero `eval()`, zero user regex). Emergency matches hard-stop to `1990` Suwa Seriya / nearest ETU with zero LLM override path.
- **Zero-Hallucination DB-ID Hydration:** `catalog_search` returns canonical `doctor_id` and `schedule_id` rows from PostgreSQL; UI cards hydrate directly from database DTOs rather than LLM prose.
- **Custom Zod v4 Wire Parser & Buffered Prose:** Rather than pulling in `@ai-sdk/react`, `apps/web/src/features/discovery/sse.ts` implements a custom Zod v4-validated parser (`sseFrameSchema`) speaking the AI SDK v1 `data-*` SSE wire protocol (`data-status`, `data-safety`, `data-intake`, `data-specialties`, `data-shortlist`, `data-degraded`, `text-start/delta/end`). Structured cards render immediately while prose buffers ~1s until `prose_guardrail` approves it (max 1 retry → templated fallback).
- **Operational Bounds & Offline Evals:** Enforces per-node timeouts and token caps, a 30s wall-clock and 4-LLM-call ceiling, Redis 8 rate limits, PII-redacted LangSmith traces, and deterministic evals against `discovery_golden.json` using `FakeModelProvider`.

---

## Geospatial Catalog, Ingestion Isolation & Hardened AWS Delivery

- **PostgreSQL 18 Data Plane & Freshness Policy:** Combines `PostGIS 3` proximity search (`GEOGRAPHY(Point, 4326)`), `pg_trgm` fuzzy deduplication, and `pgvector` matching RDS PostgreSQL 18.7. `doctor_hospitals` is decoupled from `published_schedules` so affiliations stay visible while schedules age out (30-day *"May be outdated"* badge, 90-day auto-hide, PDPA tombstone hashing on opt-out).
- **Least-Privilege Crawler Isolation:** `apps/crawler` runs as a Celery worker spawning a Scrapy subprocess per crawl (`--concurrency=1 --max-tasks-per-child=1`) under database role `crawler_writer`, with privileges restricted strictly to `ingestion` staging tables (`crawl_runs`, `staged_items`) and zero privileges on live `catalog` tables. Offline spider tests enforce `pytest --disable-socket`.
- **Designed v2 Extension Seams:** v1 intentionally ships Pillar A (5 modules across 3 apps). Because cross-module calls go exclusively through `interface.py` facades, future v2 pillars (`records`, `imaging`, and a peer `apps/mcp-server`) can plug in without refactoring v1 modules.

<figure data-diagram-title="Supply-Chain-Hardened CI/CD & AWS SSM Delivery">
<svg viewBox="0 0 820 220" width="820" height="220" role="img" aria-label="MediBridge AI supply-chain-hardened CI/CD pipeline with Sigstore attestation and AWS SSM deployment">
  <defs>
    <marker id="mb-arrow-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="220" rx="12" fill="#0F172A" />

  <rect x="20" y="34" width="142" height="62" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="91" y="59" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">PR Quality Gates</text>
  <text x="91" y="76" text-anchor="middle" fill="#94A3B8" font-size="9">ruff · pyright · 8 contracts</text>

  <line x1="162" y1="65" x2="188" y2="65" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-3)" />

  <rect x="194" y="34" width="148" height="62" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="268" y="59" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">GHCR @sha256:</text>
  <text x="268" y="76" text-anchor="middle" fill="#BAE6FD" font-size="9">Immutable api/web/crawler</text>

  <line x1="342" y1="65" x2="368" y2="65" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-3)" />

  <rect x="374" y="34" width="154" height="62" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="451" y="59" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">Sigstore + Grype</text>
  <text x="451" y="76" text-anchor="middle" fill="#A7F3D0" font-size="9">SPDX SBOM · E2E --no-build</text>

  <line x1="528" y1="65" x2="554" y2="65" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-3)" />

  <rect x="560" y="34" width="240" height="62" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="680" y="59" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">GitHub OIDC → AWS SSM</text>
  <text x="680" y="76" text-anchor="middle" fill="#94A3B8" font-size="9">gh attestation verify · Zero SSH Port 22</text>

  <!-- Bottom Row: Runtime Swap -->
  <line x1="680" y1="96" x2="680" y2="128" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-3)" />

  <rect x="498" y="134" width="302" height="60" rx="8" fill="#111827" stroke="#334155" stroke-width="1.5" />
  <text x="649" y="158" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Pre-Swap Alembic → Compose Up (832 MB)</text>
  <text x="649" y="176" text-anchor="middle" fill="#94A3B8" font-size="9">Read-Only FS · tmpfs Secrets · Caddy Auto-HTTPS</text>

  <line x1="498" y1="164" x2="466" y2="164" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-3)" />

  <rect x="194" y="134" width="266" height="60" rx="8" fill="#1E293B" stroke="#10B981" stroke-width="1.2" />
  <text x="327" y="158" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">Post-Deploy Playwright @smoke</text>
  <text x="327" y="176" text-anchor="middle" fill="#94A3B8" font-size="9">Live HTTPS Verification → Tag deployed-dev</text>
</svg>
<figcaption>40-char SHA-pinned CI/CD pipeline with immutable GHCR digests, keyless Sigstore verification, and zero-SSH AWS SSM deployment.</figcaption>
</figure>

---

## Outcomes & Engineering Impact

- **183 Automated Tests & `≥90%` Safety-Domain Branch Coverage:** CI runs 94 API `pytest` tests, 26 crawler `pytest --disable-socket` tests, 49 web `Vitest` tests, and 14 Playwright E2E tests, enforcing a hard `≥90%` branch coverage gate on `app.modules.safety.domain`.
- **832 MB Container Memory Budget (~USD 70–110/mo Saved vs. ECS/ALB/NAT):** Sized all 5 containers (`api` 320 MB + `crawler` 256 MB + `redis` 96 MB + `edge` Caddy 96 MB + `web` 64 MB) on Free-Tier `t3.micro` + private `db.t4g.micro` RDS PostgreSQL 18.7 (`ap-southeast-2`, \$5/mo cost budget, \$1 zero-spend alert). Replacing a dedicated Celery Beat container with a `pg_try_advisory_lock`-guarded `asyncio` purge loop in FastAPI's `lifespan` freed ~200 MB idle RAM, while secrets materialize atomically into RAM-backed `tmpfs` (`/run/medibridge/dev.env`, `0600`).
- **Cryptographic Supply-Chain & Architectural Enforcement:** All 5 modules stay decoupled via 8 `import-linter` contracts on every PR, while `dev` deploys verify keyless Sigstore provenance via `gh attestation verify` against exact GHCR `@sha256:` digests, run pre-swap Alembic migrations, and complete post-deploy Playwright `@smoke` checks over live HTTPS.

### Trade-Offs, Limitations & What I'd Do Differently

- **Single-Host Dev Topology & Bootstrap Drift:** Manual AWS provisioning (`infra/bootstrap/README.md`) on a single `t3.micro` and single-AZ RDS keeps `dev` costs near zero, but production clinical traffic requires Terraform IaC and multi-AZ ECS/RDS. Additionally, `ADR-0006` still references the initial `ap-southeast-1` / \$20 budget draft rather than the provisioned `ap-southeast-2` / \$5 budget.
- **Unshipped v2 Pillars:** Pillars B (`records`), C (`imaging`), and D (`apps/mcp-server`) are architectural seams only—nothing for Pinecone, S3 document vaults, or FastMCP is implemented in v1.
- **Clinical Ruleset Governance in Dev:** `seed_full` seeds a development ruleset (`ruleset_v0_1_0_dev.json`) under `dev_allow_draft`; live clinical deployment requires clinician dual-control sign-off (`approved_by != created_by`) with `dev_allow_draft` blocked at startup outside `local`/`dev`.
- **Eval CI Exit-Code Safeguard:** `.github/workflows/ci.yml` currently exits `0` when `pytest -m eval` returns exit code `5` (zero tests collected)—a transitional guard that should be tightened to fail closed so eval regressions cannot silently pass.
