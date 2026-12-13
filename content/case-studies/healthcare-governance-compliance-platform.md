---
slug: "healthcare-governance-compliance-platform"
title: "Healthcare Governance & AI Compliance Platform"
tagline: "Multi-tenant healthcare governance platform pairing a modular FastAPI core with a guarded LangGraph compliance assistant."
summary: "Engineered a four-application governance, risk, and compliance platform for regulated care organizations. Combined a facility-scoped React/TypeScript SPA and modular FastAPI API with dedicated Clean Architecture AI services featuring prompt-injection guardrails, bounded Pinecone RAG, and spaCy PII masking."
domain: "Healthcare AI & GRC"
role: "Full-Stack & AI Systems Engineer"
teamContext: "Cross-functional Agile product team (6–8 members: engineers, QA, product)"
timeframe: "Commercial Engagement"
order: 4
featured: true
pillars:
  - "ai-systems"
  - "backend-data"
  - "fullstack-frontend"
  - "cloud-devsecops"
skills:
  - "LangGraph"
  - "OpenAI"
  - "AWS Bedrock"
  - "RAG"
  - "Pinecone"
  - "AI Guardrails & Evals"
  - "Python"
  - "FastAPI"
  - "Modular Monolith"
  - "PostgreSQL"
  - "SQLAlchemy"
  - "Redis"
  - "Celery"
  - "WebSockets"
  - "Multi-Tenancy"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Query"
  - "Docker"
  - "AWS"
  - "Playwright"
  - "RBAC & Security"
  - "Clean Architecture"
highlights:
  - label: "Architecture"
    value: "4 Coordinated Apps"
  - label: "API Surface"
    value: "~167 Endpoints"
  - label: "AI Guardrails"
    value: "Bounded RAG + PII Masking"
visibility: "anonymized"
---

## Executive Summary

**Healthcare Governance & AI Compliance Platform** is a multi-tenant Governance, Risk, and Compliance (GRC) platform engineered for regulated care organizations. It centralizes compliance frameworks—standards, outcomes, corrective actions, versioned policies, and supporting evidence—alongside facility and resident records, hazard/incident/risk assurance workflows, and a permission-aware conversational AI compliance assistant.

Rather than bolting generative AI onto a transactional backend, the platform coordinates **four deployable applications**: a facility-scoped React/TypeScript SPA, a modular FastAPI transactional GRC API, and two dedicated Python AI services responsible for guarded conversational compliance assistance, document ingestion, reranking, compliance comparison, and executive summarization.

| Dimension | Implementation Highlights |
| --- | --- |
| **Domain** | Regulated Healthcare & Aged-Care GRC, Versioned Policy & Evidence Management, Incident/Risk Assurance, Conversational Compliance AI |
| **Topology** | 4 coordinated applications: React/Vite SPA + FastAPI GRC Modular Monolith (~21 module dirs, ~167 endpoints) + 2 dedicated Python AI services |
| **Frontend** | TypeScript, React 18, Vite 5, React Router 6, TanStack React Query 5, Zustand 5, Mantine 7, CASL 6, Zod, Tiptap, PDF.js / `docx-preview` / jsPDF, WebSockets, Playwright |
| **Backend Core** | Python 3.11+, FastAPI, Pydantic v2, Async SQLAlchemy 2.0 (`asyncpg`), PostgreSQL, Alembic, JWT + 2FA/QR auth, Celery + Redis, AWS S3 (`boto3`), `structlog` |
| **AI & Retrieval** | LangGraph guarded tool-using supervisor, OpenAI / AWS Bedrock, Pinecone vector store + `bge-reranker-v2-m3`, PostgreSQL authoritative store & `AsyncPostgresSaver`, spaCy PII masking |
| **Delivery** | Docker multi-stage builds, Nginx SPA hosting, Bitbucket Pipelines, AWS ECR/EC2 |

---

## Role & Team Context

Within a **6–8 member cross-functional Agile product team** (engineers, QA, and product), I contributed as a **Full-Stack & AI Systems Engineer** spanning the entire four-application boundary:

