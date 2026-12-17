---
slug: "z-chat-ai"
title: "Z Chat AI"
tagline: "Branching AI conversation canvas backed by PostgreSQL 18 LTREE persistence, row-locked SSE streaming, and a FIFO DLQ merge queue."
summary: "Solo-engineered branching AI workspace replacing linear chat scrollback with a virtualized React Flow canvas—combining 6 PostgreSQL 18 LTREE tables across 6 Alembic migrations, a custom zero-dependency spatial layout engine with persisted resizable windows, row-locked SSE streaming, and 50 automated test suites."
domain: "AI Developer Tools & Knowledge Exploration"
role: "Senior Full-Stack Engineer"
teamContext: "Solo Engineer (Architecture, Backend, Frontend, Data Modeling & DevOps)"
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
  - label: "Branching Graph DB"
    value: "PostgreSQL 18 LTREE · 6 migrations"
  - label: "Resilient Synthesis"
    value: "Append-only merges · DLQ retry + SSE"
  - label: "Spatial Canvas UX"
    value: "Custom layout engine · persisted windows"
visibility: "open-source"
liveUrl: "https://z-chat-ai.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/z-chat-ai"
---

## Executive Summary

**Z Chat AI** replaces linear AI chat scrollback with a navigable, tree-structured conversation canvas at `/canvas` (while `/` serves `LandingPage` and redirects automatically when `?thread=` or `?branch=` query parameters are present). Every branch renders as an interactive, draggable, and resizable chat window (default `360×480px`, resizable from `280×260px` to `760×900px`) with edges anchored directly to the assistant message where the fork originated.

The system pairs normalized graph persistence in PostgreSQL 18 (`LTREE`) with row-level stream concurrency locks, path-only ancestor context summarization, an idempotent append-only merge queue with exponential backoff and a Dead Letter Queue (DLQ), and a viewport-virtualized React Flow UI that persists spatial layout directly to Postgres.

---

## Role & Team Context

I architected and delivered Z Chat AI end-to-end as **Solo Engineer**:

- **Relational Graph Data Modeling:** Designed the 6-table PostgreSQL 18 schema (`threads`, `branches`, `messages`, `fork_events`, `edges`, `merge_events`) across 6 Alembic migrations, including a custom SQLAlchemy `LtreePath` type, keyset cursor pagination, and DB-enforced idempotency.
- **Streaming, Concurrency & Merge Engine:** Built the SSE streaming pipeline with partial-output recovery, `SELECT ... FOR UPDATE` branch stream locks, path-only `ContextService` summarization, and the durable FIFO `MergeQueueWorker` with exponential backoff and DLQ recovery.
- **Interactive Spatial Canvas:** Executed the pivot from a 3-column transcript view to canvas-native `ChatBranchNode` windows, later replacing Dagre with a zero-dependency spatial layout engine (`spatial-layout.ts`), debounced layout persistence, viewport virtualization, depth collapse, and `ResizeObserver` scroll-clamped fork handles.
- **Security, Observability & CI/CD:** Implemented per-request ownership guards with `authz.audit` logging, structured JSON `X-Request-Id` access logs, 8 `zchat_*` Prometheus counters, Sentry integration, and GitHub Actions CI (`pnpm typecheck`, Biome, Vitest, Ruff, `pytest`).

---

## Problem & Constraints

Exploring an unfamiliar topic along a main inquiry path (`A → B → C`) inevitably spawns tangents (`B.1`, `B.1.a`). Linear chat interfaces break down under four constraints:

1. **Orientation Collapse vs. Tab Sprawl:** Tangents bury the primary inquiry in scrollback, while separate browser tabs sever ancestor lineage. The interaction design targeted `≤ 2`-interaction re-entry via pan/zoom, minimap jump, breadcrumbs, or the history rail.
2. **Concurrent Stream & Fork Races:** Forking or merging a branch while an assistant response is actively streaming creates ambiguous parent history unless concurrency is enforced atomically at the database row and UI layers.
3. **Sibling Context Contamination & Token Ceilings:** Child branches must inherit their exact root-to-parent ancestor chain without leaking sibling detours or overflowing model context windows—and must degrade cleanly if summarization fails.
4. **Canvas DOM & Edge Geometry at Scale:** Rendering dozens of markdown chat windows simultaneously hurts frame rates, while anchoring SVG edges to individual assistant bubbles inside resizable scrollable cards causes edges to detach off-screen unless clamped dynamically to the scrollport.

---

## Architecture & Key Decisions

Z Chat AI separates a pure client-side React 19 / TypeScript 6 / Vite 8 SPA from an asynchronous FastAPI / Python 3.13 service backed by PostgreSQL 18. The frontend omits Redux or Zustand, partitioning state across **Zod-validated URL search params** (`/canvas?thread=<uuid>&branch=<id>`), **TanStack Query** server cache, and **local ephemeral UI state**.

