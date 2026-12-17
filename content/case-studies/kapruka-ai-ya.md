---
slug: "kapruka-ai-ya"
title: "Kapruka AI-ya"
tagline: "Multi-agent conversational commerce platform bridging Python LangGraph, remote Kapruka MCP, Vercel AI SDK v6 SSE, and gated click-to-pay checkout."
summary: "Solo-engineered multilingual AI shopping assistant for Kapruka.com—combining a deterministic LangGraph supervisor, custom Vercel AI SDK v6 SSE encoder, dual-schema Supabase Postgres state, non-blocking Ghiblify previews, and 134 automated pytest tests."
domain: "Conversational Commerce & Multi-Agent AI"
role: "Senior Full-Stack Engineer"
teamContext: "Solo Engineer (Architecture, Multi-Agent AI Backend, Streaming Protocol, Frontend UI & CI/CD)"
timeframe: "2026"
order: 3
featured: true
pillars:
  - "ai-systems"
  - "fullstack-frontend"
  - "backend-data"
  - "cloud-devsecops"
skills:
  - "LangGraph"
  - "OpenAI"
  - "Vercel AI SDK"
  - "MCP"
  - "AI Guardrails & Evals"
  - "Prompt Engineering"
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Python"
  - "FastAPI"
  - "PostgreSQL"
  - "SQLAlchemy"
  - "pytest"
  - "CI/CD"
  - "RBAC & Security"
highlights:
  - label: "Agent Orchestration"
    value: "LangGraph supervisor → custom SSE bridge"
  - label: "Transactional Safety"
    value: "5-gate MCP checkout · PgBouncer-safe PG"
  - label: "Backend Verification"
    value: "134 pytest cases across 33 test modules"
visibility: "open-source"
liveUrl: "https://kapruka-assistant.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/kapruka-challange"
---

## Executive Summary

