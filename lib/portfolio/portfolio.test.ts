import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { afterEach, describe, it } from "node:test"

import {
    compileCaseStudyMarkdown,
    getAllCaseStudies,
    getCaseStudyBySlug,
    namespaceSvgIds,
    validateProjectCatalog,
    validateProjectFrontmatter,
} from "./index.ts"

const tempDirs: string[] = []

function makeTempContentDir(): string {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-content-test-"))
    tempDirs.push(dir)
    return dir
}

afterEach(() => {
    while (tempDirs.length > 0) {
        const dir = tempDirs.pop()
        if (dir) {
            fs.rmSync(dir, { recursive: true, force: true })
        }
    }
})

const VALID_OPEN_SOURCE_FM = {
    slug: "medibridge-ai",
    title: "MediBridge AI",
    tagline: "Clinical-safe doctor discovery and catalog governance platform.",
    summary:
        "Full-stack healthcare navigation platform combining a deterministic dual-pass safety gate with LangGraph and PostGIS.",
    domain: "Healthcare AI & Clinical Safety",
    role: "Senior Full-Stack Engineer & System Architect",
    teamContext: "Solo Engineer",
    timeframe: "2026",
    order: 1,
    featured: true,
    pillars: ["ai-systems", "backend-data"],
    skills: ["LangGraph", "FastAPI", "PostgreSQL", "PostGIS", "React"],
    highlights: [
        { label: "Architecture", value: "8 import-linter contracts" },
        { label: "Cloud Budget", value: "832 MB on t3.micro" },
        { label: "Safety Gate", value: "Dual-pass non-LLM DSL" },
    ],
    visibility: "open-source",
    liveUrl: "https://dev.medibridge-ai.orynlabs.site",
    liveUrlLabel: "Live Dev Environment",
    repoUrl: "https://github.com/janaka4345/medibridge-ai",
}

const VALID_ANONYMIZED_FM = {
    slug: "healthcare-governance-compliance-platform",
    title: "Healthcare Governance & AI Compliance Platform",
    tagline: "Multi-tenant healthcare governance platform with guarded AI workflows.",
    summary:
        "Commercial team platform coordinating four applications with bounded RAG and PII masking.",
    domain: "Healthcare AI & GRC",
    role: "Full-Stack & AI Systems Engineer",
    teamContext: "Cross-functional Agile product team",
    timeframe: "Commercial Engagement",
    order: 4,
    featured: true,
    pillars: ["ai-systems", "fullstack-frontend", "backend-data"],
    skills: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "RAG"],
    highlights: [
        { label: "Topology", value: "4 Coordinated Apps" },
        { label: "API Surface", value: "~167 Endpoints" },
        { label: "AI Safety", value: "Bounded RAG + PII Masking" },
    ],
    visibility: "anonymized",
}

const VALID_BODY = `
## Executive Summary

Overview paragraph with **bold** text.

| Dimension | Outcome |
| --- | --- |
| Safety | Deterministic gate |

## Role & Team Context

Owned architecture end to end.

## Problem & Constraints

Clinical safety cannot rely on prompt instructions alone.

## Architecture & Key Decisions

<figure data-diagram-title="System Topology">
<svg viewBox="0 0 760 220" width="760" height="220" role="img" aria-label="System Topology">
  <rect x="10" y="10" width="120" height="60" rx="8" fill="#1E293B" />
</svg>
<figcaption>Modular monolith with isolated worker.</figcaption>
</figure>

## Outcomes & Engineering Impact

Delivered full stack within an 832 MB memory budget.
`

function toMarkdownFile(frontmatter: Record<string, unknown>, body = VALID_BODY): string {
    const yamlLines: string[] = ["---"]
    for (const [key, value] of Object.entries(frontmatter)) {
        yamlLines.push(`${key}: ${JSON.stringify(value)}`)
    }
    yamlLines.push("---")
    return `${yamlLines.join("\n")}\n${body}`
}

