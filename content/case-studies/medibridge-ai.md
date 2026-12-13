---
slug: "medibridge-ai"
title: "MediBridge AI"
tagline: "Clinical-safe doctor discovery, geospatial healthcare catalog stewardship, and multi-pillar AI platform engineered inside an 832 MB AWS budget."
summary: "A full-stack healthcare navigation and catalog stewardship platform built for Sri Lanka that guides patients from everyday health concerns to provenance-backed specialist shortlists and published hospital schedules—enforcing a deterministic non-LLM Safety Gate, 8 import-linter architecture contracts, and Sigstore-attested AWS delivery."
domain: "Healthcare AI & Clinical Safety"
role: "Senior Full-Stack Engineer & System Architect"
teamContext: "Solo Engineer (End-to-End Architecture, AI Safety, Backend, Frontend & AWS DevSecOps)"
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
  - "Vercel AI SDK"
  - "AI Guardrails & Evals"
  - "Pinecone"
  - "MCP"
  - "React"
  - "TypeScript"
  - "FastAPI"
  - "Modular Monolith"
  - "PostgreSQL"
  - "PostGIS"
  - "pgvector"
  - "Redis"
  - "Celery"
  - "AWS"
  - "Docker"
  - "Clean Architecture"
highlights:
  - label: "Architecture"
    value: "8 import-linter contracts"
  - label: "Cloud Budget"
    value: "832 MB on AWS t3.micro"
  - label: "Clinical Safety"
    value: "Dual-pass non-LLM gate"
visibility: "open-source"
liveUrl: "https://dev.medibridge-ai.orynlabs.site"
liveUrlLabel: "Live Dev Environment"
repoUrl: "https://github.com/janaka4345/medibridge-ai"
---

## Executive Summary

**MediBridge AI** is a full-stack, multi-pillar healthcare navigation and catalog stewardship platform built for Sri Lanka. It helps patients move from ordinary-language health concerns to a transparent, provenance-backed shortlist of relevant medical specialists and published hospital channeling schedules — **without ever crossing into automated medical diagnosis**.

| Dimension | Implementation Highlights |
| --- | --- |
| **Domain** | Conversational Doctor Discovery, Clinical Safety Oversight, Geospatial Healthcare Catalog, Longitudinal Records RAG, Constrained Image Intake, External MCP Exposure |
| **Architecture** | Monorepo Modular Monolith with inward-pointing Clean Architecture (`import-linter` enforced), isolated Scrapy/Celery ingestion worker, and peer FastMCP server |
| **Backend & AI** | Python 3.11, FastAPI, SQLAlchemy 2 (Async), Alembic, LangGraph (`StateGraph` + `AsyncPostgresSaver`), OpenAI, LangSmith, Pinecone Cloud, Scrapy, Celery, FastMCP |
| **Frontend** | React 19, TypeScript, Vite 8 + React Compiler, TanStack Router & Query, Tailwind CSS v4, shadcn/ui, Zod v4, Vercel AI SDK v1 (`data-*` SSE) |
| **Data & Auth** | PostgreSQL 18 (`PostGIS 3`, `pg_trgm`, `pgvector`), Redis 7, Amazon S3, Clerk (RS256 JWKS auth) + PostgreSQL sole RBAC source of truth |
| **DevSecOps & Cloud** | GitHub Actions (40-char SHA-pinned), GHCR immutable `@sha256:` digests, Sigstore keyless provenance + SPDX SBOM, Grype SARIF, Playwright E2E, AWS `ap-southeast-2` (EC2 + RDS PG18 + SSM + GitHub OIDC + Caddy Auto-HTTPS) |

---

## Role & Team Context

I architected and delivered MediBridge AI end-to-end as **Senior Full-Stack Engineer & System Architect**, owning:

- **Domain Modeling & Clinical Oversight:** Defined the ubiquitous domain glossary separating *Specialty Navigation* from diagnosis, *Published Schedules* from live bookings, and *Verified Profiles* from `unverified_sourced` entries.
- **Backend & AI Systems:** Designed the 7-module FastAPI Modular Monolith, the dual-pass deterministic Safety Gate DSL, the explicit LangGraph `StateGraph`, and the isolated Celery/Scrapy ingestion pipeline.
- **Frontend & Streaming UX:** Built the React 19 / Vite 8 consultation workspace, Catalog Administrator review workbench, and Clinical Reviewer ruleset management workbench.
- **DevSecOps & AWS Infrastructure:** Engineered the SHA-pinned GitHub Actions pipeline, Sigstore attestation gate, 3-layer hardened Docker Compose stack, and zero-SSH AWS OIDC → SSM deployment on Free-Tier EC2 + RDS PostgreSQL 18.7.

