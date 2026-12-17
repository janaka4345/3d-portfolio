---
slug: "3d-developer-portfolio"
title: "3D Interactive Developer Portfolio"
tagline: "Dual-experience developer portfolio pairing a playable WebGL & Rapier WASM 3D Experience with a route-isolated, zero-JS Static Portfolio."
summary: "Next.js 16 and React 19 application uniting a playable third-person 3D Experience (3,169.5 KB across 8 GLB assets, zero-re-render Zustand frame loop, and proxied in-world GitHub billboards) with a route-isolated, build-time validated Static Portfolio."
domain: "Interactive 3D Graphics & Full-Stack Web Engineering"
role: "Solo Full-Stack Engineer & 3D Technical Artist"
teamContext: "Solo Engineer (3D Modeling/Pipeline, WebGL & Physics Runtime, Next.js 16 Architecture, SEO & DevOps)"
timeframe: "2025–2026"
order: 10
featured: false
pillars:
  - "fullstack-frontend"
  - "cloud-devsecops"
skills:
  - "Three.js"
  - "React Three Fiber"
  - "Rapier Physics"
  - "WebGL"
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "SEO & Core Web Vitals"
  - "Docker"
  - "Playwright"
  - "CI/CD"
highlights:
  - label: "Route-Isolated Shell"
    value: "Zero-JS RSC /portfolio + WebGL teardown"
  - label: "Real-Time 3D Runtime"
    value: "Rapier WASM + imperative useFrame loop"
  - label: "Lean 3D Asset Budget"
    value: "3.10 MB total across 8 binary GLBs"
visibility: "open-source"
liveUrl: "https://janakakariyawasam.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/3d-portfolio"
---

## Executive Summary