**Kapruka AI-ya** is a full-stack, multi-agent conversational commerce platform built for [Kapruka.com](https://www.kapruka.com), Sri Lanka's largest e-commerce marketplace. An unauthenticated shopper can describe a gift request in **English, Singlish, Sinhala script, or Tamil/Tanglish** (*"birthday gift for my mum in Galle under 5000 rupees, delivered Friday"*), compare live catalog items via interactive in-chat product cards, inspect open-web review synthesis alongside Studio Ghibli–inspired arrival previews, manage a persistent cross-thread cart, validate delivery feasibility, and receive a price-locked click-to-pay guest checkout link inside one streaming thread.

The engineering focus was turning unstructured, multilingual gift intent into strict e-commerce API contracts without hallucinating prices, breaking stock guarantees, or exceeding Vercel's `maxDuration: 60` serverless envelope.

---

## Role & Team Context

I architected and delivered Kapruka AI-ya end-to-end as **Solo Engineer** for the Kapruka Agent Challenge:

- **Multi-Agent AI & MCP Integration:** Built the deterministic LangGraph routing supervisor, hand-rolled `discovery_agent` and `order_agent` loops, tiered OpenAI model configuration (`gpt-4o-mini` router vs. `gpt-4o` agents), sticky trilingual `PERSONA_BLOCK`, and lazy singleton remote Kapruka MCP client.
- **Custom Streaming Protocol Bridge:** Engineered the Python `StreamEncoder` multiplexing LangGraph `messages` and `custom` streams into Vercel AI SDK v6 (`x-vercel-ai-ui-message-stream: v1`) SSE frames, paired with `FastApiChatTransport` on the Next.js 16 client.
- **Hybrid State & Multi-Modal Pipeline:** Designed the dual-schema Supabase Postgres layer (5 Alembic domain migrations + `AsyncPostgresSaver` checkpoints), unified `CartService`, and decoupled `gpt-image-1` Ghiblify preview jobs with database-backed abuse caps.
- **Quality & Serverless Delivery:** Built the 134-test `pytest` seam suite with zero live external calls in CI, serialized production migration workflow, and two-project Vercel deployment (`kapruka-frontend` + `kapruka-backend`).

---

## Problem & Constraints

Four concrete constraints shaped the architecture:

1. **Unstructured Intent vs. Strict Commerce Contracts:** Shoppers think in occasions, budgets, and informal city names; Kapruka's checkout API requires canonical delivery cities, live stock checks, valid future delivery dates, recipient phone numbers, and exact product IDs.
2. **Grounding & Order Mutation Safety:** Inventing a price, stock state, or shipping fee breaks shopper trust. Every catalog fact had to originate from live MCP tool responses rather than LLM prose, and order creation had to remain gated behind explicit shopper confirmation.
3. **Structured UI Without Blocking Text Streams:** Streaming raw URLs forces users out of the conversation to compare items. The frontend needed interactive product cards, incremental loading skeletons, a live cart drawer, and visual arrival previews without blocking the text stream—all hydrating cleanly across reloads.
4. **Code-Switching Under Serverless & Pooler Limits:** Shoppers naturally mix English, Singlish, Sinhala, and Tamil/Tanglish, requiring a sticky localized voice with plain-text order totals—while running cleanly inside Vercel's `maxDuration: 60` window and Supabase PgBouncer transaction pooling.

---

## Architecture & Key Decisions

Kapruka AI-ya separates a Next.js 16 / React 19 frontend (`ai` v6, `@ai-sdk/react`, Clerk, Tailwind CSS v4) from a FastAPI / Python 3.13 backend executing a LangGraph `StateGraph` backed by Supabase Postgres and remote Kapruka MCP.

<figure data-diagram-title="Kapruka AI-ya Full-Stack Conversational Commerce Architecture">
<svg viewBox="0 0 820 370" width="820" height="370" role="img" aria-label="Kapruka AI-ya full-stack architecture connecting Next.js Vercel AI SDK frontend, FastAPI LangGraph backend, Kapruka MCP, Tavily, OpenAI, and Supabase">
  <defs>
    <marker id="kp-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="kp-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="370" rx="12" fill="#0F172A" />
  <rect x="18" y="20" width="212" height="222" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="32" y="40" fill="#38BDF8" font-size="10.5" font-weight="700">Frontend (Next.js 16 · Vercel)</text>

  <rect x="30" y="52" width="188" height="48" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="124" y="72" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Chat UI · Cards · Cart</text>
  <text x="124" y="88" text-anchor="middle" fill="#94A3B8" font-size="9">Product Cards &amp; Lightbox</text>

  <rect x="30" y="112" width="188" height="46" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="124" y="131" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">AI SDK v6 + Transport</text>
  <text x="124" y="147" text-anchor="middle" fill="#BAE6FD" font-size="9">useChat · FastApiChatTransport</text>

  <rect x="30" y="170" width="188" height="58" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="124" y="193" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">useGhiblifyPoll</text>
  <text x="124" y="210" text-anchor="middle" fill="#94A3B8" font-size="9">3s Polling (60s Cap) · Zero Block</text>

  <rect x="266" y="20" width="266" height="222" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="280" y="40" fill="#38BDF8" font-size="10.5" font-weight="700">Backend (FastAPI + Python 3.13 · Vercel)</text>

  <rect x="278" y="52" width="242" height="44" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="399" y="70" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">REST &amp; SSE Routers + Auth/Limits</text>
  <text x="399" y="86" text-anchor="middle" fill="#94A3B8" font-size="9">Guest Session / Clerk JWT · 24h Tiered Quotas</text>

  <rect x="278" y="106" width="118" height="60" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="337" y="129" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">LangGraph</text>
  <text x="337" y="145" text-anchor="middle" fill="#BAE6FD" font-size="9">Shopping</text>
  <text x="337" y="158" text-anchor="middle" fill="#BAE6FD" font-size="9">StateGraph</text>

  <rect x="404" y="106" width="116" height="60" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="462" y="129" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">StreamEncoder</text>
  <text x="462" y="145" text-anchor="middle" fill="#A7F3D0" font-size="9">AI SDK v1 SSE</text>
  <text x="462" y="158" text-anchor="middle" fill="#A7F3D0" font-size="9">Node Filtering</text>

  <rect x="278" y="176" width="118" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="337" y="198" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">CartService</text>
  <text x="337" y="214" text-anchor="middle" fill="#94A3B8" font-size="9">Shared Seam</text>

  <rect x="404" y="176" width="116" height="52" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="462" y="198" text-anchor="middle" fill="#FEF3C7" font-size="10.5" font-weight="600">Ghiblify Jobs</text>
  <text x="462" y="214" text-anchor="middle" fill="#FCD34D" font-size="9">Async Orchestrator</text>

  <rect x="568" y="20" width="234" height="222" rx="10" fill="#111827" stroke="#475569" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="582" y="40" fill="#94A3B8" font-size="10.5" font-weight="700">External AI &amp; Commerce</text>

  <rect x="580" y="52" width="210" height="52" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="685" y="74" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">Kapruka Remote MCP</text>
  <text x="685" y="90" text-anchor="middle" fill="#A7F3D0" font-size="9">Streamable-HTTP · Catalog &amp; Orders</text>

  <rect x="580" y="114" width="210" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="685" y="136" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">OpenAI API</text>
  <text x="685" y="152" text-anchor="middle" fill="#94A3B8" font-size="9">Tiered LLMs + gpt-image-1</text>

  <rect x="580" y="176" width="210" height="52" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="685" y="198" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Tavily Open-Web Search</text>
  <text x="685" y="214" text-anchor="middle" fill="#94A3B8" font-size="9">Product Review Synthesis</text>

  <rect x="18" y="268" width="784" height="84" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" />
  <text x="34" y="288" fill="#38BDF8" font-size="10.5" font-weight="700">Supabase Managed Infrastructure (Dual-Schema Postgres + Storage)</text>

  <rect x="34" y="298" width="246" height="42" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="157" y="316" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Postgres App Schema (5 Migrations)</text>
  <text x="157" y="331" text-anchor="middle" fill="#94A3B8" font-size="8.5">users · threads · messages · cart_items · ghiblify_jobs</text>

  <rect x="296" y="298" width="248" height="42" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="420" y="316" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">LangGraph AsyncPostgresSaver</text>
  <text x="420" y="331" text-anchor="middle" fill="#94A3B8" font-size="8.5">checkpoints · blobs · writes (PgBouncer Safe)</text>

  <rect x="560" y="298" width="226" height="42" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="673" y="316" text-anchor="middle" fill="#F1F5F9" font-size="10" font-weight="600">Supabase Storage</text>
  <text x="673" y="331" text-anchor="middle" fill="#94A3B8" font-size="8.5">ghiblify bucket (1024×1024 PNGs)</text>

  <line x1="230" y1="128" x2="262" y2="128" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#kp-arrow-sky)" />
  <line x1="266" y1="150" x2="234" y2="150" stroke="#10B981" stroke-width="1.5" marker-end="url(#kp-arrow-1)" />
  <line x1="532" y1="128" x2="564" y2="128" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-1)" />
  <line x1="399" y1="242" x2="399" y2="264" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-1)" />
