---
slug: "z-chat-ai"
title: "Z Chat AI"
tagline: "Branching AI conversation canvas with PostgreSQL LTREE graph persistence, row-level stream concurrency locks, adaptive context summarization, and an idempotent DLQ merge pipeline."
summary: "A full-stack branching AI workspace that replaces linear chat scrollback with an infinite, viewport-virtualized React Flow canvas—backed by 6 normalized PostgreSQL 18 LTREE tables, row-locked SSE streaming, path-only ancestor context summarization, and an append-only merge queue with exponential backoff."
domain: "AI Developer Tools & Knowledge Exploration"
role: "Senior Full-Stack Engineer"
teamContext: "Solo Engineer (End-to-End Architecture, Backend, Frontend, Data Modeling & DevOps)"
timeframe: "2026"
order: 6
featured: false
pillars:
  - "ai-systems"
  - "fullstack-frontend"
  - "backend-data"
  - "cloud-devsecops"
skills:
  - "OpenAI"
  - "Prompt Engineering"
  - "React"
  - "TypeScript"
  - "Vite"
  - "TanStack Router"
  - "TanStack Query"
  - "Tailwind CSS"
  - "Design Systems"
  - "Python"
  - "FastAPI"
  - "PostgreSQL"
  - "SQLAlchemy"
  - "Docker"
  - "CI/CD"
  - "pytest"
  - "Vitest"
  - "RBAC & Security"
  - "Observability"
highlights:
  - label: "Graph Persistence"
    value: "6 PG18 LTREE tables"
  - label: "Merge Pipeline"
    value: "Append-only + DLQ retry"
  - label: "Canvas Scale"
    value: "Virtualized · 120-node tested"
visibility: "open-source"
liveUrl: "https://z-chat-ai.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/z-chat-ai"
---

## Executive Summary

**Z Chat AI** is a full-stack web application that transforms linear AI chat into a navigable, tree-structured conversation canvas. Instead of burying exploratory tangents inside a single scrolling transcript, every branch renders as an interactive `360×480px` chat window on an infinite canvas, with edges anchored directly to the assistant message where the fork originated.

Built from the ground up with normalized graph persistence in PostgreSQL 18 (`LTREE`), row-level stream concurrency locks, hybrid adaptive context summarization, an idempotent append-only merge pipeline with exponential-backoff retries and a Dead Letter Queue (DLQ), and a viewport-virtualized React Flow UI, the system preserves spatial orientation across deep, multi-branch research sessions.

| Dimension | Implementation Highlights |
| --- | --- |
| **Frontend Canvas** | React 19, TypeScript 6, Vite 8, TanStack Router & Query, React Flow (`@xyflow/react`), Dagre `LR` auto-layout, Tailwind CSS v4, shadcn (`base-nova`), Streamdown, Vaul |
| **Backend & AI** | Python 3.13, FastAPI, SQLAlchemy 2.0, Alembic (5 migrations), `langchain-openai`, OpenAI API, adaptive ancestor token-budget summarizer |
| **Graph Persistence** | PostgreSQL 18 (`LTREE` materialized paths + `pgcrypto`), 6 normalized tables, keyset cursor pagination, DB-enforced idempotency |
| **Concurrency & Merges** | `SELECT ... FOR UPDATE` stream locks (`409 STREAM_LOCK_ACTIVE`) + FIFO `MergeQueueWorker` with exponential backoff and DLQ recovery |
| **Quality & Ops** | 16 backend `pytest` integration suites against real Postgres, Vitest + RTL (including 120-node synthetic tree collapse), 8 `zchat_*` Prometheus counters, Sentry, Docker & Caddy |

---

## Role & Team Context

I architected and delivered Z Chat AI end-to-end as **Senior Full-Stack Engineer**, owning:

