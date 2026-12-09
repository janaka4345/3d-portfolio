---
slug: "kapruka-ai-ya"
title: "Kapruka AI-ya"
tagline: "Production multi-agent conversational commerce platform bridging Python LangGraph, remote Kapruka MCP, Vercel AI SDK v6 SSE, and safe click-to-pay checkout."
summary: "An end-to-end multilingual AI shopping assistant built for Sri Lanka's largest e-commerce marketplace—combining a deterministic LangGraph supervisor, custom Vercel AI SDK v6 SSE stream encoder, dual-schema Supabase Postgres state, non-blocking Ghiblify previews, and 137 automated pytest tests."
domain: "Conversational Commerce & Multi-Agent AI"
role: "Senior Full-Stack Engineer"
teamContext: "Solo Engineer (End-to-End Architecture, Multi-Agent AI Backend, Streaming Protocol, Frontend UI & CI/CD)"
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
  - label: "Automated Tests"
    value: "137 pytest (33 modules)"
  - label: "Streaming Bridge"
    value: "LangGraph → AI SDK SSE"
  - label: "Checkout Safety"
    value: "5-gate MCP order flow"
visibility: "open-source"
liveUrl: "https://kapruka-assistant.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/kapruka-challange"
---

## Executive Summary

Most e-commerce AI chatbots stop at a stateless RAG wrapper: they hallucinate prices, forget what the shopper picked two turns ago, dump walls of markdown links, and abandon the user before checkout.