</svg>
<figcaption>Decoupled serverless architecture bridging Next.js 16 (Vercel AI SDK v6) and FastAPI/LangGraph over custom SSE, backed by remote Kapruka MCP and dual-schema Supabase Postgres.</figcaption>
</figure>

### Deterministic Supervisor & LangGraph Topology

Instead of a single bloated ReAct prompt, the purchase funnel runs as a **deterministic routing supervisor** coordinating specialized sub-agents over a shared `ShoppingState`:

<figure data-diagram-title="Deterministic Supervisor & Multi-Agent LangGraph Topology">
<svg viewBox="0 0 820 300" width="820" height="300" role="img" aria-label="Kapruka AI-ya LangGraph topology routing from hydrate_cart through supervisor to clarify, discovery_agent, or order_agent, then extract_slots">
  <defs>
    <marker id="kp-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="kp-arrow-sky2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="300" rx="12" fill="#0F172A" />
  <circle cx="48" cy="48" r="16" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="48" y="52" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="700">START</text>

  <line x1="64" y1="48" x2="112" y2="48" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />

  <rect x="118" y="22" width="224" height="52" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="230" y="45" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">hydrate_cart</text>
  <text x="230" y="61" text-anchor="middle" fill="#94A3B8" font-size="9.5">Sync Postgres cart into ShoppingState</text>

  <line x1="342" y1="48" x2="394" y2="48" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#kp-arrow-sky2)" />

  <rect x="400" y="22" width="388" height="52" rx="8" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5" />
  <text x="594" y="45" text-anchor="middle" fill="#F1F5F9" font-size="11.5" font-weight="700">supervisor (Pure Router + First-Turn Gate)</text>
  <text x="594" y="61" text-anchor="middle" fill="#BAE6FD" font-size="9.5">Emits { route, reason } only · Bypasses LLM on Turn 1</text>

  <path d="M 460 74 L 460 98 L 146 98 L 146 118" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />
  <path d="M 594 74 L 594 98 L 410 98 L 410 118" fill="none" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#kp-arrow-sky2)" />
  <path d="M 674 74 L 674 118" fill="none" stroke="#10B981" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />

  <rect x="26" y="122" width="240" height="72" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="146" y="145" text-anchor="middle" fill="#F1F5F9" font-size="11.5" font-weight="700">clarify</text>
  <text x="146" y="162" text-anchor="middle" fill="#94A3B8" font-size="9.5">First Turn / Ask User / Done</text>
  <text x="146" y="178" text-anchor="middle" fill="#64748B" font-size="9">Structured Output + Partial-JSON Stream</text>

  <rect x="290" y="122" width="240" height="72" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" />
  <text x="410" y="145" text-anchor="middle" fill="#F1F5F9" font-size="11.5" font-weight="700">discovery_agent</text>
  <text x="410" y="162" text-anchor="middle" fill="#BAE6FD" font-size="9.5">Search · Drill-Down · Compare</text>
  <text x="410" y="178" text-anchor="middle" fill="#94A3B8" font-size="9">Hand-Rolled Loop · Kapruka MCP + Tavily</text>

  <rect x="554" y="122" width="240" height="72" rx="8" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
  <text x="674" y="145" text-anchor="middle" fill="#ECFDF5" font-size="11.5" font-weight="700">order_agent</text>
  <text x="674" y="162" text-anchor="middle" fill="#A7F3D0" font-size="9.5">Cart · Delivery · 5-Gate Checkout</text>
  <text x="674" y="178" text-anchor="middle" fill="#A7F3D0" font-size="9">Hand-Rolled Loop · MCP Order + Cart Tools</text>

  <path d="M 146 194 L 146 216 L 410 216 L 410 232" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />
  <line x1="410" y1="194" x2="410" y2="232" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />
  <path d="M 674 194 L 674 216 L 410 216" fill="none" stroke="#64748B" stroke-width="1.5" />

  <rect x="210" y="236" width="400" height="46" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5" />
  <text x="410" y="256" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="600">extract_slots (Structured Slot + Sticky lang_mode)</text>
  <text x="410" y="272" text-anchor="middle" fill="#94A3B8" font-size="9">Silently suppressed from user SSE stream via USER_FACING_NODES</text>

  <line x1="610" y1="259" x2="684" y2="259" stroke="#64748B" stroke-width="1.5" marker-end="url(#kp-arrow-2)" />

  <circle cx="708" cy="259" r="16" fill="#1E293B" stroke="#10B981" stroke-width="1.5" />
  <text x="708" y="263" text-anchor="middle" fill="#A7F3D0" font-size="9" font-weight="700">END</text>
