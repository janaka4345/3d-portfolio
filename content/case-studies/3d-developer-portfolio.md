---
slug: "3d-developer-portfolio"
title: "3D Interactive Developer Portfolio"
tagline: "Dual-experience developer portfolio pairing a playable 60 FPS WebGL & Rapier WASM 3D Experience with a route-isolated, zero-JS Static Portfolio."
summary: "A Next.js 16 and React 19 application uniting a playable third-person 3D Experience (~3.10 MB across 8 GLB assets, imperative 60 FPS Zustand frame loop, and proxied in-world GitHub billboards) with a strictly isolated, build-time validated Static Portfolio targeting 100/100 Core Web Vitals."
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
  - label: "3D Asset Budget"
    value: "~3.10 MB across 8 GLBs"
  - label: "Frame Loop"
    value: "60 FPS zero-re-render"
  - label: "Dual Architecture"
    value: "3D WebGL + Zero-JS SSG"
visibility: "open-source"
liveUrl: "https://janakakariyawasam.orynlabs.site/"
repoUrl: "https://github.com/janaka4345/3d-portfolio"
---

## Executive Summary

Most developer portfolios choose between creative graphics that penalize load times and fast static pages that cannot showcase real-time rendering craftsmanship. **3D Interactive Developer Portfolio** ([janakakariyawasam.orynlabs.site](https://janakakariyawasam.orynlabs.site/)) unifies both inside a single route-isolated Next.js 16 application through a dual-experience architecture:

1. **3D Experience (`/`)**: A playable third-person WebGL and Rapier WebAssembly physics showcase spanning three interactive zones—**Home** (animated 3D avatar studio), **Skill City** (explorable 3D environment), and **Project Space** (a 3D gallery projecting live applications alongside their GitHub repositories onto dual in-world billboards).
2. **Static Portfolio (`/portfolio` & `/portfolio/[slug]`)**: A pure React Server Component section compiled from Zod-validated Markdown and inline SVG blueprints at build time, isolated from all Three.js, Rapier, Framer Motion, and Zustand client bundles to target 100% Core Web Vitals and search-engine discoverability.

| Dimension | Implementation & Outcome |
| --- | --- |
| **Dual-Experience Isolation** | Thin pure-RSC `app/layout.tsx` isolates `app/(experience)` (WebGL, WASM, Framer Motion, `Poppins`, client overlays) from `app/portfolio` (zero-JS RSC, variable `Space Grotesk` + `Inter`, full-document `<a href>` teardown bridge) |
| **3D Engine & Physics** | React Three Fiber 9 + Three.js 0.170 + `@react-three/rapier` WASM physics with quaternion kinematics, exponential chase camera, and 5-clip skeletal animation state machine |
| **Zero-Re-Render Frame Loop** | Imperative Zustand reads (`store.getState()`) inside `useFrame` decouple 60 FPS physics, camera damping, and animation crossfades from React reconciliation |
| **In-World Live Billboards** | Solved GitHub `X-Frame-Options` restrictions via Next.js server-side `rewrites()` + script-free sandboxed `srcDoc` iframes projected onto 3D meshes + Rapier telepad trigger |
| **Lean 3D Asset Budget** | Complete 3D avatar, 5 skeletal animation clips, animated Skill City map, and Project Space gallery ship in **~3.10 MB total** (3,169.7 KB) across 8 binary `.glb` assets |
| **Modernization & DevOps** | Next.js 16.3.4 / React 19.2.4 / Node 24 / pnpm 12, headless Playwright React 19 regression harness, anonymization prebuild verifier, and dual-target Vercel + Alpine Docker standalone build |

---

## Role & Team Context

I designed, modeled, engineered, and modernized this portfolio end-to-end as **Solo Full-Stack Engineer & 3D Technical Artist**, owning:

- **Real-Time 3D & Physics Runtime:** Built the custom quaternion character controller, frame-rate-independent exponential chase camera, 5-clip skeletal animation state machine, unified desktop/mobile D-pad input bus, and 8-asset `.glb` pipeline.
- **Dual-Experience Next.js 16 Architecture:** Engineered the strict App Router layout boundary separating `app/(experience)` from the pure-RSC `app/portfolio` pipeline (`gray-matter`, `unified`/`remark`/`rehype`, strict `zod` catalog validation, and pre-rendered inline SVG blueprints).
- **Full-Stack Integrations & In-World Proxies:** Implemented the 6 same-origin GitHub reverse-proxy `rewrites()` paired with sandboxed `srcDoc` 3D mesh projection, plus the shared-Zod `POST /api/contactForm` Nodemailer endpoint.
- **Framework Modernization & Delivery:** Upgraded the stack to Next.js 16 and React 19, authored the automated Playwright `ReactCurrentOwner` verification script and SHA-256 redaction prebuild gate, and configured dual-target Vercel + multi-stage `node:24-alpine` Docker deployment.

---

## Problem & Constraints

Combining real-time 3D WebGL graphics and SEO-grade engineering **Case Study** narratives inside one Next.js codebase surfaced five competing constraints:

1. **Bundle Isolation Between 3D Graphics and Static Reading Routes:** Recruiters and search crawlers landing on `/portfolio` should never pay the download, parse, or hydration cost of Three.js, Rapier WASM, Framer Motion, or client form libraries—and navigating from `/` to `/portfolio` must cleanly release GPU buffers and WASM linear memory.
2. **SSR vs. Browser-Only WebGL & WASM:** Next.js App Router executes Server Components by default, whereas Three.js `WebGLRenderingContext` and Rapier's WASM simulation require browser globals and staged progressive mounting without blank-screen jank.
3. **60 FPS Budget vs. React Reconciliation:** Mutating React component state on every frame triggers tree-wide re-renders and frame drops, especially on mobile GPUs.
4. **Embedding Live Project Deployments & GitHub Inside 3D Space:** GitHub sends `X-Frame-Options: deny` / `frame-ancestors 'none'`, and executing GitHub's own client scripts inside a proxied iframe mutates history and breaks embedded state.
5. **Cross-Device Ergonomics & Asset Payload:** Desktop `WASD` controls are unusable on mobile viewports without touch-native input and wider camera framing, while uncompressed 3D worlds easily balloon past tens of megabytes.

---

## Architecture & Key Decisions

A thin pure-RSC root layout (`app/layout.tsx`) shares only `metadataBase` (`https://janakakariyawasam.orynlabs.site`) and global CSS across two strictly isolated route trees: `app/(experience)` for the **3D Experience** and `app/portfolio` for the **Static Portfolio**.

<figure data-diagram-title="Dual-Experience Next.js 16 Shell & 60 FPS WebGL Runtime">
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
  <text x="153" y="144" text-anchor="middle" fill="#94A3B8" font-size="8.8">dynamic(ssr: false) · 2s StartAnimation</text>

  <rect x="290" y="108" width="246" height="54" rx="6" fill="#1E293B" stroke="#334155" />
  <text x="413" y="128" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="600">2D Overlays &amp; Unified Input</text>
  <text x="413" y="144" text-anchor="middle" fill="#94A3B8" font-size="8.8">Navbar · TouchInput D-Pad · Telepad Modal</text>

  <rect x="32" y="178" width="242" height="92" rx="6" fill="#0C4A6E" stroke="#38BDF8" />
  <text x="153" y="200" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-weight="700">60 FPS WebGL &amp; Rapier WASM</text>
  <text x="153" y="217" text-anchor="middle" fill="#BAE6FD" font-size="9">World · Experience · useFrame Loop</text>
  <text x="153" y="233" text-anchor="middle" fill="#BAE6FD" font-size="8.8">Quaternion Kinematics &amp; Chase Cam</text>
  <text x="153" y="249" text-anchor="middle" fill="#BAE6FD" font-size="8.8">8 GLBs (~3.10 MB) · 5 Anim Clips</text>

  <rect x="290" y="178" width="246" height="92" rx="6" fill="#1E293B" stroke="#F59E0B" />
  <text x="413" y="200" text-anchor="middle" fill="#FEF3C7" font-size="10.5" font-weight="700">4 Domain Zustand Stores</text>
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
  <text x="685" y="325" text-anchor="middle" fill="#94A3B8" font-size="8.8">Space Grotesk + Inter Variables</text>
  <text x="685" y="341" text-anchor="middle" fill="#94A3B8" font-size="8.5">SHA-256 Redaction Prebuild Check</text>

  <line x1="284" y1="60" x2="284" y2="74" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#dp-arrow-sky)" />
  <line x1="685" y1="60" x2="685" y2="74" stroke="#10B981" stroke-width="1.5" marker-end="url(#dp-arrow-1)" />
  <line x1="153" y1="162" x2="153" y2="174" stroke="#38BDF8" stroke-width="1.5" marker-end="url(#dp-arrow-sky)" />
  <line x1="290" y1="224" x2="276" y2="224" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#dp-arrow-1)" />
  <line x1="413" y1="162" x2="413" y2="174" stroke="#64748B" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
  <line x1="153" y1="270" x2="153" y2="282" stroke="#64748B" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
  <line x1="685" y1="184" x2="685" y2="174" stroke="#10B981" stroke-width="1.4" marker-end="url(#dp-arrow-1)" />
</svg>
<figcaption>Route-isolated dual-experience architecture: app/(experience) encapsulates the staged 60 FPS WebGL &amp; Rapier runtime, while app/portfolio serves statically compiled, zero-client-JS Case Study pages.</figcaption>
</figure>

### Core Architectural Decisions

- **Route-Group Bundle Isolation & Full-Document Bridge:** Moving `<Navbar />`, `<Toaster />`, and `Poppins` into `app/(experience)/layout.tsx` (and using `import type` for `CameraControls` in `store/statEngine.ts`) keeps `app/portfolio/layout.tsx` 100% Server Component–only. Cross-experience links between `/` and `/portfolio` intentionally use plain HTML `<a>` tags rather than Next.js `<Link>` so leaving the **3D Experience** triggers a clean document navigation that frees WebGL contexts and WASM memory, and visiting `/portfolio` never prefetches 3D chunks.
- **Strict SSR Boundary & Staged Boot Curtain:** `app/(experience)/page.tsx` remains a Server Component while `HomeLoader.tsx` imports `HomeClient.tsx` via `next/dynamic(..., { ssr: false })`. A `LazyMotion` (`domAnimation`) splash curtain stages the heavy `<World />` mount by 2 seconds inside `<Suspense>` to avoid initial main-thread blocking.
- **Domain-Segmented Zustand Stores:** Splitting state across `useStateEngine`, `useCharacterAction`, `useCarouselStore`, and `useAnimationStore` lets 2D overlays subscribe to narrow slices while `useFrame` controllers read `.getState()` imperatively with zero React re-renders.

---

## Real-Time 3D Physics, In-World Billboards & Cross-Device Input

### Custom Third-Person Kinematics, Chase Camera & 5-Clip Animation Engine

- **Rapier Capsule Physics & Frame-Rate-Independent Damping:** The player avatar runs inside a dynamic `@react-three/rapier` `RigidBody` (`lockRotations`, `CapsuleCollider` `[0.5, 0.5]`) across `characterController.ts` and `characterAnimationController.ts`. Movement applies delta-scaled local-basis acceleration rotated by axis-angle Y quaternions (preventing gimbal lock), while the chase camera interpolates toward ideal world-space offsets using exponential smoothing (`t = 1.0 - Math.pow(0.001, delta)`).
- **5-Clip Skeletal Animation State Machine:** `PlayerAvatar2.tsx` binds five separately authored animation `.glb` clips onto `avatarcompreed.glb`—cycling three expressive idle clips with 2-second crossfades on `home`, and blending `idle` ↔ `walking2` with 1-second crossfades during exploration.

### In-World Live Project & GitHub Billboards (`srcDoc` Reverse Proxy)

- **Bypassing Framing Blocks Safely:** Inside `billBox.glb`, two angled 3D screens project live deployed websites (`1660×1140`) beside their GitHub repositories (`850×1300`) via `@react-three/drei`'s `<Html transform center distanceFactor={0.2}>`. Six `next.config.mjs` `rewrites()` proxy GitHub repository HTML onto the same origin, and `GithubIframe.tsx` injects the response into `<iframe srcDoc={html} sandbox="allow-same-origin" loading="lazy" />`—omitting `allow-scripts` so GitHub's client JS cannot mutate browser history or crash embedded state.
- **Physics-Triggered Telepad & Unified Touch Bus:** Stepping onto the cyan telepad fires Rapier `onCollisionEnter`, opening `RedirectOverlay` with external links; stepping off dismisses it. Mobile viewports (`lg:hidden`) mount a fixed `TouchInput.tsx` D-pad writing to the exact same `useCharacterAction` store as desktop `KeyboardControls`, paired with wider mobile camera framing (`distance 3` vs `2.1`, `touchAction: 'none'`).

---

## 3D Asset Budget, Next.js 16 Modernization & Dual-Target Delivery

### 3.10 MB Total GLB Budget Across 8 Assets

| Asset | Role | Size |
| --- | --- | --- |
| `skillCity.glb` | Explorable animated Skill City environment | 1,892.2 KB |
| `avatarcompreed.glb` | Compressed playable 3D character mesh | 443.2 KB |
| `F_Standing_Idle_Variations_003.glb` + 2 expressive clips | Home studio idle animation variations (`#1`–`#3`) | 532.1 KB |
| `idle.glb` + `walking2.glb` | Exploration standing idle & locomotion walk cycle | 234.6 KB |
| `billBox.glb` | Project Space gallery, walls, dual screens & telepad | 67.6 KB |
| **Total 3D GLB Payload** | **All 3D scenes, avatar & 5 skeletal animations** | **3,169.7 KB (~3.10 MB)** |

Conditional scene mounting (`Map` and `BillboardCarasoul` mount only when active) and `<Preload all />` keep draw calls and active colliders minimal.

### Framework Modernization, Static Portfolio Pipeline & Dual Deployment

- **React 19 Regression Harness & Dual-Target Build:** During the migration to **Next.js 16.3.4 / React 19.2.4 / R3F 9.7 / Rapier 2.2 / Node 24**, a deterministic headless Playwright harness (`scripts/repro-react-current-owner.mjs`) verified elimination of React 19 `ReactCurrentOwner` reconciler crashes past the 2-second staged mount. Conditional `output: process.env.VERCEL ? undefined : 'standalone'` resolved Next.js 16.3's `nft.json` Vercel adapter conflict while preserving the non-root (`uid 1001`) multi-stage `node:24-alpine` Docker image.
- **Build-Time Validated Static Portfolio:** All **Project** and **Case Study** Markdown files validate against a discriminated-union Zod schema (`open-source` vs `anonymized`), curated **Skill Pillar** taxonomy, mandatory 5-section H2 spine, explicit inline SVG dimensions, and a SHA-256 prebuild anonymization verifier (`scripts/verify-anonymization.mjs`).

---

## Outcomes & Engineering Impact

- **60 FPS Real-Time 3D Paired with Zero-JS Static Case Studies:** Visitors can explore the playable ~3.10 MB WebGL and WASM **3D Experience** at `/` or read statically pre-rendered engineering **Case Study** pages at `/portfolio` with zero 3D client-bundle leakage and zero Cumulative Layout Shift.
- **Live In-World Project & Repository Previews:** Same-origin server rewrites combined with script-isolated `srcDoc` projection and Rapier telepad collisions turned static 3D gallery walls into interactive dual-screen project showcases.
- **Automated Quality & Portable Delivery:** Headless Playwright React 19 runtime checks, Node build-time schema/redaction tests, and dual Vercel + Alpine Docker standalone packaging ensure repeatable builds across serverless and container runtimes.