- **Facility-Scoped Frontend Engineering:** Built and maintained multi-tenant React/TypeScript workflows across compliance frameworks, policy/evidence editors, PDF/DOCX preview and export flows, CASL capability guards, JWT + 2FA/QR authentication, and streaming AI chat interfaces across a codebase of ~240 API files and ~1,149 feature files.
- **Transactional GRC Backend:** Delivered async FastAPI endpoints and domain modules (~21 backend module directories, ~167 route handlers) with tenant-scoped SQLAlchemy 2.0 session factories, RBAC permission dependencies, S3 document storage, WebSocket updates, and Celery + Redis background workers.
- **Guarded AI & RAG Services:** Engineered Clean Architecture AI services (`usecases`, `repositories`, `gateways`) implementing fail-closed input validation, a guarded LangGraph tool-using supervisor, hybrid Pinecone + PostgreSQL retrieval with external permission filtering, spaCy PII anonymization/deanonymization, and content-hash deduplication.

---

## Problem & Constraints

Building an AI-assisted GRC platform for regulated care providers introduces four tightly coupled engineering constraints:

1. **Strict Tenant & Facility Isolation:** Sensitive resident, incident, and compliance evidence records must remain strictly isolated across both tenant organizations and individual care facilities—not only in relational queries, but across vector search, conversational memory, and document generation.
2. **Preventing Prompt Injection & Cross-Tenant Retrieval Leakage:** Natural-language queries against compliance policies and incident logs create a dual risk: adversarial prompt injection attempting to bypass scope rules, and semantic search returning vector chunks outside the requesting user's facility permissions.
3. **Deterministic Embedding Cost Control:** Regulatory policies and structured compliance records are updated frequently, yet large portions of the corpus remain unchanged between sync cycles. Naively re-embedding full record sets drives unnecessary vector-store and inference spend.
4. **Non-Blocking Document & Assurance Workloads:** Executive compliance summaries, multi-document comparisons, scheduled compliance reminders, and PDF/DOCX exports can take tens of seconds and must never block interactive FastAPI request threads or drop state on worker restarts.

---

## Architecture & Key Decisions

The platform intentionally separates the **transactional GRC core** from **dedicated Clean Architecture AI services** so relational compliance workflows stay deterministic and low-latency while AI orchestration, vector indexing, and PII processing scale and evolve independently.