</svg>
<figcaption>Deterministic supervisor routes across clarify, discovery_agent, and order_agent over shared ShoppingState, separating lightweight routing from tool-calling agents.</figcaption>
</figure>

`supervisor` emits only `{ route, reason }` on `gpt-4o-mini` and bypasses the LLM entirely on turn 1 to hit `clarify`. Both `discovery_agent` and `order_agent` run explicit hand-rolled `llm_call → tool_node → loop` cycles on `gpt-4o`, giving exact control over mid-step custom SSE events (`PRODUCTS_LOADING`, `PRODUCTS_AVAILABLE`), tool error recovery, and post-order cart clearing.

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **End-turn natural replies + `AsyncPostgresSaver`** | LangGraph `interrupt()` / `Command(resume=...)` | Kept the HTTP/SSE contract uniform (`POST /api/v1/threads/:id/messages` = one graph stream) with zero bespoke resume endpoints or frontend interrupt state machines. |
| **Split persistence (`cart_items` in Postgres; checkout slots in checkpointer)** | Storing everything in Postgres or everything in checkpoints | Accepted two persistence paths so the cart survives across threads and REST drawer mutations without LLM calls, while recipient/delivery slots stay scoped to one gift thread. |
| **Pass only latest user turn into `AsyncPostgresSaver` + `prepare_threshold=None`** | Replaying relational history every turn | Eliminated `add_messages` duplication while keeping relational `messages` JSONB `parts` for fast reload hydration; auto-detecting `:6543` / `pooler.supabase.com` prevents `psycopg3` prepared-statement errors under PgBouncer. |
| **Lazy singleton `MultiServerMCPClient`** | Eager MCP tool fetch in FastAPI `lifespan` | Accepted first-call cold latency on the initial tool turn so transient remote Kapruka MCP hiccups cannot crash serverless cold starts or `/api/v1/health` probes. |
| **Background `asyncio` Ghiblify task + Postgres jobs + 3s polling** | WebSockets or long-lived SSE keep-alive | Decoupled 20–40s `gpt-image-1` generation from the chat stream inside Vercel's `maxDuration: 60` envelope, accepting serverless lifecycle limits noted below. |