<figure data-diagram-title="Z Chat AI Branching Canvas & Graph Persistence Architecture">
<svg viewBox="0 0 820 330" width="820" height="330" role="img" aria-label="Z Chat AI system architecture connecting React 19 Vite SPA with React Flow and custom spatial layout to FastAPI services, PostgreSQL 18 LTREE persistence, and OpenAI">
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
  <text x="136" y="90" text-anchor="middle" fill="#94A3B8" font-size="8.5">/ Landing · /canvas?thread=&amp;branch=</text>

  <rect x="32" y="112" width="208" height="46" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="136" y="132" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">TanStack Query Cache</text>
  <text x="136" y="148" text-anchor="middle" fill="#94A3B8" font-size="9">Keyset Cursors · Ancestor Prefetch</text>

  <rect x="32" y="170" width="208" height="62" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="136" y="193" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">React Flow + Spatial Layout</text>
  <text x="136" y="209" text-anchor="middle" fill="#BAE6FD" font-size="8.5">Draggable/Resizable Nodes · Depth Collapse</text>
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
  <text x="424" y="145" text-anchor="middle" fill="#BAE6FD" font-size="9">SELECT FOR UPDATE Lock · Layout Patch</text>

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
  <text x="698" y="129" text-anchor="middle" fill="#94A3B8" font-size="8.5">6 Tables · 6 Migrations</text>
  <text x="698" y="145" text-anchor="middle" fill="#94A3B8" font-size="8.5">Layout, Idempotency &amp; Cursors</text>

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
<figcaption>Decoupled React 19 + Vite 8 branching canvas SPA and FastAPI service backed by 6 PostgreSQL 18 LTREE tables (6 Alembic migrations), persisted spatial coordinates, row-locked SSE streaming, and a FIFO DLQ merge worker.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **6 normalized PostgreSQL 18 `LTREE` tables + append-only `merge_block`** | Mutable JSON conversation blobs | Accepted upfront Alembic migration discipline (6 migrations) to gain DB-enforced fork/merge idempotency, `SELECT ... FOR UPDATE` stream locks, and deterministic DLQ retries without JSON read-modify-write races. |
| **Custom zero-dependency `spatial-layout.ts` + persisted coordinates** | Dagre `LR` auto-layout with locked dragging | Removed Dagre after usability testing showed users wanted draggable, resizable windows (`pos_x`, `pos_y`, `width`, `height` in `0006_branch_layout_columns.py`, debounced `400ms`), accepting custom collision-avoidance math (`computeForkSpawnPosition`) and explicit auto-arrange (`computeTreeAutoArrangeLayout`). |
| **Pure Vite 8 + TanStack Router SPA** | TanStack Start SSR | Gave up SSR HTML rendering to eliminate hydration and DOM-measurement friction around React Flow and `ResizeObserver` fork-handle geometry. |
| **Per-request ownership guards (`403` masking + `authz.audit`)** | Multi-tenant ACL matrix in v1 | Enforced strict single-owner boundaries from day one without over-engineering collaborative sharing before the personal-learning workflow stabilized. |

---

## Graph Persistence, Stream Concurrency & Merge Pipeline

### Six Normalized PostgreSQL 18 (`LTREE`) Tables

Evolved across **6 Alembic migrations** (`0001_baseline_graph.py` through `0006_branch_layout_columns.py`), the schema enforces lineage, spatial layout, and idempotency directly in Postgres:

| Table | Purpose & Key Columns | Constraints & Indexes |
| --- | --- | --- |
| `threads` | Conversation root (`id` UUID, `owner_id` UUID, `created_at`) | Primary key `gen_random_uuid()` |
| `branches` | Tree nodes (`id` BigInt, `thread_id`, `parent_branch_id`, `path` `LTREE`, `is_streaming`, `pos_x`, `pos_y`, `width`, `height`) | `uq_branches_thread_path(thread_id, path)` |
| `messages` | Branch turns (`id` UUID, `branch_id`, `role`, `content`, `kind` `'chat' \| 'merge_block'`, `metadata_json`) | `ix_messages_branch_id_created_at(branch_id, created_at)` |
| `fork_events` | Fork audit & idempotency (`owner_id`, `source_branch_id`, `source_message_id`, `client_request_id`) | `uq_fork_events_idempotency(...)` |
| `edges` | Explicit parent→child topology (`parent_branch_id`, `child_branch_id`) | `uq_edges_parent_child(parent_branch_id, child_branch_id)` |
| `merge_events` | Durable merge queue (`target_branch_id`, `source_branch_id`, `idempotency_key`, `status`, `attempt_count`, `next_retry_at`, `dlq_at`) | `uq_merge_events_idempotency_key`, `ix_merge_events_status_next_retry_at` |

All list endpoints (`/threads`, `/branches`, `/messages`) validate paired `(after_created_at, after_id)` keyset cursors against an anchor row before executing SQL tuple comparisons. Duplicate fork or merge requests carrying the same `client_request_id` or `idempotency_key` catch `IntegrityError` and return `200 OK` (`existing: true`).

### Row-Locked Streaming, Adaptive Context & Append-Only Merges