<figure data-diagram-title="System Boundary & 4-App Topology">
<svg viewBox="0 0 820 370" width="820" height="370" role="img" aria-label="System Boundary and 4-App Topology for Healthcare Governance and AI Compliance Platform">
  <defs>
    <marker id="hg-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="hg-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="370" rx="12" fill="#0F172A" />

  <!-- App 1: Frontend SPA -->
  <rect x="24" y="22" width="246" height="72" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="147" y="45" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="700">1. React 18 / Vite SPA (Nginx)</text>
  <text x="147" y="63" text-anchor="middle" fill="#94A3B8" font-size="10">JWT + 2FA/QR · CASL · TanStack Query</text>
  <text x="147" y="79" text-anchor="middle" fill="#BAE6FD" font-size="9">~240 API Files · ~1,149 Feature Files</text>

  <line x1="270" y1="58" x2="316" y2="58" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#hg-arrow-sky)" />
  <text x="293" y="49" text-anchor="middle" fill="#94A3B8" font-size="9">REST/WS</text>

  <!-- App 2: FastAPI GRC Core -->
  <rect x="322" y="18" width="474" height="114" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="338" y="38" fill="#38BDF8" font-size="11" font-weight="700">2. FastAPI GRC Modular Monolith (~21 Modules · ~167 Endpoints)</text>

  <rect x="336" y="49" width="140" height="68" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="406" y="70" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Tenant &amp; RBAC</text>
  <text x="406" y="86" text-anchor="middle" fill="#94A3B8" font-size="9">Facility-Scoped Sessions</text>
  <text x="406" y="101" text-anchor="middle" fill="#94A3B8" font-size="9">Async SQLAlchemy 2.0</text>

  <rect x="488" y="49" width="142" height="68" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="559" y="70" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">GRC Domain Core</text>
  <text x="559" y="86" text-anchor="middle" fill="#94A3B8" font-size="9">Standards · Policies</text>
  <text x="559" y="101" text-anchor="middle" fill="#94A3B8" font-size="9">Incidents · Evidence</text>

  <rect x="642" y="49" width="140" height="68" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="712" y="70" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Async &amp; Exports</text>
  <text x="712" y="86" text-anchor="middle" fill="#94A3B8" font-size="9">Celery (10-Worker Pool)</text>
  <text x="712" y="101" text-anchor="middle" fill="#94A3B8" font-size="9">Beat Reminders · S3</text>

  <!-- Vertical Connectors from SPA and Core to AI Services -->
  <line x1="147" y1="94" x2="147" y2="164" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#hg-arrow-sky)" />
  <text x="190" y="138" text-anchor="middle" fill="#BAE6FD" font-size="9">Streaming SSE</text>

  <line x1="480" y1="132" x2="480" y2="164" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-1)" />
  <text x="546" y="152" text-anchor="middle" fill="#94A3B8" font-size="9">Permission Filter &amp; Sync</text>

  <!-- App 3 & 4: Dedicated AI Services -->
  <rect x="24" y="170" width="376" height="84" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="212" y="193" text-anchor="middle" fill="#F1F5F9" font-size="12" font-weight="700">3. Guarded AI Agent Service (Clean Architecture)</text>
  <text x="212" y="211" text-anchor="middle" fill="#BAE6FD" font-size="10">ValidatorAgent · spaCy PII Masking · LangGraph Supervisor</text>
  <text x="212" y="229" text-anchor="middle" fill="#E0F2FE" font-size="9">usecases · repositories · gateways · OpenAI / AWS Bedrock</text>

  <rect x="420" y="170" width="376" height="84" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.4" />
  <text x="608" y="193" text-anchor="middle" fill="#FEF3C7" font-size="12" font-weight="700">4. Ingestion &amp; Summarization AI Service</text>
  <text x="608" y="211" text-anchor="middle" fill="#CBD5E1" font-size="10">Content-Hash Deduplication · bge-reranker-v2-m3</text>
  <text x="608" y="229" text-anchor="middle" fill="#FCD34D" font-size="9">Compliance Comparison · Executive Summaries · PDF/DOCX</text>

  <line x1="400" y1="212" x2="418" y2="212" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-1)" />

  <!-- Bottom Row: Data & Infrastructure -->
  <rect x="24" y="288" width="210" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="129" y="312" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">PostgreSQL</text>
  <text x="129" y="330" text-anchor="middle" fill="#94A3B8" font-size="9">GRC Records · Authoritative Text · Checkpoints</text>

  <rect x="252" y="288" width="176" height="60" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="340" y="312" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="600">Pinecone Vector DB</text>
  <text x="340" y="330" text-anchor="middle" fill="#A7F3D0" font-size="9">Namespaced Embeddings (Cap: 10)</text>

  <rect x="446" y="288" width="164" height="60" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="528" y="312" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Redis</text>
  <text x="528" y="330" text-anchor="middle" fill="#94A3B8" font-size="9">Celery Broker · Beat · Cache</text>

  <rect x="628" y="288" width="168" height="60" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="712" y="312" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">AWS S3 &amp; ECR/EC2</text>
  <text x="712" y="330" text-anchor="middle" fill="#94A3B8" font-size="9">Evidence Vault · Docker Delivery</text>

  <!-- Data Layer Connectors -->
  <line x1="129" y1="254" x2="129" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-1)" />
  <line x1="340" y1="254" x2="340" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-1)" />
  <line x1="528" y1="254" x2="528" y2="284" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-1)" />
  <line x1="712" y1="132" x2="712" y2="284" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#hg-arrow-1)" />
</svg>
<figcaption>Four-application topology separating the transactional FastAPI GRC modular monolith from Clean Architecture AI compliance and ingestion services.</figcaption>
</figure>

### Key Architectural Decisions