---

## Streaming Protocol, Hybrid State & Checkout Safety

### Bridging Python LangGraph to Vercel AI SDK v6

- **Custom `StreamEncoder`:** Multiplexes LangGraph's `stream_mode=["messages", "custom"]` into `x-vercel-ai-ui-message-stream: v1` frames (`start`, `start-step`, `data-step`, `data-products-loading`, `data-products`, `text-start`, `text-delta`, `text-end`, `finish-step`, `finish`, `[DONE]`).
- **Node-Level Visibility & Partial-JSON Streaming:** Checks `meta["langgraph_node"] in USER_FACING_NODES` to suppress internal `supervisor` and `extract_slots` tokens, while `clarify` diffs partial JSON chunks from `ClarifyResponse(message: str)` into standard `text-delta` frames.
- **Generative UI from Tool JSON:** `FastApiChatTransport` attaches guest/Clerk headers and `data-product-ref` drill-down payloads. Compact product cards, full-width detail cards paired with Tavily review synthesis, and loading skeletons render directly from Kapruka MCP payloads—never regex over LLM prose.

### Dual-Schema State, Ghiblify Guardrails & 5-Gate Checkout

- **Single-Source-of-Truth `CartService`:** `cart_items` enforces a null-safe unique constraint on `(user_id, product_id, icing_text)` (99/line cap). Both REST (`/api/v1/cart/*`) and `order_agent` tools wrap `CartService`, hydrating `ShoppingState.cart` on every turn and running **lazy live MCP refreshes** on drawer open (`?refresh=true`), `get_cart`, or pre-checkout to flag `price_changed` and `unavailable` lines.
- **Decoupled Ghiblify Previews:** Clicking a product card triggers an out-of-graph task generating two 1024×1024 watercolor scenes (*"At your door"* and *"Unboxing at home"*) via `gpt-image-1` into Supabase Storage. `ghiblify_jobs` enforces `(thread_id, product_id)` deduplication, max 3 products/thread, and rolling 24h caps (5/day guest, 10/day signed-in) with silent degradation and 3s `useGhiblifyPoll` polling (60s cap).
- **Mandatory 5-Gate Checkout & Identity:** Before invoking `kapruka_create_order` (the sole state-mutating external tool), `order_agent` runs: (1) live `get_cart` refresh blocking unavailable items, (2) canonical city resolution (`kapruka_list_delivery_cities`) and delivery feasibility check (`kapruka_check_delivery`) with verbatim perishable warnings, (3) optional gift-card note (max 300 chars or `"skip"`), (4) optional Sri Lankan "Excuse Hotline" message helper, and (5) an emoji-free itemized summary ending the turn—firing `kapruka_create_order` only after explicit confirmation and clearing the cart. `open_graph_multiplex_stream_with_retry` wraps the first chunk in a `tenacity` backoff loop, while unified `CurrentUserDep` serves guest sessions and Clerk JWTs behind rolling 24h message quotas (20 guest / 50 signed-in) and a sticky trilingual `PERSONA_BLOCK`.