- **Row-Locked SSE Streaming & Partial Recovery:** `StreamService.start_stream` acquires `SELECT ... FOR UPDATE` on the `Branch` row and commits `is_streaming = True` (released in a dedicated cleanup session `finally` block). Concurrent fork or merge calls reject with `409 STREAM_LOCK_ACTIVE` (`zchat_forks_rejected_stream_lock_total`), mirrored by `StreamLockStrip` UI disabling. Interrupted upstream streams persist accumulated tokens with `metadata_json: {"error": {"kind": "stream_interrupted"}}`.
- **Path-Only Adaptive Context:** `ContextService` walks `parent_branch_id` to the root (excluding sibling detours). Above `CONTEXT_TOKEN_THRESHOLD` (`8000`), the latest `12` turns stay verbatim while older prefix turns summarize via OpenAI—falling back to the last `6` prefix turns with a `summarizer_fallback` SSE warning and counter increment (`zchat_summarizer_fallbacks_total`) on summarizer failure.
- **Durable FIFO Merge Queue & DLQ:** Merging appends an immutable `merge_block` (`role="system"`, `kind="merge_block"`) into the parent. `MergeQueueWorker` drains `merge_events` in `(created_at ASC, id ASC)` FIFO order per parent, retrying transient conflicts with exponential backoff (`30s * 2^(attempt - 1)`) up to `5` attempts before transitioning to `dlq`—surfaced via 2-second polling and one-click `MergeDlqBanner` recovery.

---

## Interactive Spatial Canvas & Observability

- **Custom Spatial Engine & Persisted Windows:** `spatial-layout.ts` handles collision-free fork spawning (`computeForkSpawnPosition`) and deterministic tree auto-arrange (`computeTreeAutoArrangeLayout` with `96px` horizontal, `40px` vertical, and `24px` collision gaps). Nodes are draggable via `.chat-window-drag-handle` and resizable (`280–760 × 260–900px`, default `360×480px`), persisting coordinates to Postgres on a `400ms` debounce.
- **Scroll-Clamped Fork Handles & Virtualization:** `useForkHandleSync` tracks assistant bubble geometry via `ResizeObserver` and scroll listeners, clamping off-screen handles to `0%` or `100%` of the scrollport, skipping `≤0.5px` deltas, and batching `updateNodeInternals` in `requestAnimationFrame`. `<ReactFlow onlyRenderVisibleElements />` unmounts off-screen DOM, `filterBranchesForCollapse` folds subtrees past `CANVAS_COLLAPSE_DEPTH = 3`, double-`rAF` `fitView` respects `prefers-reduced-motion`, and mobile viewports (`<768px`) switch to a `Vaul` drawer with `44px` touch targets.
- **Ownership Guards & Telemetry:** Every endpoint enforces `authorize_thread_owner` / `authorize_branch_owner` (uniform `403 FORBIDDEN` masking + `authz.audit` logs), paired with `X-Request-Id` JSON access logs, 8 `zchat_*` Prometheus `/metrics/` counters, and PII-scrubbed Sentry reporting.

---

## Outcomes & Engineering Impact

- **17 Backend `pytest` Files + 33 Frontend `Vitest` Files in CI:** Backend integration suites test real Postgres transactions (table-truncated per test) across schema constraints, branch layout persistence (`test_api_branch_layout.py`), keyset cursors, ownership audit logs, concurrent idempotent forks, SSE streaming, summarizer fallbacks, and `MergeQueueWorker` backoff/DLQ transitions. Frontend Vitest suites verify SSE framing, scroll-clamped handle math, spatial layout, and 120-node synthetic tree depth collapse.
- **Append-Only Branch Synthesis Under Concurrency:** Combining `LTREE` materialized paths, `SELECT ... FOR UPDATE` stream locks, and FIFO `merge_block` queues eliminated race conditions between live streaming, concurrent forks, and child-to-parent merges.
- **Collision-Free Spatial Persistence & Clamped Edge Geometry:** Replacing Dagre with a zero-dependency spatial engine, debounced layout persistence, and `0.5px`-threshold scroll-clamped handles preserves readable canvas geometry across deep branching sessions.

### Trade-Offs, Limitations & What I'd Do Differently

- **Heuristic Token Counting:** `ContextService` estimates tokens via `max(1, total_chars // 4)` rather than model-exact `tiktoken`, which can mis-trigger summarization on code-heavy or CJK prompts.
- **Single-User Alpha Identity & Missing Browser E2E:** Auth currently relies on `X-User-Id` / `DEV_USER_ID` headers rather than OAuth/JWT sessions, and interaction-level Playwright E2E tests plus a summarization quality eval suite remain open gaps.
- **Deferred Operational Tooling & CI/Prod Postgres Parity:** No merge-queue incident runbook, 30/100/300-branch load harness, or safe-mode admin DLQ replay CLI has been built yet; additionally, CI runs against `postgres:16` while production Compose pins `pgvector/pgvector:pg18`, which should be aligned before relying on PG18-specific features.
