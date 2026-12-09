export const SKILL_PILLAR_IDS = [
    "ai-systems",
    "fullstack-frontend",
    "backend-data",
    "cloud-devsecops",
] as const

export type SkillPillarId = (typeof SKILL_PILLAR_IDS)[number]

export const SKILLS_BY_PILLAR = {
    "ai-systems": [
        "LangGraph",
        "OpenAI",
        "AWS Bedrock",
        "Vertex AI",
        "Vercel AI SDK",
        "RAG",
        "pgvector",
        "Pinecone",
        "MCP",
        "AI Guardrails & Evals",
        "Prompt Engineering",
    ],
    "fullstack-frontend": [
        "Next.js",
        "React",
        "TypeScript",
        "Vite",
        "TanStack Query",
        "TanStack Router",
        "Tailwind CSS",
        "Design Systems",
        "SEO & Core Web Vitals",
        "Three.js",
        "React Three Fiber",
        "Rapier Physics",
        "WebGL",
    ],
    "backend-data": [
        "Python",
        "FastAPI",
        "Modular Monolith",
        "PostgreSQL",
        "PostGIS",
        "SQLAlchemy",
        "Convex",
        "Redis",
        "Celery",
        "WebSockets",
        "Multi-Tenancy",
        "Transactional Outbox",
        "Stripe",
        "n8n",
    ],
    "cloud-devsecops": [
        "AWS",
        "Terraform",
        "Docker",
        "CI/CD",
        "Playwright",
        "Vitest",
        "pytest",
        "Contract Testing",
        "RBAC & Security",
        "Observability",
        "Clean Architecture",
    ],
} as const

export type CanonicalSkill =
    (typeof SKILLS_BY_PILLAR)[SkillPillarId][number]

export const SKILLS: readonly CanonicalSkill[] = [
    ...SKILLS_BY_PILLAR["ai-systems"],
    ...SKILLS_BY_PILLAR["fullstack-frontend"],
    ...SKILLS_BY_PILLAR["backend-data"],
    ...SKILLS_BY_PILLAR["cloud-devsecops"],
] as const

export interface SkillPillarDefinition {
    id: SkillPillarId
    name: string
    description: string
    skills: readonly CanonicalSkill[]
}

export const SKILL_PILLARS: readonly SkillPillarDefinition[] = [
    {
        id: "ai-systems",
        name: "AI Systems & Agents",
        description:
            "Deterministic safety gates, stateful LangGraph orchestration, bounded RAG pipelines, and offline eval harnesses.",
        skills: SKILLS_BY_PILLAR["ai-systems"],
    },
    {
        id: "fullstack-frontend",
        name: "Full-Stack & Frontend",
        description:
            "Type-safe React & Next.js architectures, streaming UI protocols, design systems, 100/100 CWV, and WebGL graphics.",
        skills: SKILLS_BY_PILLAR["fullstack-frontend"],
    },
    {
        id: "backend-data",
        name: "Backend & Data Architecture",
        description:
            "Modular monoliths, async FastAPI services, PostGIS & pgvector schemas, multi-tenant isolation, and reliable queues.",
        skills: SKILLS_BY_PILLAR["backend-data"],
    },
    {
        id: "cloud-devsecops",
        name: "Cloud, DevSecOps & Quality",
        description:
            "AWS OIDC/SSM delivery, Terraform IaC, supply-chain attestation, contract testing, and automated E2E gates.",
        skills: SKILLS_BY_PILLAR["cloud-devsecops"],
    },
] as const

export const REQUIRED_CASE_STUDY_HEADINGS = [
    "Executive Summary",
    "Role & Team Context",
    "Problem & Constraints",
    "Architecture & Key Decisions",
    "Outcomes & Engineering Impact",
] as const