---

## Problem & Constraints

Navigating specialist healthcare in Sri Lanka presents two compounding engineering and domain constraints:

1. **The Symptom-to-Specialty Gap:** Patients describing everyday health concerns (e.g., *"persistent dizziness and ringing in my left ear for two weeks"*) often do not know whether to channel an ENT Surgeon, a Neurologist, or a General Physician. Generic chatbots frequently hallucinate doctor names, invent clinic times, or drift into unsafe diagnostic advice.
2. **A Fragmented, Legally Constrained Data Ecosystem:** Primary-source technical and legal reconnaissance revealed that:
   - Most private hospital websites embed **Doc990** iframes or link out to **eChannelling** rather than hosting native live schedules.
   - Both national channeling aggregators explicitly prohibit automated scraping in their Terms & Conditions.
   - The **Sri Lanka Medical Council (SLMC)** register prohibits bulk scraping beyond individual practitioner lookups, and hospital directories rarely publish SLMC registration numbers.
3. **Strict Cost & Operational Guardrails:** The live development environment needed production-grade supply-chain security, auto-HTTPS, PostGIS + pgvector parity, and zero-SSH deployment while staying inside AWS Free-Tier compute limits (`t3.micro` 1 GB RAM + `db.t4g.micro` RDS PostgreSQL 18.7).

### Ubiquitous Domain Language

- **Specialty Navigation** *(never "diagnosis" or "symptom checker")*: Non-diagnostic suggestion of relevant specialties backed by clinician-reviewed mappings, always surfacing uncertainty and a General Physician (`general_medicine`) fallback.
- **Published Schedule** *(never "live slot" or "bookable appointment")*: A channeling day/time/hospital entry observed from an approved source with explicit provenance and freshness metadata.
- **Safety Gate** *(never "AI triage" or "LLM safety filter")*: A deterministic, non-LLM check against clinician-governed red-flag rules that fails closed on emergencies.

---

## Architecture & Key Decisions

MediBridge AI is organized as a single monorepo (`apps/api`, `apps/web`, `apps/crawler`, `apps/mcp-server`, `e2e`, `infra`) with a **Modular Monolith** backend structured around inward-pointing Clean Architecture (`domain` → `application` → `infrastructure` → `presentation`).

<figure data-diagram-title="Modular Monolith & Bounded Modules Topology">
<svg viewBox="0 0 820 380" width="820" height="380" role="img" aria-label="MediBridge AI Modular Monolith and peer services topology">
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
  <text x="654" y="61" text-anchor="middle" fill="#94A3B8" font-size="10">TanStack Router/Query · Unprivileged Nginx</text>

  <!-- Edge to Core API -->
  <line x1="368" y1="74" x2="368" y2="108" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <!-- Core API Box -->
  <rect x="24" y="114" width="548" height="148" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="40" y="135" fill="#38BDF8" font-size="11" font-weight="700">apps/api — FastAPI Modular Monolith (8 import-linter contracts · interface.py facades)</text>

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

  <rect x="38" y="204" width="168" height="44" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="122" y="223" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">discovery (Pillar A)</text>
  <text x="122" y="238" text-anchor="middle" fill="#BAE6FD" font-size="9">LangGraph · AI SDK v1 SSE</text>

  <rect x="218" y="204" width="166" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="301" y="223" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">records (Pillar B)</text>
  <text x="301" y="238" text-anchor="middle" fill="#94A3B8" font-size="9">S3 Vault · Pinecone RAG</text>

  <rect x="396" y="204" width="162" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="477" y="223" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">imaging (Pillar C)</text>
  <text x="477" y="238" text-anchor="middle" fill="#94A3B8" font-size="9">Constrained Photo Intake</text>

  <!-- Peer Services (Right Column) -->
  <rect x="600" y="114" width="196" height="66" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="698" y="138" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">apps/mcp-server (Pillar D)</text>
  <text x="698" y="154" text-anchor="middle" fill="#94A3B8" font-size="10">FastMCP Read-Only Server</text>
  <text x="698" y="169" text-anchor="middle" fill="#64748B" font-size="9">External AI Agent Clients</text>

  <line x1="600" y1="147" x2="574" y2="147" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <rect x="600" y="196" width="196" height="66" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.2" />
  <text x="698" y="220" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="600">apps/crawler (Isolated)</text>
  <text x="698" y="236" text-anchor="middle" fill="#94A3B8" font-size="10">Celery + Scrapy Subprocess</text>
  <text x="698" y="251" text-anchor="middle" fill="#FCD34D" font-size="9">crawler_writer DB Role Only</text>

  <line x1="572" y1="229" x2="596" y2="229" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />

  <!-- Bottom Row: Data & External Services -->
  <rect x="24" y="294" width="230" height="64" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="139" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">PostgreSQL 18 (AWS RDS)</text>
  <text x="139" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">PostGIS 3 · pg_trgm · pgvector</text>

  <rect x="272" y="294" width="160" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="352" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">Redis 7</text>
  <text x="352" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">Broker · Rate Limits</text>

  <rect x="450" y="294" width="164" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="532" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">OpenAI + LangSmith</text>
  <text x="532" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">Redacted Traces · Evals</text>

  <rect x="632" y="294" width="164" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="714" y="319" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="600">S3 · Pinecone · Clerk</text>
  <text x="714" y="337" text-anchor="middle" fill="#94A3B8" font-size="10">Vault · Vectors · RS256</text>

  <!-- Vertical Connectors to Data Layer -->
  <line x1="139" y1="262" x2="139" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="352" y1="262" x2="352" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="532" y1="262" x2="532" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
  <line x1="698" y1="262" x2="698" y2="290" stroke="#64748B" stroke-width="1.5" marker-end="url(#mb-arrow-1)" />