---

## Outcomes & Engineering Impact

- **134 Automated `pytest` Tests Across 33 Modules (Zero Live External Calls in CI):** Dependency-injected `FakeModel`, `FakeTool`, and `ProductLookup` verify graph routing, first-turn `clarify`, 5-gate checkout invariants, SSE wire framing, `CartService` merge/refresh rules, Ghiblify abuse caps, and PgBouncer configuration against a real `postgres:16` service container on every PR.
- **Serialized Zero-Race Production Migrations:** GitHub Actions separates PR checks (`backend-ci`, `frontend-ci`) from `migrate-production.yml` (`concurrency: { group: migrate-production, cancel-in-progress: false }`), applying Alembic DDL and LangGraph checkpointer setup over `DATABASE_URL_DIRECT_PROD` before traffic hits updated serverless builds.
- **Bounded Serverless Execution:** Live product cards, persistent cross-thread cart sync, and gated click-to-pay checkout run reliably inside Vercel's `maxDuration: 60` envelope without long-lived stateful servers.

### Trade-Offs, Limitations & What I'd Do Differently

- **In-Process `asyncio.create_task` on Vercel Serverless:** Launching 20–40s `gpt-image-1` Ghiblify jobs inside `_background_tasks` (`job.py`) relies on the parent SSE request remaining alive long enough before Vercel freezes the container. Moving image generation onto a durable queue/workflow (Vercel Queues, QStash, or a dedicated worker) is the first reliability upgrade for production traffic.
- **No Automated Frontend Unit or E2E Tests in CI:** `frontend-ci` runs `pnpm lint` and `pnpm build`, leaving all 134 automated tests on the Python backend. Adding Vitest tests for `FastApiChatTransport` / `useGhiblifyPoll` and a Playwright golden-path suite would close the client regression gap.
- **Prompt-Enforced Checkout Gate Ordering:** While `get_cart` availability checks are enforced in code, the 5-gate sequence (especially gift-note and Excuse Hotline ordering) relies on `order_agent` prompt compliance rather than a hard-coded state machine that rejects `kapruka_create_order` until prior gates record completion in `ShoppingState`.
- **Housekeeping & v2 Hooks:** `backend/pyproject.toml` still declares an unused `deepagents>=0.6.10` dependency from early prototyping, and guest-to-registered cart merging via `register_merge_handler` is designed as a v2 extension hook rather than wired end-to-end.