- **Relational Graph Data Modeling:** Designed the 6-table PostgreSQL 18 schema (`threads`, `branches`, `messages`, `fork_events`, `edges`, `merge_events`), custom SQLAlchemy `LtreePath` materialized-path type, paired keyset cursor pagination, and idempotency constraints.
- **Streaming, Concurrency & Merge Engine:** Built the SSE streaming pipeline with partial-output recovery, `SELECT ... FOR UPDATE` branch stream locks, path-only `ContextService` token-budget summarizer, and the durable FIFO `MergeQueueWorker` with exponential backoff and DLQ transitions.
- **Interactive Canvas Frontend:** Executed the architectural pivot from a 3-column transcript view to a canvas-native `ChatBranchNode` (`360×480px`) architecture with Dagre `LR` layout, viewport virtualization, depth collapse, and `ResizeObserver` scroll-clamped fork handles.
- **Security, Observability & CI/CD:** Implemented per-request ownership guards with `authz.audit` logging, structured JSON `X-Request-Id` access logs, 8 Prometheus `/metrics/` counters, Sentry integration, and GitHub Actions CI (`pnpm typecheck`, Biome, Vitest, Ruff, `pytest` on `postgres:16`).

---

## Problem & Constraints

When engineers or researchers study an unfamiliar topic along a planned inquiry path (`A → B → C`), follow-up questions inevitably spawn tangents (`B.1`, `B.1.a`). Linear single-column AI interfaces break down under four hard constraints:

1. **Context & Orientation Collapse vs. Tab Sprawl:** Digressions bury the main line of inquiry inside endless scrollback, while opening separate browser tabs severs shared ancestor context and parent-child lineage. Users need first-class branching with `≤ 2`-interaction re-entry via viewport pan/zoom, minimap click-to-jump, breadcrumbs, or history rail.
2. **Concurrent Stream & Fork Ambiguity:** Forking or merging a branch while its assistant response is actively streaming creates ambiguous parent history and race conditions unless concurrency is enforced atomically at both the database row and UI layers.
3. **Sibling Context Contamination & Token Ceilings:** Child branches must inherit their exact root-to-parent ancestor chain without leaking sibling detours or exceeding model context windows on deep trees—and must degrade gracefully if upstream summarization fails.
4. **Canvas DOM & Edge Geometry at Scale:** Rendering dozens of rich markdown chat windows simultaneously degrades browser frame rates, while anchoring SVG edges to individual assistant bubbles inside `480px` scrollable cards causes edges to detach off-screen unless clamped dynamically to the scrollport.

---

## Architecture & Key Decisions

The application separates a pure client-side React 19 / Vite 8 SPA from an asynchronous FastAPI service backed by PostgreSQL 18.