</svg>
<figcaption>Bounded Modular Monolith (apps/api) with isolated Celery/Scrapy crawler, peer FastMCP server, and PostgreSQL 18 data plane.</figcaption>
</figure>

### Key Architectural Decisions (ADRs 0001–0006)

| ADR | Decision | Rejected Alternative | Engineering Rationale |
| --- | --- | --- | --- |
| **ADR-0001** | Modular Monolith (`apps/api`) + isolated `apps/crawler` + **8 `import-linter` contracts** | Day-one microservices; in-process Scrapy | Avoids premature distributed overhead while isolating Scrapy's Twisted reactor from FastAPI's `asyncio` event loop and enforcing strict `interface.py` facades in CI. |
| **ADR-0002** | Clerk JWKS auth + PostgreSQL sole RBAC + 24h TTL server-side Guest Sessions | Roles in Clerk `publicMetadata`; `sessionStorage`-only guests | Keeps authorization, separation of duties (`approved_by != created_by`), and instant Svix revocation in Postgres while enabling one LangGraph checkpointer and atomic opt-in guest transfer. |
| **ADR-0003** | Dual-pass deterministic non-LLM Safety Gate (typed JSON DSL) + `safety`-owned rulesets | LLM-only safety classification | Probabilistic models can be prompt-injected; clinical rules require fail-closed execution and clinician dual-control sign-off. |
| **ADR-0004** | PostgreSQL 18 (`PostGIS 3` + `pg_trgm` + `pgvector`) + decoupled affiliations/schedules + `crawler_writer` role | Single combined table; hiding all unverified doctors | Matches Sri Lankan hospital directory structure, prevents an empty v1 catalog via transparent badging, and contains crawler blast radius at the database role layer. |
| **ADR-0005** | Explicit LangGraph `StateGraph` + progressive `data-*` SSE cards + buffered prose scan | Autonomous tool-calling agent; unbuffered token streaming | Guarantees safety gates and DB-ID hydration can never be bypassed and banned diagnostic language never flashes on screen. |
| **ADR-0006** | GHCR `@sha256:` digests + Sigstore/SBOM + Free-Tier EC2/RDS + Caddy + GitHub OIDC/SSM | ECS Fargate + ALB + NAT + ElastiCache (~USD 70–110/mo) | Saves ~USD 70–110/month in `dev` while keeping cryptographic supply-chain verification and zero-SSH deploys. |

---

## Deterministic Clinical Safety & LangGraph Pipeline

Healthcare AI cannot rely on *"please don't diagnose"* system prompts. Instead of an autonomous tool-calling loop, `discovery` executes an explicit, deterministic **LangGraph `StateGraph`** where clinical safety is non-LLM and un-overridable.

<figure data-diagram-title="Dual-Pass Safety Gate & LangGraph StateGraph">
<svg viewBox="0 0 820 270" width="820" height="270" role="img" aria-label="MediBridge AI deterministic dual-pass safety gate and LangGraph StateGraph pipeline">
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
  <text x="419" y="209" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">AI SDK SSE</text>
  <text x="419" y="227" text-anchor="middle" fill="#BAE6FD" font-size="9">6 data-* Parts</text>
