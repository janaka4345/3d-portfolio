import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { SITE_URL } from "../site.ts"
import {
    buildCaseStudyJsonLd,
    buildPortfolioJsonLd,
    buildSitemapEntries,
    serializeJsonLd,
    validateProjectFrontmatter,
} from "./index.ts"

const OPEN_SOURCE_PROJECT = validateProjectFrontmatter(
    {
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
    },
    "medibridge-ai"
)

const ANONYMIZED_PROJECT = validateProjectFrontmatter(
    {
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
    },
    "healthcare-governance-compliance-platform"
)

describe("serializeJsonLd", () => {
    it("escapes all '<' characters as \\u003c while remaining valid JSON", () => {
        const payload = {
            headline: "Safe </script><script>alert(1)</script> Title",
        }
        const serialized = serializeJsonLd(payload)
        assert.equal(serialized.includes("<"), false)
        assert.match(serialized, /\\u003c\/script>/)
        assert.deepEqual(JSON.parse(serialized), payload)
    })
})

describe("buildPortfolioJsonLd", () => {
    it("builds a @graph with Person, CollectionPage, and canonically ordered ItemList", () => {
        // Pass unsorted to ensure builder enforces canonical order
        const graphDoc = buildPortfolioJsonLd([ANONYMIZED_PROJECT, OPEN_SOURCE_PROJECT])

        assert.equal(graphDoc["@context"], "https://schema.org")
        assert.ok(Array.isArray(graphDoc["@graph"]))

        const person = graphDoc["@graph"].find((node) => node["@type"] === "Person")
        assert.ok(person, "Expected Person node in @graph")
        assert.equal(person.name, "Janaka Kariyawasam")
        assert.equal(typeof person.jobTitle, "string")
        assert.ok((person.jobTitle as string).length > 0)
        assert.equal(person.url, SITE_URL)
        assert.deepEqual(person.sameAs, [
            "https://github.com/janaka4345",
            "https://www.linkedin.com/in/janaka-kariyawasam1256",
        ])

        const collectionPage = graphDoc["@graph"].find(
            (node) => node["@type"] === "CollectionPage"
        )
        assert.ok(collectionPage, "Expected CollectionPage node in @graph")
        assert.equal(collectionPage.url, `${SITE_URL}/portfolio`)

        const itemList = graphDoc["@graph"].find((node) => node["@type"] === "ItemList")
        assert.ok(itemList, "Expected ItemList node in @graph")
        assert.equal(itemList.numberOfItems, 2)
        const items = itemList.itemListElement as Array<Record<string, unknown>>
        assert.deepEqual(
            items.map((item) => ({
                position: item.position,
                name: item.name,
                url: item.url,
            })),
            [
                {
                    position: 1,
                    name: "MediBridge AI",
                    url: `${SITE_URL}/portfolio/medibridge-ai`,
                },
                {
                    position: 2,
                    name: "Healthcare Governance & AI Compliance Platform",
                    url: `${SITE_URL}/portfolio/healthcare-governance-compliance-platform`,
                },
            ]
        )
    })
})

describe("buildCaseStudyJsonLd", () => {
    it("emits BreadcrumbList, TechArticle, and SoftwareSourceCode for Open-Source Projects", () => {
        const graphDoc = buildCaseStudyJsonLd(OPEN_SOURCE_PROJECT)
        assert.equal(graphDoc["@context"], "https://schema.org")

        const breadcrumbs = graphDoc["@graph"].find(
            (node) => node["@type"] === "BreadcrumbList"
        )
        assert.ok(breadcrumbs, "Expected BreadcrumbList node")
        assert.deepEqual(breadcrumbs.itemListElement, [
            {
                "@type": "ListItem",
                position: 1,
                name: "Portfolio",
                item: `${SITE_URL}/portfolio`,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "MediBridge AI",
                item: `${SITE_URL}/portfolio/medibridge-ai`,
            },
        ])

        const article = graphDoc["@graph"].find((node) => node["@type"] === "TechArticle")
        assert.ok(article, "Expected TechArticle node")
        assert.equal(article.headline, "MediBridge AI")
        assert.equal(article.description, OPEN_SOURCE_PROJECT.tagline)
        assert.deepEqual(article.keywords, OPEN_SOURCE_PROJECT.skills)
        assert.equal((article.author as Record<string, unknown>).name, "Janaka Kariyawasam")

        const sourceCode = graphDoc["@graph"].find(
            (node) => node["@type"] === "SoftwareSourceCode"
        )
        assert.ok(sourceCode, "Expected SoftwareSourceCode node for open-source project")
        assert.equal(
            sourceCode.codeRepository,
            "https://github.com/janaka4345/medibridge-ai"
        )
        assert.equal(sourceCode.url, "https://dev.medibridge-ai.orynlabs.site")
    })

    it("omits SoftwareSourceCode for Anonymized Projects", () => {
        const graphDoc = buildCaseStudyJsonLd(ANONYMIZED_PROJECT)

        assert.ok(graphDoc["@graph"].some((node) => node["@type"] === "BreadcrumbList"))
        assert.ok(graphDoc["@graph"].some((node) => node["@type"] === "TechArticle"))
        assert.equal(
            graphDoc["@graph"].some((node) => node["@type"] === "SoftwareSourceCode"),
            false,
            "SoftwareSourceCode must not be emitted for anonymized projects"
        )
    })
})

describe("buildSitemapEntries", () => {
    it("emits /, /portfolio, and all /portfolio/<slug> routes with expected priorities", () => {
        const lastModified = new Date("2026-12-13T00:00:00.000Z")
        const entries = buildSitemapEntries(
            [ANONYMIZED_PROJECT, OPEN_SOURCE_PROJECT],
            lastModified
        )

        assert.deepEqual(
            entries.map((e) => ({ url: e.url, priority: e.priority })),
            [
                { url: SITE_URL, priority: 0.8 },
                { url: `${SITE_URL}/portfolio`, priority: 1.0 },
                { url: `${SITE_URL}/portfolio/medibridge-ai`, priority: 0.9 },
                {
                    url: `${SITE_URL}/portfolio/healthcare-governance-compliance-platform`,
                    priority: 0.9,
                },
            ]
        )
    })
})