<figure data-diagram-title="Z Chat AI Branching Canvas & Graph Persistence Architecture">
<svg viewBox="0 0 820 330" width="820" height="330" role="img" aria-label="Z Chat AI system architecture connecting React 19 Vite SPA with React Flow and Dagre canvas to FastAPI services, PostgreSQL 18 LTREE persistence, and OpenAI">
  <defs>
    <marker id="zc-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="zc-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="330" rx="12" fill="#0F172A" />

  <rect x="18" y="20" width="236" height="290" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="32" y="40" fill="#38BDF8" font-size="10.5" font-weight="700">Frontend SPA (React 19 + Vite 8)</text>

  <rect x="32" y="54" width="208" height="46" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="136" y="74" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">TanStack Router</text>
  <text x="136" y="90" text-anchor="middle" fill="#94A3B8" font-size="9">Zod URL State (?thread=&amp;branch=)</text>

  <rect x="32" y="112" width="208" height="46" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="136" y="132" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">TanStack Query Cache</text>
  <text x="136" y="148" text-anchor="middle" fill="#94A3B8" font-size="9">Keyset Cursors · Ancestor Prefetch</text>

  <rect x="32" y="170" width="208" height="62" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="136" y="193" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">React Flow + Dagre Canvas</text>
  <text x="136" y="209" text-anchor="middle" fill="#BAE6FD" font-size="9">360×480 ChatBranchNode · Depth Collapse</text>
  <text x="136" y="223" text-anchor="middle" fill="#BAE6FD" font-size="8.5">Scroll-Clamped Fork Handles</text>

  <rect x="32" y="244" width="208" height="50" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="136" y="265" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">SSE Consumer + Streamdown</text>
  <text x="136" y="281" text-anchor="middle" fill="#94A3B8" font-size="9">Incremental TextDecoder · Memo Diff</text>

  <rect x="290" y="20" width="268" height="290" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="304" y="40" fill="#38BDF8" font-size="10.5" font-weight="700">Backend (FastAPI + Python 3.13)</text>

  <rect x="304" y="54" width="240" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="424" y="73" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Identity &amp; Ownership Guards</text>
  <text x="424" y="88" text-anchor="middle" fill="#94A3B8" font-size="9">Per-Request 403 Masking · authz.audit</text>

  <rect x="304" y="108" width="240" height="50" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="424" y="129" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">Thread · Branch · Fork · Stream API</text>
  <text x="424" y="145" text-anchor="middle" fill="#BAE6FD" font-size="9">SELECT FOR UPDATE Stream Lock · SSE</text>

  <rect x="304" y="168" width="240" height="44" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="424" y="187" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">ContextService (Summarizer)</text>
  <text x="424" y="202" text-anchor="middle" fill="#A7F3D0" font-size="9">Path-Only Ancestry · 8k Token Budget</text>

  <rect x="304" y="222" width="240" height="42" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="424" y="240" text-anchor="middle" fill="#FEF3C7" font-size="10.5" font-weight="600">MergeService + Retry Worker + DLQ</text>
  <text x="424" y="254" text-anchor="middle" fill="#FCD34D" font-size="9">Append-Only merge_block · FIFO Backoff</text>

  <rect x="304" y="274" width="240" height="26" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="424" y="291" text-anchor="middle" fill="#94A3B8" font-size="9">JSON Access Logs · 8 Prometheus Counters · Sentry</text>

  <rect x="594" y="20" width="208" height="290" rx="10" fill="#111827" stroke="#475569" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="608" y="40" fill="#94A3B8" font-size="10.5" font-weight="700">Persistence &amp; AI</text>

  <rect x="608" y="68" width="180" height="96" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4" />
  <text x="698" y="94" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">PostgreSQL 18</text>
  <text x="698" y="112" text-anchor="middle" fill="#BAE6FD" font-size="9.5">LTREE + pgcrypto</text>
  <text x="698" y="129" text-anchor="middle" fill="#94A3B8" font-size="8.5">6 Normalized Graph Tables</text>
  <text x="698" y="145" text-anchor="middle" fill="#94A3B8" font-size="8.5">Idempotency &amp; Keyset Indexes</text>

  <rect x="608" y="186" width="180" height="76" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.4" />
  <text x="698" y="216" text-anchor="middle" fill="#ECFDF5" font-size="11" font-weight="700">OpenAI API</text>
  <text x="698" y="234" text-anchor="middle" fill="#A7F3D0" font-size="9.5">langchain-openai</text>
  <text x="698" y="250" text-anchor="middle" fill="#A7F3D0" font-size="8.5">Token Stream + Prefix Summary</text>

  <line x1="254" y1="80" x2="286" y2="80" stroke="#64748B" stroke-width="1.5" marker-end="url(#zc-arrow-1)" />
  <line x1="254" y1="133" x2="286" y2="133" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#zc-arrow-sky)" />
  <line x1="558" y1="124" x2="604" y2="124" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#zc-arrow-sky)" />
  <line x1="558" y1="242" x2="582" y2="242" stroke="#64748B" stroke-width="1.5" />
  <path d="M 582 242 L 582 142 L 604 142" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#zc-arrow-1)" />
  <line x1="558" y1="194" x2="604" y2="214" stroke="#10B981" stroke-width="1.5" marker-end="url(#zc-arrow-1)" />
</svg>
<figcaption>Decoupled React 19 + Vite 8 branching canvas SPA and FastAPI service backed by 6 normalized PostgreSQL 18 LTREE tables, row-locked SSE streaming, and a durable FIFO merge worker.</figcaption>
</figure>

