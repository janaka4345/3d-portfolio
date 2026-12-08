# 3D Interactive Developer Portfolio

An interactive, playable third-person 3D developer portfolio built with **Next.js 16**, **React 19**, **React Three Fiber 9**, and **Rapier WASM physics**. Visitors land on an SEO-optimized Next.js application and explore a 3D world featuring an animated avatar studio, an interactive skills environment, and a 3D project gallery with live website and GitHub repository billboards.

- **Live Demo:** [janakakariyawasam.xyz](https://www.janakakariyawasam.xyz)
- **Repository:** [github.com/janaka4345/3d-portfolio](https://github.com/janaka4345/3d-portfolio)

---

## Features & Interactive Zones

- **Home (`home`)**: Animated 3D avatar studio with an introductory hero overlay and smooth camera transitions.
- **Skill City (`skills`)**: Explorable 3D environment with third-person character movement (`WASD` / Arrow keys, `Space` to jump, plus on-screen touch controls on mobile via `TouchInput`) powered by `@react-three/rapier` physics.
- **Project Space (`projects`)**: 3D gallery displaying live, interactive project websites alongside their GitHub repositories on dual billboards (`BillboardCarasoul` & `BillBox`) with carousel navigation.
- **Contact Form & Email API**: Modal contact form validated with `react-hook-form` and `zod`, submitting to `POST /api/contactForm` backed by `nodemailer`.
- **SEO & Web App Metadata**: Configured via Next.js App Router (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`) with OpenGraph and Twitter card metadata.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Language** | Next.js 16.3.4 (App Router), React 19.2.4, TypeScript 5 |
| **3D & Physics** | Three.js (`0.170.0`), `@react-three/fiber` (`9.7.0`), `@react-three/drei` (`10.7.8`), `@react-three/rapier` (`2.2.0`), `leva`, `r3f-perf` |
| **State Management** | Zustand (`4.5.2`) |
| **UI & Styling** | Tailwind CSS (`3.4.1`), shadcn/ui (Radix UI primitives), Framer Motion (`13.2.0`), Lucide React, Sonner |
| **Forms & Backend** | React Hook Form, Zod, Nodemailer |
| **Tooling & Testing** | ESLint 9, Prettier, Playwright (`1.49.1`) |

---

## Showcased Projects

The Project Space (`3dComponents/BillboardCarasoul.tsx`) cycles through six projects, pairing each live deployment with a Next.js rewrite route (`next.config.mjs`) to its GitHub repository:

| Project | Live URL | GitHub Repository | Rewrite Route |
| --- | --- | --- | --- |
| **Chatroom (Chatter)** | [chatter.janakakariyawasam.xyz](https://chatter.janakakariyawasam.xyz/) | [janaka4345/chatroom2](https://github.com/janaka4345/chatroom2) | `/chatroom` |
| **AI Pal** | [aipal.janakakariyawasam.xyz](https://aipal.janakakariyawasam.xyz/) | [janaka4345/ai-pal](https://github.com/janaka4345/ai-pal) | `/ai-pal` |
| **3D Portfolio** | [www.janakakariyawasam.xyz](https://www.janakakariyawasam.xyz/) | [janaka4345/3d-portfolio](https://github.com/janaka4345/3d-portfolio) | `/3d-portfolio` |
| **Fashion E-Commerce** | [fassion-ecommerce.janakakariyawasam.xyz](https://fassion-ecommerce.janakakariyawasam.xyz/) | [janaka4345/fashion-ecommerce](https://github.com/janaka4345/fashion-ecommerce) | `/fassion-ecomm` |
| **Basic Design** | [basicdesign-nine.vercel.app](https://basicdesign-nine.vercel.app/) | [janaka4345/basicdesign](https://github.com/janaka4345/basicdesign) | `/githubBasicdesign` |
| **Photosnap** | [photosnap-pearl.vercel.app](https://photosnap-pearl.vercel.app/) | [janaka4345/photosnap-2](https://github.com/janaka4345/photosnap-2) | `/githubPhotosnap` |

---

## Project Structure

```text
├── 3dComponents/           # R3F scene, avatar, physics, lights, world & billboards
├── app/                    # Next.js App Router pages, layout, SEO & API routes
│   └── api/contactForm/    # Contact form POST endpoint (Zod + Nodemailer)
├── components/
│   ├── custom/             # Navbar, Hero, Contact form, TouchInput, CarouselButtons
│   ├── skeletons/          # Loading indicators for 3D scene and billboards
│   └── ui/                 # shadcn/ui (Radix UI) primitives
├── docs/                   # Agent/repo documentation
├── lib/                    # Zod schema, Nodemailer transporter, utility helpers
├── public/                 # Static assets, 3D models, and media
├── scripts/                # Playwright regression check (repro-react-current-owner.mjs)
├── store/                  # Zustand stores (statEngine, camera, carousel, animations)
├── Dockerfile              # Multi-stage Node 24 Alpine standalone build
├── next.config.mjs         # Standalone/Vercel output config, image patterns & rewrites
└── package.json            # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `>=24`
- **pnpm** (`12.3.4` recommended, via Corepack or standalone install)

### Installation

```bash
pnpm install
```

### Environment Variables

Copy `.env.sample` to `.env.local` and provide your Gmail credentials (using a Gmail App Password) for the contact form API:

```bash
cp .env.sample .env.local
```

```env
GMAIL_USERNAME=your@gmail.com
GMAIL_PASSWORD=your-app-password
```

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server on `http://localhost:3000` |
| `pnpm build` | Build the production application |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint across the project |
| `pnpm repro:react-current-owner` | Run Playwright regression check against `http://localhost:3000` |

---

## Deployment

### Vercel

The project is configured for zero-config Vercel deployment. In `next.config.mjs`, `output: 'standalone'` is automatically disabled when `process.env.VERCEL` is set. Configure `GMAIL_USERNAME` and `GMAIL_PASSWORD` in your Vercel project environment variables.

### Docker (Standalone)

A multi-stage `node:24-alpine` `Dockerfile` is included for containerized deployments using Next.js standalone output:

```bash
docker build -t 3d-portfolio .
docker run -p 3000:3000 -e HOSTNAME=0.0.0.0 -e GMAIL_USERNAME=your@gmail.com -e GMAIL_PASSWORD=your-app-password 3d-portfolio
```