describe("validateProjectFrontmatter", () => {
    it("accepts valid open-source frontmatter", () => {
        const parsed = validateProjectFrontmatter(VALID_OPEN_SOURCE_FM, "medibridge-ai")
        assert.equal(parsed.visibility, "open-source")
        assert.equal(parsed.slug, "medibridge-ai")
        assert.equal(parsed.liveUrlLabel, "Live Dev Environment")
    })

    it("accepts valid anonymized frontmatter and applies default NDA notice", () => {
        const parsed = validateProjectFrontmatter(
            VALID_ANONYMIZED_FM,
            "healthcare-governance-compliance-platform"
        )
        assert.equal(parsed.visibility, "anonymized")
        assert.match(parsed.ndaNotice, /commercial team environment/i)
    })

    it("rejects open-source entries missing liveUrl or repoUrl", () => {
        const { liveUrl: _omit, ...withoutLive } = VALID_OPEN_SOURCE_FM
        assert.throws(() => validateProjectFrontmatter(withoutLive, "medibridge-ai"))
    })

    it("rejects anonymized entries containing liveUrl, repoUrl, or coverImage", () => {
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_ANONYMIZED_FM, liveUrl: "https://example.com" },
                "healthcare-governance-compliance-platform"
            )
        )
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_ANONYMIZED_FM, repoUrl: "https://github.com/janaka4345/private" },
                "healthcare-governance-compliance-platform"
            )
        )
        assert.throws(() =>
            validateProjectFrontmatter(
                {
                    ...VALID_ANONYMIZED_FM,
                    coverImage: { src: "/img.png", alt: "x", width: 800, height: 450 },
                },
                "healthcare-governance-compliance-platform"
            )
        )
    })

    it("rejects non-canonical skill tags, wrong highlight count, and slug mismatch", () => {
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_OPEN_SOURCE_FM, skills: ["Next.js 16"] },
                "medibridge-ai"
            )
        )
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_OPEN_SOURCE_FM, highlights: VALID_OPEN_SOURCE_FM.highlights.slice(0, 2) },
                "medibridge-ai"
            )
        )
        assert.throws(() =>
            validateProjectFrontmatter(VALID_OPEN_SOURCE_FM, "different-slug")
        )
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_OPEN_SOURCE_FM, order: 1, featured: false },
                "medibridge-ai"
            )
        )
        assert.throws(() =>
            validateProjectFrontmatter(
                { ...VALID_OPEN_SOURCE_FM, order: 6, featured: true },
                "medibridge-ai"
            )
        )
    })
})