### Clean Service Boundaries & Key Architectural Trade-Offs

- **State Partitioning Without Global Store Bloat:** The frontend deliberately omits Redux or Zustand, partitioning state cleanly across **Zod-validated URL search params** (`?thread=<uuid>&branch=<id>`), **TanStack Query** (`queryKeys` server cache), and **local ephemeral UI state** (active SSE buffer, expanded depth-collapse IDs, mobile drawer state).
- **Layered Domain & Persistence Services:** `backend/app/` separates HTTP routers (`api/`), per-request ownership guards (`auth/`), focused domain services (`ForkService`, `StreamService`, `ContextService`, `MessagePipelineService`, `MergeService`), and transactional repository access (`persistence/graph_repository.py`).

| Decision | Chosen Approach | Alternative Considered | Engineering Rationale |
| --- | --- | --- | --- |
| **Graph Storage** | 6 normalized PostgreSQL tables + `LTREE` paths + append-only `merge_block` | Mutable JSON conversation blobs | Enables DB-enforced fork/merge idempotency, `SELECT ... FOR UPDATE` stream locks, and deterministic DLQ retries without JSON race conditions. |
| **Canvas Interaction Model** | `360×480px` chat-inside-node cards directly on the React Flow canvas (Phase 5b pivot) | 3-column layout (`History \| Compact Graph \| Side Transcript`) | Usability testing showed separating the topology from the transcript forced constant eye-jumping; embedding chat inside nodes kept spatial context intact. |
| **Rendering Runtime** | Pure Vite 8 + TanStack Router SPA | TanStack Start SSR | Eliminated SSR/hydration friction around React Flow + Dagre DOM measurements while keeping URL search params as the single navigation source of truth. |

---

## Graph Persistence, Stream Concurrency & Merge Pipeline

### Six Normalized PostgreSQL 18 (`LTREE`) Tables

Evolved across five versioned Alembic migrations (`0001`–`0005`), the relational graph schema enforces lineage and idempotency directly in PostgreSQL:

| Table | Purpose & Key Columns | Constraints & Indexes |
| --- | --- | --- |
| `threads` | Top-level conversation container (`id` UUID, `owner_id` UUID, `created_at`) | Primary key `gen_random_uuid()` |
| `branches` | Tree nodes (`id` BigInt, `thread_id`, `parent_branch_id`, `path` `LTREE`, `is_streaming`) | `uq_branches_thread_path(thread_id, path)` |
| `messages` | Branch turns (`id` UUID, `branch_id`, `role`, `content`, `kind` `'chat' \| 'merge_block'`, `metadata_json`) | `ix_messages_branch_id_created_at(branch_id, created_at)` |
| `fork_events` | Audit & idempotency log for forks (`owner_id`, `source_branch_id`, `source_message_id`, `client_request_id`) | `uq_fork_events_idempotency(...)` |
| `edges` | Explicit parent→child topology edges (`parent_branch_id`, `child_branch_id`) | `uq_edges_parent_child(parent_branch_id, child_branch_id)` |
| `merge_events` | Durable merge queue (`target_branch_id`, `source_branch_id`, `idempotency_key`, `status`, `attempt_count`, `next_retry_at`, `dlq_at`) | `uq_merge_events_idempotency_key`, `ix_merge_events_status_next_retry_at` |

- **Keyset Cursor Pagination & Idempotency:** All list endpoints (`/threads`, `/branches`, `/messages`) validate paired `(after_created_at, after_id)` cursors against an anchor row before executing SQL tuple comparisons (avoiding `OFFSET` degradation). Duplicate fork or merge requests carrying the same `client_request_id` or `idempotency_key` catch `IntegrityError` cleanly and return `200 OK` (`existing: true`).

### Row-Level Stream Locks, Adaptive Context & Append-Only Merges