| Decision | Trade-Off Considered | Engineering Rationale |
| --- | --- | --- |
| **Dedicated AI Services Beside the GRC Modular Monolith** | Embedding LangGraph and spaCy directly inside the FastAPI business API | Isolates heavyweight NLP/LLM dependencies, enables independent horizontal scaling, and keeps core GRC endpoints predictable while enforcing Clean Architecture (`usecases`, `repositories`, `gateways`). |
| **Tenant-Scoped Async SQLAlchemy 2.0 + CASL/RBAC** | Manual `tenant_id` filtering per handler | Centralizes tenant/facility session scoping and FastAPI RBAC dependencies on the backend while mirroring capability rules in React via CASL 6 for responsive UI gating. |
| **Celery + Redis Durable Workers vs. Process-Local Tasks** | FastAPI `BackgroundTasks` for exports and compliance reminders | Guarantees durable retries, scheduled Beat reminders, and bounded concurrency (10-worker Celery pool) for PDF/DOCX exports and ingestion jobs without losing work on restarts. |
| **Hybrid Pinecone + Authoritative PostgreSQL Storage** | Storing full document prose solely in vector metadata | Keeps Pinecone focused on compact semantic vectors while reading authoritative compliance text and conversation checkpoints (`AsyncPostgresSaver`) directly from PostgreSQL. |
| **2FA/QR Auth + Rich Document Workspace** | Password-only login and external file downloads | Protects regulated care accounts with TOTP 2FA/QR flows and keeps policy editing (Tiptap), PDF.js / `docx-preview` review, and jsPDF exports inside the audited SPA boundary. |

---

## Guarded AI & RAG Pipeline

The conversational compliance assistant is architected as a **guarded tool-using supervisor**—not an unconstrained multi-agent swarm—so every tool invocation, retrieval scope, and PII boundary remains deterministic and auditable.

<figure data-diagram-title="Guarded AI & RAG Request Flow">
<svg viewBox="0 0 820 272" width="820" height="272" role="img" aria-label="Guarded AI and RAG request flow with ValidatorAgent, spaCy PII masking, LangGraph tool-using supervisor, and permission-filtered retrieval">
  <defs>
    <marker id="hg-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="hg-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="272" rx="12" fill="#0F172A" />

  <!-- Top Row: Validation & PII Masking -->
  <rect x="18" y="30" width="118" height="64" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="77" y="56" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">User Query</text>
  <text x="77" y="73" text-anchor="middle" fill="#94A3B8" font-size="9">Tenant + Facility JWT</text>

  <line x1="136" y1="62" x2="162" y2="62" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />

  <rect x="168" y="24" width="154" height="76" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="245" y="48" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">ValidatorAgent</text>
  <text x="245" y="65" text-anchor="middle" fill="#A7F3D0" font-size="9">4,000-Char Input Cap</text>
  <text x="245" y="80" text-anchor="middle" fill="#A7F3D0" font-size="9">Prompt-Injection · Fail-Closed</text>

  <line x1="322" y1="62" x2="348" y2="62" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />

  <rect x="354" y="24" width="152" height="76" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="430" y="48" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="700">spaCy PII Anonymizer</text>
  <text x="430" y="65" text-anchor="middle" fill="#FCD34D" font-size="9">Entity Masking Before</text>
  <text x="430" y="80" text-anchor="middle" fill="#FCD34D" font-size="9">External LLM Inference</text>

  <line x1="506" y1="62" x2="532" y2="62" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />

  <rect x="538" y="24" width="262" height="76" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="669" y="47" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">LangGraph Tool-Using Supervisor</text>
  <text x="669" y="64" text-anchor="middle" fill="#BAE6FD" font-size="9">search_records · search_documents · list_namespaces</text>
  <text x="669" y="80" text-anchor="middle" fill="#BAE6FD" font-size="9">get_sample_metadata · generate_document</text>

  <!-- Fail-Closed Reject Branch -->
  <line x1="245" y1="100" x2="245" y2="178" stroke="#F59E0B" stroke-width="1.5" marker-end="url(#hg-arrow-amber)" />
  <rect x="148" y="184" width="194" height="62" rx="8" fill="#451A03" stroke="#F59E0B" stroke-width="1.5" />
  <text x="245" y="209" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="700">Fail-Closed Refusal</text>
  <text x="245" y="227" text-anchor="middle" fill="#FCD34D" font-size="9">Blocked Before LLM or Vector Search</text>

  <!-- Bottom Row: Permission-Filtered Retrieval -> Deanonymize -> SSE -->
  <line x1="669" y1="100" x2="669" y2="178" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />

  <rect x="556" y="184" width="244" height="62" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="678" y="208" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">Permission-Filtered Hybrid RAG</text>
  <text x="678" y="226" text-anchor="middle" fill="#94A3B8" font-size="9">Pinecone + bge-reranker-v2-m3 + PostgreSQL</text>

  <line x1="556" y1="215" x2="528" y2="215" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />

  <rect x="372" y="184" width="150" height="62" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
  <text x="447" y="208" text-anchor="middle" fill="#FEF3C7" font-size="11" font-weight="600">PII Deanonymizer</text>
  <text x="447" y="226" text-anchor="middle" fill="#FCD34D" font-size="9">Restore Scoped Entities</text>

  <!-- Stream Output -->
  <rect x="18" y="184" width="114" height="62" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="75" y="208" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">Streaming SSE</text>
  <text x="75" y="226" text-anchor="middle" fill="#BAE6FD" font-size="9">React Chat UI</text>

  <path d="M 447 184 L 447 142 L 75 142 L 75 178" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#hg-arrow-2)" />