describe("compileCaseStudyMarkdown", () => {
    it("compiles Markdown tables, heading slugs, TOC, and preserves inline SVGs", async () => {
        const raw = toMarkdownFile(VALID_OPEN_SOURCE_FM)
        const compiled = await compileCaseStudyMarkdown(raw, "medibridge-ai")

        assert.equal(compiled.frontmatter.slug, "medibridge-ai")
        assert.match(compiled.html, /<h2 id="executive-summary">Executive Summary<\/h2>/)
        assert.match(compiled.html, /<table>/)
        assert.match(compiled.html, /<svg[^>]+width="760"[^>]+height="220"/)
        assert.deepEqual(
            compiled.toc.map((t) => t.id),
            [
                "executive-summary",
                "role--team-context",
                "problem--constraints",
                "architecture--key-decisions",
                "outcomes--engineering-impact",
            ]
        )
        assert.equal(compiled.diagrams.length, 1)
        assert.equal(compiled.diagrams[0].title, "System Topology")
        assert.equal(compiled.diagrams[0].width, 760)
        assert.equal(compiled.diagrams[0].height, 220)

        const namespaced = namespaceSvgIds(
            '<svg><defs><marker id="a1"/></defs><line marker-end="url(#a1)"/></svg>',
            "gallery"
        )
        assert.match(namespaced, /id="gallery-a1"/)
        assert.match(namespaced, /url\(#gallery-a1\)/)
    })

    it("fails compilation when a mandatory 5-section H2 spine heading is missing", async () => {
        const incompleteBody = `
## Executive Summary

Summary only.
`
        await assert.rejects(() =>
            compileCaseStudyMarkdown(toMarkdownFile(VALID_OPEN_SOURCE_FM, incompleteBody), "medibridge-ai")
        )
    })
})

describe("catalog loading and uniqueness validation", () => {
    it("loads, sorts by order, and computes prev/next navigation", async () => {
        const dir = makeTempContentDir()
        fs.writeFileSync(
            path.join(dir, "healthcare-governance-compliance-platform.md"),
            toMarkdownFile(VALID_ANONYMIZED_FM),
            "utf8"
        )
        fs.writeFileSync(
            path.join(dir, "medibridge-ai.md"),
            toMarkdownFile(VALID_OPEN_SOURCE_FM),
            "utf8"
        )

        const all = await getAllCaseStudies(dir)
        assert.deepEqual(
            all.map((c) => c.frontmatter.slug),
            ["medibridge-ai", "healthcare-governance-compliance-platform"]
        )

        const first = await getCaseStudyBySlug("medibridge-ai", dir)
        assert.ok(first)
        assert.equal(first.prev, null)
        assert.equal(first.next?.slug, "healthcare-governance-compliance-platform")

        const second = await getCaseStudyBySlug("healthcare-governance-compliance-platform", dir)
        assert.ok(second)
        assert.equal(second.prev?.slug, "medibridge-ai")
        assert.equal(second.next, null)
    })

    it("rejects duplicate order values across catalog entries", () => {
        const first = validateProjectFrontmatter(VALID_OPEN_SOURCE_FM, "medibridge-ai")
        const second = validateProjectFrontmatter(
            { ...VALID_ANONYMIZED_FM, order: 1 },
            "healthcare-governance-compliance-platform"
        )
        assert.throws(() => validateProjectCatalog([first, second]), /duplicate order/i)
    })

    it("loads and validates the real content/case-studies catalog including MediBridge AI", async () => {
        const all = await getAllCaseStudies()
        const medibridge = all.find((c) => c.frontmatter.slug === "medibridge-ai")
        assert.ok(medibridge, "Expected medibridge-ai in content/case-studies")
        assert.equal(medibridge.frontmatter.order, 1)
        assert.equal(medibridge.frontmatter.featured, true)
        assert.equal(medibridge.frontmatter.visibility, "open-source")
        assert.equal(medibridge.diagrams.length, 3)
    })

    it("loads and validates Batch 1 anonymized case studies with locked metadata and diagrams", async () => {
        const all = await getAllCaseStudies()

        const healthcare = all.find(
            (c) => c.frontmatter.slug === "healthcare-governance-compliance-platform"
        )
        assert.ok(healthcare, "Expected healthcare-governance-compliance-platform in catalog")
        assert.equal(healthcare.frontmatter.order, 4)
        assert.equal(healthcare.frontmatter.featured, true)
        assert.equal(healthcare.frontmatter.visibility, "anonymized")
        assert.equal(healthcare.frontmatter.domain, "Healthcare AI & GRC")
        assert.equal(healthcare.frontmatter.role, "Full-Stack & AI Systems Engineer")
        assert.deepEqual(
            healthcare.frontmatter.highlights.map((h) => h.value),
            ["4 Coordinated Apps", "~167 Endpoints", "Bounded RAG + PII Masking"]
        )
        assert.equal(healthcare.diagrams.length, 2)
        assert.deepEqual(
            healthcare.diagrams.map((d) => d.title),
            ["System Boundary & 4-App Topology", "Guarded AI & RAG Request Flow"]
        )
        assert.ok(healthcare.toc.some((t) => t.title === "Guarded AI & RAG Pipeline"))
        assert.ok(healthcare.toc.some((t) => t.title === "Multi-Tenant Isolation & Async Workflows"))

        const ats = all.find((c) => c.frontmatter.slug === "compliance-first-ats")
        assert.ok(ats, "Expected compliance-first-ats in catalog")
        assert.equal(ats.frontmatter.order, 5)
        assert.equal(ats.frontmatter.featured, false)
        assert.equal(ats.frontmatter.visibility, "anonymized")
        assert.equal(ats.frontmatter.domain, "Care-Sector HR Tech")
        assert.equal(ats.frontmatter.role, "Full-Stack & AI Systems Engineer")
        assert.deepEqual(
            ats.frontmatter.highlights.map((h) => h.value),
            [
                "13 Schema-Isolated Modules",
                "OpenAPI → TS + Schemathesis",
                "Vitest · Playwright · pytest",
            ]
        )
        assert.equal(ats.diagrams.length, 2)
        assert.deepEqual(
            ats.diagrams.map((d) => d.title),
            ["13-Module Monolith & Contract Pipeline", "LangGraph & pgvector AI Orchestration"]
        )
        assert.ok(ats.toc.some((t) => t.title === "Modular Monolith & Contract Governance"))
        assert.ok(ats.toc.some((t) => t.title === "Stateful LangGraph & pgvector Pipeline"))
    })

    it("loads and validates remaining open-source Case Studies (Z Chat AI, Oryn Labs, 3D Developer Portfolio)", async () => {
        const all = await getAllCaseStudies()

        const expectedEntries = [
            {
                slug: "z-chat-ai",
                title: "Z Chat AI",
                order: 6,
                liveUrl: "https://z-chat-ai.orynlabs.site/",
                repoUrl: "https://github.com/janaka4345/z-chat-ai",
                prevSlug: "compliance-first-ats",
            },
            {
                slug: "oryn-labs",
                title: "Oryn Labs",
                order: 8,
                liveUrl: "https://orynlabs.site",
                repoUrl: "https://github.com/janaka4345/orynlabs",
                prevSlug: "care-workforce-operations-platform",
            },
            {
                slug: "3d-developer-portfolio",
                title: "3D Interactive Developer Portfolio",
                order: 10,
                liveUrl: "https://janakakariyawasam.orynlabs.site/",
                repoUrl: "https://github.com/janaka4345/3d-portfolio",
                prevSlug: "recruitment-assessment-suite",
            },
        ] as const

        for (const expected of expectedEntries) {
            const entry = all.find((c) => c.frontmatter.slug === expected.slug)
            assert.ok(entry, `Expected ${expected.slug} in content/case-studies`)
            assert.equal(entry.frontmatter.title, expected.title)
            assert.equal(entry.frontmatter.order, expected.order)
            assert.equal(entry.frontmatter.featured, false)
            assert.equal(entry.frontmatter.visibility, "open-source")
            assert.equal(entry.frontmatter.liveUrl, expected.liveUrl)
            assert.equal(entry.frontmatter.repoUrl, expected.repoUrl)
            assert.equal(entry.diagrams.length, 1)
            assert.doesNotMatch(entry.html, /<!--/)

            const nav = await getCaseStudyBySlug(expected.slug)
            assert.ok(nav)
            assert.equal(nav.prev?.slug, expected.prevSlug)
            if (expected.order === 10) {
                assert.equal(nav.next, null)
            }
        }

        const zChat = all.find((c) => c.frontmatter.slug === "z-chat-ai")!
        assert.doesNotMatch(zChat.html, /z-chat-ai/)

        const portfolio3d = all.find((c) => c.frontmatter.slug === "3d-developer-portfolio")!
        assert.doesNotMatch(portfolio3d.html, /\.xyz\b/i)
        assert.match(portfolio3d.html, /3D Experience/)
        assert.match(portfolio3d.html, /Static Portfolio/)
    })

    it("loads and validates Batch 2 anonymized case studies and completes the 10-project catalog", async () => {
        const all = await getAllCaseStudies()
        assert.equal(all.length, 10, "Expected complete 10-project catalog")
        assert.deepEqual(
            all.map((c) => c.frontmatter.order),
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        )

        const workforce = all.find(
            (c) => c.frontmatter.slug === "care-workforce-operations-platform"
        )
        assert.ok(workforce, "Expected care-workforce-operations-platform in catalog")
        assert.equal(workforce.frontmatter.title, "Care Workforce Operations Platform")
        assert.equal(workforce.frontmatter.order, 7)
        assert.equal(workforce.frontmatter.featured, false)
        assert.equal(workforce.frontmatter.visibility, "anonymized")
        assert.equal(workforce.frontmatter.domain, "Workforce Operations")
        assert.equal(workforce.frontmatter.role, "Full-Stack Software Engineer")
        assert.deepEqual(
            workforce.frontmatter.highlights.map((h) => h.value),
            ["429 Endpoints · 9 Schemas", "1,034 TS/TSX Modules", "Transactional Outbox + CQRS"]
        )
        assert.equal(workforce.diagrams.length, 1)
        assert.deepEqual(
            workforce.diagrams.map((d) => d.title),
            ["Multi-Tenant CQRS, WebSocket & Transactional Outbox"]
        )
        assert.ok(workforce.diagrams[0].width > 0 && workforce.diagrams[0].height > 0)
        assert.ok(workforce.toc.some((t) => t.title === "Multi-Tenancy, CQRS & Real-Time Scheduling"))
        assert.ok(workforce.toc.some((t) => t.title === "Transactional Outbox & Compliance Automation"))
        // Zero AI/LLM claims for Care Workforce Operations Platform
        assert.doesNotMatch(workforce.html, /\b(AI|LLM|LangGraph|OpenAI|Vertex AI|Bedrock|RAG|pgvector)\b/i)

        const workforceNav = await getCaseStudyBySlug("care-workforce-operations-platform")
        assert.ok(workforceNav)
        assert.equal(workforceNav.prev?.slug, "z-chat-ai")
        assert.equal(workforceNav.next?.slug, "oryn-labs")

        const recruitment = all.find(
            (c) => c.frontmatter.slug === "recruitment-assessment-suite"
        )
        assert.ok(recruitment, "Expected recruitment-assessment-suite in catalog")
        assert.equal(recruitment.frontmatter.title, "Recruitment Reference & Assessment Suite")
        assert.equal(recruitment.frontmatter.order, 9)
        assert.equal(recruitment.frontmatter.featured, false)
        assert.equal(recruitment.frontmatter.visibility, "anonymized")
        assert.equal(recruitment.frontmatter.domain, "HR Tech & Assessments")
        assert.equal(recruitment.frontmatter.role, "Full-Stack & AI Integration Engineer")
        assert.deepEqual(
            recruitment.frontmatter.highlights.map((h) => h.value),
            ["4 Apps · ~587 Endpoints", "34+ Sprints · 119 Migrations", "Stripe · Multi-SMS · Vertex AI"]
        )
        assert.equal(recruitment.diagrams.length, 1)
        assert.deepEqual(
            recruitment.diagrams.map((d) => d.title),
            ["4-App Security Boundary & Provider Adapter Topology"]
        )
        assert.ok(recruitment.diagrams[0].width > 0 && recruitment.diagrams[0].height > 0)
        assert.ok(recruitment.toc.some((t) => t.title === "Multi-Portal Security Boundaries"))
        assert.ok(recruitment.toc.some((t) => t.title === "Assessment Integrity & Provider Adapters"))
        // No LangGraph or streaming claims for Recruitment Reference & Assessment Suite
        assert.doesNotMatch(recruitment.html, /\b(LangGraph|SSE|streaming)\b/i)

        const recruitmentNav = await getCaseStudyBySlug("recruitment-assessment-suite")
        assert.ok(recruitmentNav)
        assert.equal(recruitmentNav.prev?.slug, "oryn-labs")
        assert.equal(recruitmentNav.next?.slug, "3d-developer-portfolio")
    })
})