**3D Interactive Developer Portfolio** ([janakakariyawasam.orynlabs.site](https://janakakariyawasam.orynlabs.site/)) unifies two intentionally separated web experiences inside a single **Next.js 16 / React 19** codebase:

1. **3D Experience (`/`):** A playable third-person WebGL and Rapier WebAssembly physics showcase spanning three interactive zones—**Home** (animated 3D avatar studio), **Skill City** (explorable 3D environment), and **Project Space** (a 3D gallery projecting live applications beside their GitHub repositories onto dual in-world billboards)—backed by upfront WebGL capability checks and graceful fallback routing.
2. **Static Portfolio (`/portfolio` & `/portfolio/[slug]`):** A pure React Server Component section compiled from Zod-validated Markdown and inline SVG blueprints at build time, strictly isolated from Three.js, Rapier, Framer Motion, and Zustand client bundles for fast reading and search-engine discoverability.

---

## Role & Team Context

I designed, modeled, engineered, and modernized this portfolio end-to-end as **Solo Full-Stack Engineer & 3D Technical Artist**:

- **Real-Time 3D & Physics Runtime:** Built the quaternion character controller, exponential chase camera, 5-clip skeletal animation state machine, unified desktop/mobile input bus, WebGL fallback boundary, and 8-asset `.glb` pipeline.
- **Dual-Experience App Router Architecture:** Engineered the layout boundary isolating `app/(experience)` from the pure-RSC `app/portfolio` pipeline (`gray-matter`, `unified`/`remark`/`rehype`, Zod validation, dynamic `opengraph-image.tsx` routes, and inline SVG blueprints).
- **In-World Proxies, Modernization & Delivery:** Implemented the 6 same-origin GitHub `rewrites()` with sandboxed `srcDoc` 3D projection, `POST /api/contactForm`, the Playwright React 19 regression harness, the SHA-256 anonymization prebuild check, and dual Vercel + Alpine Docker packaging.

---

## Problem & Constraints

Combining real-time 3D WebGL graphics and SEO-grade engineering **Case Study** pages inside one Next.js repository introduced five competing constraints:

1. **Strict Bundle Isolation & Memory Teardown:** Visitors and crawlers landing on `/portfolio` should never download or hydrate Three.js, Rapier WASM, Framer Motion, or client form bundles—and leaving `/` for `/portfolio` must cleanly release GPU buffers, WebGL contexts, and WASM linear memory.
2. **SSR vs. Browser-Only WebGL & Graceful Degradation:** App Router executes Server Components by default, whereas Three.js and Rapier require browser globals, staged progressive mounting, and an explicit fallback path when WebGL is unavailable or crashes.
3. **Real-Time Frame Budget vs. React Reconciliation:** Mutating React state inside `useFrame` triggers tree-wide re-renders and frame drops, especially on mobile GPUs.
4. **Embedding Live Deployments & GitHub in 3D Space:** GitHub sends `X-Frame-Options: deny` / `frame-ancestors 'none'`, and executing GitHub's own client scripts inside a proxied iframe mutates browser history and breaks embedded state.
5. **Cross-Device Controls & Asset Payload:** Desktop `WASD` movement fails on mobile viewports without touch-native input and wider camera framing, while unoptimized 3D worlds quickly balloon past tens of megabytes.

---

## Architecture & Key Decisions

A thin pure-RSC root layout (`app/layout.tsx`) shares only `SITE_URL` metadata and `globals.css` across two isolated route trees: `app/(experience)` for the **3D Experience** and `app/portfolio` for the **Static Portfolio**.

<figure data-diagram-title="Dual-Experience Next.js 16 Shell & WebGL Runtime">
<svg viewBox="0 0 820 390" width="820" height="390" role="img" aria-label="3D Interactive Developer Portfolio architecture showing pure-RSC root layout isolating the 3D Experience WebGL and Rapier runtime from the zero-JS Static Portfolio pipeline">
  <defs>
    <marker id="dp-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
    </marker>
    <marker id="dp-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="390" rx="12" fill="#0F172A" />

  <rect x="18" y="16" width="784" height="44" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="1.2" />
  <text x="410" y="35" text-anchor="middle" fill="#F1F5F9" font-size="11" font-weight="700">Thin Pure-RSC Root Shell — app/layout.tsx (Zero Client Imports · Shared SITE_URL Metadata)</text>
  <text x="410" y="50" text-anchor="middle" fill="#94A3B8" font-size="9">Full-Document &lt;a href&gt; Navigation Bridge Between / and /portfolio (Clean WebGL &amp; WASM Teardown)</text>

  <rect x="18" y="76" width="532" height="296" rx="10" fill="#111827" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="32" y="96" fill="#38BDF8" font-size="10.5" font-weight="700">3D Experience Route Group — app/(experience) at /</text>

  <rect x="32" y="108" width="242" height="54" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="153" y="128" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">HomeLoader + HomeClient</text>
  <text x="153" y="144" text-anchor="middle" fill="#94A3B8" font-size="8.6">dynamic(ssr: false) · 2s Curtain · WebGLFallback</text>

  <rect x="290" y="108" width="246" height="54" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="413" y="128" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">2D Overlays &amp; Unified Input</text>
  <text x="413" y="144" text-anchor="middle" fill="#94A3B8" font-size="8.6">Navbar · TouchInput D-Pad · Telepad · SkipLink</text>

  <rect x="32" y="178" width="242" height="92" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="153" y="200" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">Imperative WebGL &amp; Rapier Loop</text>
  <text x="153" y="217" text-anchor="middle" fill="#BAE6FD" font-size="9">World · ErrorBoundary · useFrame</text>
  <text x="153" y="233" text-anchor="middle" fill="#BAE6FD" font-size="8.8">Quaternion Kinematics &amp; Chase Cam</text>
  <text x="153" y="249" text-anchor="middle" fill="#BAE6FD" font-size="8.8">8 GLBs (3,169.5 KB) · 5 Anim Clips</text>

  <rect x="290" y="178" width="246" height="92" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="413" y="200" text-anchor="middle" fill="#FEF3C7" font-size="10.5" font-weight="700">4 Active Zustand Stores</text>
  <text x="413" y="217" text-anchor="middle" fill="#FCD34D" font-size="9">useStateEngine · useCharacterAction</text>
  <text x="413" y="233" text-anchor="middle" fill="#FCD34D" font-size="8.8">useCarouselStore · useAnimationStore</text>
  <text x="413" y="249" text-anchor="middle" fill="#94A3B8" font-size="8.5">Imperative .getState() (Zero Re-Render)</text>

  <rect x="32" y="286" width="504" height="70" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="284" y="308" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Next.js Server Rewrites &amp; Contact Route Handler</text>
  <text x="284" y="325" text-anchor="middle" fill="#94A3B8" font-size="9">6 GitHub Reverse Proxies → Sandboxed srcDoc 3D Mesh Projection</text>
  <text x="284" y="341" text-anchor="middle" fill="#94A3B8" font-size="8.8">POST /api/contactForm (Shared Zod Schema + Nodemailer SMTP)</text>

  <rect x="568" y="76" width="234" height="296" rx="10" fill="#111827" stroke="#10B981" stroke-width="1.2" stroke-dasharray="5 3" />
  <text x="582" y="96" fill="#10B981" font-size="10.5" font-weight="700">Static Portfolio — app/portfolio</text>

  <rect x="582" y="108" width="206" height="62" rx="6" fill="#064E3B" stroke="#10B981" />
  <text x="685" y="129" text-anchor="middle" fill="#ECFDF5" font-size="10.5" font-weight="700">100% Pure RSC Routes</text>
  <text x="685" y="145" text-anchor="middle" fill="#A7F3D0" font-size="9">/portfolio &amp; /portfolio/[slug]</text>
  <text x="685" y="159" text-anchor="middle" fill="#A7F3D0" font-size="8.5">Zero 3D / Motion / Form Client JS</text>

  <rect x="582" y="184" width="206" height="86" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="685" y="206" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">Build-Time Content Pipeline</text>
  <text x="685" y="223" text-anchor="middle" fill="#94A3B8" font-size="8.8">content/case-studies/*.md</text>
  <text x="685" y="239" text-anchor="middle" fill="#94A3B8" font-size="8.8">Zod Schema &amp; Taxonomy Gate</text>
  <text x="685" y="255" text-anchor="middle" fill="#94A3B8" font-size="8.5">unified / remark / rehype + Inline SVG</text>

  <rect x="582" y="286" width="206" height="70" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="685" y="308" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">CWV &amp; Governance Gates</text>
  <text x="685" y="325" text-anchor="middle" fill="#94A3B8" font-size="8.8">Space Grotesk + Inter · Dynamic OG</text>
  <text x="685" y="341" text-anchor="middle" fill="#94A3B8" font-size="8.5">SHA-256 Redaction Prebuild Check</text>

  <line x1="284" y1="60" x2="284" y2="74" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#dp-arrow-sky)" />
  <line x1="685" y1="60" x2="685" y2="74" stroke="#10B981" stroke-width="1.5" marker-end="url(#dp-arrow-1)" />
  <line x1="153" y1="162" x2="153" y2="174" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#dp-arrow-sky)" />
  <line x1="290" y1="224" x2="276" y2="224" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#dp-arrow-1)" />
  <line x1="413" y1="162" x2="413" y2="174" stroke="#64748B" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
  <line x1="153" y1="270" x2="153" y2="282" stroke="#64748B" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
  <line x1="685" y1="184" x2="685" y2="174" stroke="#10B981" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
</svg>
<figcaption>Route-isolated dual-experience architecture: app/(experience) encapsulates the staged WebGL &amp; Rapier runtime with graceful fallback, while app/portfolio serves statically compiled, zero-client-JS Case Study pages.</figcaption>
</figure>

### Key Architectural Trade-Offs

| Decision | Rejected Alternative | Trade-Off Accepted |
| --- | --- | --- |
| **Route-group layout isolation (`app/(experience)` vs. `app/portfolio`)** | Single shared root layout | Moving `<Navbar />`, `<Toaster />`, and `Poppins` out of `app/layout.tsx` (plus `import type` for `CameraControls` in `store/statEngine.ts`) keeps `app/portfolio` pure RSC; accepted duplicating shell chrome between experiences. |
| **Full-document `<a href>` bridge between `/` and `/portfolio`** | Next.js `<Link>` client navigation | Sacrificed SPA transition speed at the boundary to guarantee WebGL context and Rapier WASM teardown and prevent `/portfolio` from prefetching 3D chunks. |
| **Same-origin `rewrites()` + script-disabled `srcDoc`** | Static screenshots or third-party proxy | Preserved live, scrollable GitHub previews inside 3D screens without `X-Frame-Options` errors or history hijacking; accepted disabling GitHub JS widgets by omitting `allow-scripts`. |
| **Conditional `output: process.env.VERCEL ? undefined : 'standalone'`** | Separate deploy branches or Docker-only | Bypassed Next.js 16.3's `next-server.js.nft.json` Vercel conflict while keeping the non-root (`uid 1001`) `node:24-alpine` Docker build; accepted an env-switched build config. |

---

## Real-Time 3D Physics, In-World Billboards & WebGL Resilience

- **Rapier Kinematics & Zero-Re-Render Loop:** The avatar runs inside a dynamic `@react-three/rapier` `RigidBody` (`lockRotations`, `CapsuleCollider` `[0.5, 0.5]`). `characterController.ts` reads `useCharacterAction.getState()` imperatively inside `useFrame` (zero React re-renders across the 4 active stores: `useStateEngine`, `useCharacterAction`, `useCarouselStore`, `useAnimationStore`), rotates delta-scaled velocity with axis-angle Y quaternions to prevent gimbal lock, and smooths the chase camera exponentially (`t = 1.0 - Math.pow(0.001, delta)`). `PlayerAvatar2.tsx` binds five `.glb` clips onto `avatarcompreed.glb`—cycling three idle clips with 2-second crossfades on `home` and blending `idle` ↔ `walking2` with 1-second crossfades during exploration.
- **Sandboxed `srcDoc` Billboards & Telepad:** Inside `billBox.glb`, two angled screens project live apps (`1660×1140`) beside GitHub repositories (`850×1300`) via `@react-three/drei`'s `<Html transform center distanceFactor={0.2}>`. Six `next.config.mjs` `rewrites()` proxy GitHub HTML onto the same origin, and `GithubIframe.tsx` renders it inside `<iframe srcDoc={html} referrerPolicy="no-referrer" sandbox="allow-same-origin" loading="lazy" />`. Stepping onto the cyan telepad fires Rapier `onCollisionEnter` to open `RedirectOverlay`.
- **Touch Input & Shipped WebGL Resilience:** Mobile viewports (`lg:hidden`) mount `TouchInput.tsx` writing to `useCharacterAction`, paired with wider camera framing (`distance 3` vs `2.1`, `touchAction: 'none'`). `HomeLoader.tsx` loads `HomeClient.tsx` via `next/dynamic(..., { ssr: false })` behind a 2-second staged mount curtain (`/lebombo_placeholder.jpg`), while `World.tsx` checks `isWebGLAvailable()` upfront and wraps `<Canvas>` in `<WebGLErrorBoundary>`, falling back cleanly to `<WebGLFallback />`, `<SkipToPortfolioLink />`, and `<MobilePortfolioNudge />`.

---

## 3D Asset Budget, Static Portfolio Pipeline & Modernization

### 3,169.5 KB Total GLB Budget Across 8 Assets

| Asset | Role | Size |
| --- | --- | --- |
| `skillCity.glb` | Explorable animated Skill City environment | 1,892.2 KB |
| `avatarcompreed.glb` | Compressed playable 3D character mesh | 443.2 KB |
| `F_Standing_Idle_Variations_003.glb` + 2 expressive clips | Home studio idle animation variations (`#1`–`#3`) | 532.1 KB |
| `idle.glb` + `walking2.glb` | Exploration standing idle & locomotion walk cycle | 234.6 KB |
| `billBox.glb` | Project Space gallery, walls, dual screens & telepad | 67.6 KB |
| **Total 3D GLB Payload** | **All 3D scenes, avatar & 5 skeletal animations** | **3,169.5 KB (`3,245,576 bytes`, ~3.10 MB)** |

Conditional scene mounting (`Map` and `BillboardCarasoul` mount only when active) and `<Preload all />` keep active draw calls and physics colliders bounded.

### Next.js 16 Modernization & Build-Time Validated Static Portfolio

- **React 19 Regression Harness & Dual-Target Build:** Upgrading to **Next.js 16.3.4 / React 19.2.4 / R3F 9.7 / Drei 10.7 / Rapier 2.2 / Three.js 0.170 / Node 24 / pnpm 12** surfaced `ReactCurrentOwner` reconciler crashes; a headless Playwright script (`scripts/repro-react-current-owner.mjs`) waits past the 2-second mount curtain and fails non-zero on runtime errors. Packaging targets both Vercel serverless and a non-root (`uid 1001`) multi-stage `node:24-alpine` Docker image.
- **Zero-JS Static Portfolio & Anonymization Gate:** Every **Project** and **Case Study** Markdown file validates at build time against a discriminated-union Zod schema (`open-source` vs `anonymized`), curated **Skill Pillar** taxonomy, mandatory 5-section H2 spine, and explicit inline `<svg>` `width`/`height` attributes (paired with `Space Grotesk` + `Inter` font-fallback metrics to prevent layout shift). Dynamic `opengraph-image.tsx` routes serve social cards for `/portfolio` and `/portfolio/[slug]`, while `scripts/verify-anonymization.mjs` runs in `prebuild` against committed SHA-256 n-gram hashes with zero plaintext forbidden terms in git.

---

## Outcomes & Engineering Impact

- **Isolated Dual-Experience Architecture:** Visitors can explore the playable ~3.10 MB WebGL and WASM **3D Experience** at `/`—engineered for smooth real-time interaction via imperative `useFrame` reads and protected by WebGL fallback boundaries—or read statically compiled **Case Study** pages at `/portfolio` with zero 3D bundle leakage and explicit inline SVG dimensions to prevent layout shift.
- **Live In-World Project Previews:** Same-origin server rewrites, script-isolated `srcDoc` projection, and Rapier telepad collisions turned 3D gallery surfaces into interactive dual-screen **Project** showcases.
- **Automated Content & Runtime Gates:** Headless Playwright React 19 boot checks, build-time Zod/taxonomy/redaction gates, and dual Vercel + Alpine Docker standalone packaging keep both experiences deployable from one repository.

### Trade-Offs, Limitations & What I'd Do Differently

- **`<StrictMode>` Disabled & Per-Frame Allocations:** `<StrictMode>` is disabled in `3dComponents/World.tsx` because `characterController.ts` stores mutable vectors (`velocity`, `currentPosition`, `currentLookAt`) at module scope; the loop also allocates `new Vector3()`/`new Quaternion()` and calls `state.camera.updateProjectionMatrix()` every frame. Moving controller state into `useRef`-scoped scratch objects would re-enable `<StrictMode>` and remove per-frame GC pressure.
- **`/api/contactForm` Hardening:** `app/api/contactForm/route.ts` interpolates inputs directly into HTML without entity escaping, leaves a placeholder `text: "test string"`, returns HTTP `400` on SMTP errors instead of `500`/`502`, and lacks rate limiting or honeypot/Turnstile protection.
- **Uncompressed Asset & Dead Store Files:** `skillCity.glb` (`1,892.2 KB`, ~60% of the 3D payload) lacks Draco/KTX2 compression, and two unused legacy files (`store/cameraStore.ts`, `store/pageStore.ts`) remain in `store/`.
- **Narrow E2E & Telemetry Scope:** Playwright currently tests only the React 19 boot regression—not 3D zone transitions, carousel navigation, or contact API validation—and no automated FPS or Lighthouse telemetry is wired into CI yet.