</svg>
<figcaption>Fail-closed input validation, spaCy PII masking, LangGraph tool-using supervisor, and permission-filtered hybrid retrieval feeding streaming SSE responses.</figcaption>
</figure>

- **Fail-Closed Input Validation (`ValidatorAgent`):** Enforces a hard **4,000-character input cap**, checks for prompt-injection patterns and out-of-scope compliance requests, and rejects invalid inputs before invoking downstream LLM or retrieval tools.
- **Explicit Tool-Using Supervisor:** The LangGraph supervisor orchestrates five scoped tools—`search_records`, `search_documents`, `list_namespaces`, `get_sample_metadata`, and `generate_document`—backed by PostgreSQL conversation checkpointing (`AsyncPostgresSaver`) and provider abstractions supporting OpenAI and AWS Bedrock.
- **Hybrid Retrieval & External Permission Filtering:** Semantic queries hit namespaced Pinecone indexes, re-score candidate chunks through `bge-reranker-v2-m3`, and resolve authoritative record text from PostgreSQL only after applying external tenant/facility permission filters.
- **PII Masking & Deduplicated Ingestion:** A spaCy entity pipeline masks sensitive personal identifiers prior to LLM calls and restores scoped tokens in the response stream. On the ingestion path, content-hash deduplication skips unchanged records so embedding pipelines avoid redundant compute and API cost.

---

## Multi-Tenant Isolation & Async Workflows

- **Facility-Scoped Access Control:** Every interactive request carries tenant and facility context enforced through FastAPI RBAC dependencies, tenant-scoped async SQLAlchemy session factories, and aligned CASL 6 capability definitions on the React client.
- **Bounded Retrieval & Concurrency Ceilings:** Operational caps are built into every layer—**10 results maximum per vector query**, **5 concurrent namespace operations**, a **4,000-character validator input ceiling**, and a **10-worker Celery pool**—preventing runaway fan-out or noisy-neighbor saturation across tenants.
- **Real-Time & Durable Async Delivery:** Live compliance chat streams over SSE while workspace notifications propagate via WebSockets. Long-running document ingestion, compliance comparisons, executive summaries, and scheduled reminder sweeps execute durably on Celery + Redis.
- **Containerized AWS Delivery:** All four applications package into multi-stage Docker images (with Nginx serving the Vite SPA) and ship via Bitbucket Pipelines to AWS ECR/EC2, supported by Playwright end-to-end verification and `structlog` structured logging.

---

## Outcomes & Engineering Impact

- **Unified Four-Application GRC & AI Platform:** Coordinated ~21 FastAPI backend module directories (~167 API endpoints), a ~240 API-file / ~1,149 feature-file React/TypeScript SPA, and two Clean Architecture Python AI services into a cohesive compliance workspace.
- **Defense-in-Depth Tenant & Permission Boundaries:** Enforced facility-scoped authorization across relational queries, Pinecone namespaces, and LangGraph tool execution, paired with fail-closed prompt validation and spaCy PII masking.
- **Deterministic Cost & Latency Control:** Content-hash deduplication eliminated redundant vector re-embedding on unchanged compliance records, while bounded retrieval and concurrency limits kept multi-tenant AI and export workloads predictable under load.