**Kapruka AI-ya** is a full-stack, multi-agent conversational commerce platform built for [Kapruka.com](https://www.kapruka.com). A shopper can arrive without logging in, type a vague request in **English, Singlish, Sinhala script, or Tamil/Tanglish** (*"birthday gift for my mum in Galle under 5000 rupees, delivered Friday"*), visually compare live catalog items via interactive in-chat product cards, drill down into any product with automated open-web review synthesis and Studio Ghibli–inspired arrival previews, manage a persistent cross-thread shopping cart, validate delivery dates and flat-rate shipping, and receive a price-locked click-to-pay guest checkout link—all inside a single streaming chat thread.

| Dimension | Implementation Highlights |
| --- | --- |
| **Architecture** | Decoupled Serverless Monorepo — Next.js 16 Frontend + FastAPI / LangGraph Backend |
| **AI & Agent Stack** | LangGraph (`StateGraph` + `AsyncPostgresSaver`), Tiered OpenAI Models, OpenAI `gpt-image-1`, Remote Kapruka MCP (Streamable-HTTP), Tavily Web Search |
| **Streaming Protocol** | Custom Python SSE `StreamEncoder` implementing Vercel AI SDK v6 (`x-vercel-ai-ui-message-stream: v1`) + custom `FastApiChatTransport` |
| **Data Layer** | Supabase PostgreSQL (Dual-Schema: 5 Alembic domain migrations + 4 LangGraph checkpoint tables), Supabase Storage |
| **Auth & Security** | Zero-friction Guest Sessions + Clerk JWT Auth, Unified `CurrentUserDep`, Rolling 24h Tiered Rate Limits |
| **Quality & Ops** | 137 Automated Backend Tests (33 `pytest` modules, zero live LLM/MCP calls in CI), GitHub Actions CI + Serialized Production Migrations, Vercel Serverless |
| **Codebase Scale** | 112 Commits across Backend, Frontend, Database, PRDs, and CI/CD Runbooks |

---

## Role & Team Context

I architected and delivered Kapruka AI-ya end-to-end as **Senior Full-Stack Engineer** for the Kapruka Agent Challenge, owning:

- **Multi-Agent AI & MCP Integration:** Designed the deterministic routing supervisor, hand-rolled `discovery_agent` and `order_agent` loops, tiered model strategy, sticky trilingual persona (`PERSONA_BLOCK`), and lazy singleton remote Kapruka MCP client.
- **Custom Streaming Protocol Bridge:** Engineered the Python `StreamEncoder` multiplexing LangGraph `messages` and `custom` streams into Vercel AI SDK v6 SSE frames, paired with `FastApiChatTransport` on the Next.js 16 client.
- **Hybrid State & Multi-Modal Pipeline:** Architected the dual-schema Supabase Postgres data layer (`CartService`, Alembic domain tables + `AsyncPostgresSaver` checkpoints) and the non-blocking background Ghiblify preview pipeline with database-backed abuse caps.
- **Quality & Serverless Delivery:** Built the 137-test `pytest` seam suite with zero live external calls in CI, serialized production migration workflow, and two-project Vercel deployment (`kapruka-frontend` + `kapruka-backend`).

---

## Problem & Constraints

Building a production shopping assistant for an established marketplace surfaced four hard constraints that generic LLM demos gloss over:

1. **Unstructured Intent vs. Strict Commerce Contracts:** Shoppers think in occasions, budgets, and local city aliases; Kapruka's checkout API requires canonical delivery cities, verified stock, valid future delivery dates, recipient phone numbers, and exact product IDs.
2. **Trust & Grounding:** Hallucinating a product price, stock state, or delivery fee immediately breaks user trust. Every catalog fact must come directly from live MCP tool responses—never LLM prose—and the system must never mutate an order without explicit shopper confirmation.
3. **UX Beyond Text Walls:** Streaming plain text URLs forces users to leave the chat to compare products. The UI needs structured, interactive product cards, incremental skeleton loaders, a live cart drawer, and visual delight—all hydrated cleanly across page reloads and pagination.
4. **Cultural & Linguistic Authenticity Under Serverless Limits:** Young Sri Lankan shoppers naturally code-switch across English, Singlish, Sinhala script, and Tamil/Tanglish, requiring a warm localized voice with crisp plain-text totals—while running cleanly inside bounded Vercel serverless execution windows (`maxDuration: 60`) and Supabase PgBouncer transaction pooling.

---

## Architecture & Key Decisions

### High-Level Full-Stack Architecture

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

### Multi-Agent LangGraph Topology

Rather than relying on a single bloated ReAct prompt or an uncontrolled parallel agent swarm, the conversational purchase funnel is modeled as a **deterministic routing supervisor** coordinating specialized agents over a shared `ShoppingState`.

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
<figcaption>Deterministic supervisor routes across clarify, discovery_agent, and order_agent over shared ShoppingState, using a tiered model strategy to optimize latency and token spend.</figcaption>
</figure>

- **Pure Router Supervisor & First-Turn Gate:** The supervisor emits only a structured `{ route, reason }` decision on a fast lightweight model (`SUPERVISOR_MODEL`) and never authors shopper-facing prose. On the very first turn (no prior assistant message), it bypasses the routing LLM entirely and jumps straight to `clarify`.
- **Hand-Rolled Sub-Agent Loops:** Both `discovery_agent` and `order_agent` run explicit `llm_call → tool_node → loop` cycles on a stronger reasoning model (`AGENT_MODEL`), giving exact control over mid-step custom SSE event emission (`PRODUCTS_LOADING`, `PRODUCTS_AVAILABLE`), tool error recovery, and post-order cart clearing.

### Key Architectural Trade-Offs

| Decision | Chosen Approach | Alternative Considered | Engineering Rationale |
| --- | --- | --- | --- |
| **Clarification & Checkout Pauses** | End-turn natural assistant reply + state restored via `AsyncPostgresSaver` | LangGraph `interrupt()` / `Command(resume=...)` | Keeps the HTTP/SSE contract 100% uniform (one user turn = one graph stream) without bespoke resume endpoints or client state machines. |
| **Ghiblify Delivery on Serverless** | Background `asyncio` task + Postgres job table + 3s frontend polling | WebSockets / long-lived SSE keep-alive | Vercel serverless functions are bounded (`maxDuration: 60`); decoupling image generation avoids blocking chat streams across stateless invocations. |
| **Cart vs. Checkout Slots Storage** | Cart in Postgres (`cart_items`); recipient/delivery/sender in checkpointer | All state in Postgres, or all in checkpointer | Cart must be user-scoped and shared across threads and the UI drawer; delivery/recipient details are naturally scoped to one gift conversation. |
| **MCP Client Lifecycle** | Lazy singleton initialized on first async tool call with in-memory cache | Eager tool fetch during FastAPI `lifespan` startup | Prevents transient remote MCP server hiccups from failing serverless cold starts or taking down health checks. |

---

## Streaming Protocol, Hybrid State & Multi-Modal Pipeline

### Bridging Python LangGraph to Vercel AI SDK v6 (`useChat`)

- **Custom `StreamEncoder`:** Multiplexes LangGraph's `stream_mode=["messages", "custom"]` into `x-vercel-ai-ui-message-stream: v1` SSE frames (`start`, `start-step`, `data-step`, `data-products-loading`, `data-products`, `text-start`, `text-delta`, `text-end`, `finish-step`, `finish`, `[DONE]`).
- **Node-Level Visibility & Partial-JSON Streaming:** Checks `meta["langgraph_node"] in USER_FACING_NODES` to suppress internal tokens from `supervisor` and `extract_slots`, while `clarify` diffs partial JSON chunks from `ClarifyResponse(message: str)` into `assistant_message_delta` events mapped onto standard `text-delta` frames.
- **Generative UI from Tool JSON (Never Regex):** `FastApiChatTransport` attaches guest/Clerk session headers and `data-product-ref` drill-down payloads. Compact product cards (horizontal snap-scroll on mobile, 2-column grid on desktop), full-width detail cards paired with Tavily review synthesis, and incremental loading skeletons render directly from Kapruka MCP OpenAPI payloads.

### Dual-Schema Postgres State & Non-Blocking "Ghiblify" Previews

- **Single-Source-of-Truth `CartService`:** Cart items live in Postgres (`cart_items`) with a null-safe unique constraint on `(user_id, product_id, icing_text)` and a 99/line cap. Both REST (`/api/v1/cart/*`) and `order_agent` tools wrap `CartService`, which hydrates `ShoppingState.cart` before each turn and performs **lazy live Kapruka MCP refreshes** on drawer open (`?refresh=true`), `get_cart`, or pre-checkout—flagging `price_changed` and `unavailable` lines cleanly.
- **Clean Checkpointer & PgBouncer Compatibility:** Passes only the latest user message into `AsyncPostgresSaver` (eliminating `add_messages` duplication) while automatically setting `prepare_threshold=None` when Supabase transaction-mode pooler URLs (`:6543` / `pooler.supabase.com`) are detected.
- **Decoupled Multi-Modal Ghiblify Pipeline:** Clicking a product card (`data-product-ref`) triggers a background task outside LangGraph that generates two 1024×1024 watercolor scenes (*"At your door"* and *"Unboxing at home"*) concurrently via `gpt-image-1` and uploads them to Supabase Storage. `ghiblify_jobs` enforces `(thread_id, product_id)` deduplication, max 3 products/thread, and rolling 24h caps (5/day guest, 10/day signed-in) with silent degradation and 3s frontend polling (`useGhiblifyPoll`).

---

## Checkout Safety Gates & Quality Engineering

- **Mandatory 5-Gate Checkout Sequence:** `kapruka_create_order` is the sole state-mutating external tool. Before invoking it, `order_agent` enforces: (1) live `get_cart` refresh blocking unavailable lines, (2) canonical city resolution (`kapruka_list_delivery_cities`) and delivery feasibility check (`kapruka_check_delivery`) with verbatim perishable warnings, (3) optional gift-card note gate (max 300 chars or `"skip"`), (4) optional culturally resonant "Excuse Hotline" coaching gate, and (5) explicit emoji-free itemized confirmation ending the turn—firing `kapruka_create_order` only after subsequent explicit confirmation and clearing the cart automatically.
- **Pre-First-Byte Retries & Zero-Friction Identity:** `open_graph_multiplex_stream_with_retry` wraps the first chunk in a `tenacity` backoff loop (returning clean `502 llm_upstream_error` without persisting broken rows). Shoppers start immediately via guest sessions behind unified `CurrentUserDep` + Clerk JWT support, extensible `register_merge_handler` account linking, and rolling 24h message quotas.
- **Trilingual "Kapruka AI-ya" Persona:** A centralized `PERSONA_BLOCK` maintains a warm Sri Lankan big-brother voice with sticky `lang_mode` (`singlish`, `sinhala`, `tanglish`/Tamil), curated slang intensity caps (1–2 words/message), and strict plain-text formatting for prices and order confirmations.

---

## Outcomes & Engineering Impact

- **137 Automated `pytest` Tests Across 33 Modules (Zero Live External Calls in CI):** Dependency-injected `FakeModel`, `FakeTool`, and `ProductLookup` verify externally observable seams—graph routing, first-turn clarify, 5-gate checkout invariants, SSE wire framing, `CartService` merge/refresh rules, Ghiblify abuse caps, and PgBouncer pooler configuration—running against a real `postgres:16` service container on every PR.
- **Serialized Zero-Race Production Migrations:** GitHub Actions separates PR verification (`backend-ci` + `frontend-ci`) from `migrate-production.yml` (`concurrency: { group: migrate-production, cancel-in-progress: false }`), applying Alembic migrations and LangGraph checkpointer setup over `DATABASE_URL_DIRECT_PROD` before traffic hits updated serverless builds.
- **End-to-End Conversational Commerce Under Serverless Constraints:** Delivered live product cards, persistent cross-thread cart synchronization, non-blocking multi-modal image previews, and deterministic checkout safety inside Vercel's `maxDuration: 60` envelope across 112 commits.