</svg>
<figcaption>Explicit LangGraph StateGraph: pre- and post-extraction deterministic safety gates, DB-ID hydration, and buffered prose policy scanning.</figcaption>
</figure>

- **Fail-Closed Dual-Pass Safety Gate:** Pass 1 runs a negation-aware lexical screen before any LLM token is spent. Pass 2 evaluates normalized Structured Intake against a strictly typed JSON predicate DSL (`all_of`, `any_of`, `not` — zero `eval()`, zero user regex). Emergency matches immediately hard-stop to `1990` Suwa Seriya / nearest ETU with zero LLM override path.
- **Zero-Hallucination DB-ID Hydration:** `catalog_search` returns canonical `doctor_id` and `schedule_id` rows from PostgreSQL; UI doctor and schedule cards hydrate directly from database DTOs rather than LLM text.
- **Progressive `data-*` SSE + Buffered Prose:** Six typed Vercel AI SDK v1 `data-*` SSE parts (`data-status`, `data-safety`, `data-intake`, `data-specialties`, `data-shortlist`, `data-degraded`) give instant UI progress while prose buffers ~1s until `prose_guardrail` approves it.
- **Hard Operational Bounds & Offline Evals:** Per-node timeouts and token caps, a 30s wall-clock and 4-LLM-call ceiling, Redis rate limits, PII-redacted LangSmith traces, and deterministic CI evals against `discovery_golden.json` using `FakeModelProvider`.

---

## Data Engineering, Multi-Pillar Scope & Hardened AWS Delivery

### PostgreSQL 18 Geospatial Catalog & Least-Privilege Ingestion

- **Unified PostgreSQL 18 Data Plane:** Combines `PostGIS 3` proximity search (`GEOGRAPHY(Point, 4326)`), `pg_trgm` fuzzy deduplication, and `pgvector` in one engine matching Amazon RDS PostgreSQL 18.7.
- **Decoupled Affiliations & Freshness Policies:** `doctor_hospitals` is decoupled from `published_schedules` so hospital affiliations stay visible as schedules age out (30-day *"May be outdated"* badge, 90-day auto-hide, PDPA tombstone hashing on opt-out).
- **Blast-Radius Containment:** `apps/crawler` connects strictly as PostgreSQL role `crawler_writer` with privileges limited to `ingestion` staging tables (`crawl_runs`, `staged_items`) — zero privileges on live `catalog` tables. Offline spider tests enforce `pytest --disable-socket`.
- **Multi-Pillar Composition (Pillars A–D):** Because modules communicate through `interface.py` facades and clean ports, **Pillar B** (encrypted S3 medical records vault + per-patient Pinecone Cloud RAG behind `RecordsContextPort`), **Pillar C** (constrained dermatology/wound photo intake behind `ImagingIntakePort`), and **Pillar D** (read-only peer FastMCP server) compose without refactoring core discovery logic.

### Supply-Chain-Hardened CI/CD & 832 MB AWS Delivery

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
<figcaption>SHA-pinned CI/CD pipeline with immutable GHCR digests, keyless Sigstore verification, and zero-SSH AWS SSM deployment.</figcaption>
</figure>

---

## Outcomes & Engineering Impact

- **Eliminated ~200 MB Idle RAM Overhead on `t3.micro`:** Replaced a dedicated Celery Beat maintenance worker for hourly 24-hour guest session purges with a PostgreSQL advisory-locked (`pg_try_advisory_lock`) `asyncio` task inside FastAPI's `lifespan` — freeing ~200 MB RAM while keeping `apps/crawler` restricted to `crawler_writer`.
- **832 MB Total Container Memory Budget (~USD 70–110/mo Saved):** Sized the full 5-container stack (`api` 320 MB + `crawler` 256 MB + `redis` 96 MB + `edge` Caddy 96 MB + `web` 64 MB) on Free-Tier EC2 + private `db.t4g.micro` RDS PostgreSQL 18.7, with secrets materialized atomically into RAM-backed `tmpfs` (`/run/medibridge/dev.env`, `0600`).
- **Machine-Enforced Clean Architecture:** All 7 domain modules remain decoupled across every pull request via **8 `import-linter` contracts** (5 horizontal encapsulation + 3 vertical dependency inversion).
- **Cryptographic Supply-Chain Parity:** Every `dev` deploy verifies keyless Sigstore provenance via `gh attestation verify` against exact GHCR `@sha256:` digests, runs pre-swap Alembic migrations against RDS, and completes post-deploy Playwright `@smoke` verification against live HTTPS.