- **Row-Locked SSE Streaming & Partial-Output Recovery:** `StreamService.start_stream` acquires `SELECT ... FOR UPDATE` on the `Branch` row and commits `is_streaming = True` (released in a dedicated cleanup session `finally` block). Concurrent fork or merge requests reject with `409 STREAM_LOCK_ACTIVE` (`zchat_forks_rejected_stream_lock_total`), mirrored by immediate `StreamLockStrip` UI disabling. Interrupted upstream LLM streams persist accumulated tokens with `metadata_json: {"error": {"kind": "stream_interrupted"}}` so context is never lost.
- **Path-Only Adaptive Context Inheritance:** `ContextService` walks `parent_branch_id` to the root (excluding sibling detours). When estimated tokens exceed `CONTEXT_TOKEN_THRESHOLD` (`8000`), the latest `12` turns stay verbatim while older ancestor prefix turns condense via an LLM summarizer—falling back gracefully to the last `6` prefix turns with a `summarizer_fallback` SSE warning if summarization fails.
- **Durable Append-Only Merge Queue & DLQ:** Merging a child branch writes an immutable `merge_block` message (`role="system"`, `kind="merge_block"`) into the parent rather than mutating history. `MergeQueueWorker` drains `merge_events` in strict `(created_at ASC, id ASC)` FIFO order per parent, retrying transient conflicts with exponential backoff (`base * 2^(attempt - 1)`, `30s` base) up to `5` attempts before transitioning to `dlq`—surfaced live via 2-second polling and one-click `MergeDlqBanner` recovery.

---

## Interactive React Flow Canvas & Observability

- **Scroll-Clamped Fork Handles (`useForkHandleSync`):** Because fork edges anchor to specific assistant bubbles inside a scrollable `360×480px` `ChatBranchNode`, scrolling would normally detach edges off-screen. `useForkHandleSync` tracks bubble geometry via `ResizeObserver` and scroll listeners, clamps off-screen handles to `0%` or `100%` of the scrollport (`fork-handle-clamp.ts`), and batches `updateNodeInternals` inside `requestAnimationFrame` while skipping sub-`0.5px` deltas.
- **Dagre `LR` Auto-Layout, Virtualization & Responsive Shell:** `chat-graph-layout.ts` computes deterministic left-to-right coordinates (`nodesep: 80, ranksep: 120`) with locked node dragging for spatial muscle memory. `<ReactFlow onlyRenderVisibleElements />` unmounts off-screen DOM, `filterBranchesForCollapse` folds subtrees past `CANVAS_COLLAPSE_DEPTH = 3`, double-`rAF` `fitView` choreography respects `prefers-reduced-motion`, and mobile viewports (`<768px`) adapt to a `Vaul` drawer with 44px touch targets.
- **Defense-in-Depth Ownership & Telemetry:** Every read/write enforces `authorize_thread_owner` / `authorize_branch_owner` (returning uniform `403 FORBIDDEN` to prevent resource-existence leaks and emitting `authz.audit` logs), paired with `X-Request-Id` JSON access logs, 8 Prometheus `/metrics/` counters, and PII-scrubbed Sentry error reporting.

---

## Outcomes & Engineering Impact

- **16 Backend `pytest` Suites + Frontend `Vitest` Matrix in Automated CI:** Exercised real PostgreSQL 16 transactions (table-truncated per test) across schema constraints, keyset cursors, ownership audit logs, concurrent idempotent forks, SSE streaming, summarizer fallbacks, `MergeQueueWorker` backoff/DLQ transitions, and 4 golden-path contract flows—paired with Vitest suites verifying SSE framing, scroll-clamped handle math, and 120-node synthetic tree depth collapse.
- **Zero-Mutation Branch Synthesis Under Concurrency:** Combining `LTREE` materialized paths, `SELECT ... FOR UPDATE` stream locks, and FIFO `merge_block` queues eliminated race conditions between live token streaming, concurrent forks, and child-to-parent merges.
- **Sustained Spatial Orientation on Deep Research Trees:** Embedding ancestor-prefixed transcripts directly inside virtualized `360×480px` canvas cards with clamped message-level fork handles enabled `≤ 2`-interaction navigation across complex branching sessions.
