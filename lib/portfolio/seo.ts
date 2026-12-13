import {
    GITHUB_URL,
    LINKEDIN_URL,
    PERSON_JOB_TITLE,
    PERSON_NAME,
    SITE_URL,
} from "../site.ts"
import type { ProjectFrontmatter } from "./schema.ts"

export interface JsonLdDocument {
    "@context": "https://schema.org"
    "@graph": Array<Record<string, unknown>>
}

export interface PortfolioSitemapEntry {
    url: string
    lastModified: Date
    changeFrequency: "monthly" | "weekly" | "yearly"
    priority: number
}

export const PORTFOLIO_TITLE = "Engineering Portfolio & Case Studies"
export const PORTFOLIO_DESCRIPTION =
    "Architecture deep-dives, open-source systems, and anonymized commercial engineering case studies by Janaka Kariyawasam across AI systems, full-stack web, backend data, and cloud DevSecOps."

const PERSON_ID = `${SITE_URL}/#person`
const PORTFOLIO_URL = `${SITE_URL}/portfolio`
const PROJECT_LIST_ID = `${PORTFOLIO_URL}#project-list`
const AUTHOR_NODE = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    url: SITE_URL,
} as const

function sortProjectsByOrder(
    projects: readonly ProjectFrontmatter[]
): ProjectFrontmatter[] {
    return [...projects].sort((a, b) => a.order - b.order)
}

export function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function buildPortfolioJsonLd(
    projects: readonly ProjectFrontmatter[]
): JsonLdDocument {
    const ordered = sortProjectsByOrder(projects)

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": PERSON_ID,
                name: PERSON_NAME,
                jobTitle: PERSON_JOB_TITLE,
                url: SITE_URL,
                sameAs: [GITHUB_URL, LINKEDIN_URL],
            },
            {
                "@type": "CollectionPage",
                "@id": `${PORTFOLIO_URL}#webpage`,
                url: PORTFOLIO_URL,
                name: PORTFOLIO_TITLE,
                description: PORTFOLIO_DESCRIPTION,
                author: { "@id": PERSON_ID },
                about: { "@id": PERSON_ID },
                mainEntity: { "@id": PROJECT_LIST_ID },
            },
            {
                "@type": "ItemList",
                "@id": PROJECT_LIST_ID,
                name: "Engineering Projects & Case Studies",
                numberOfItems: ordered.length,
                itemListElement: ordered.map((project, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: project.title,
                    description: project.tagline,
                    url: `${PORTFOLIO_URL}/${project.slug}`,
                })),
            },
        ],
    }
}

export function buildCaseStudyJsonLd(
    project: ProjectFrontmatter
): JsonLdDocument {
    const caseStudyUrl = `${PORTFOLIO_URL}/${project.slug}`

    const graph: Array<Record<string, unknown>> = [
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Portfolio",
                    item: PORTFOLIO_URL,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: project.title,
                    item: caseStudyUrl,
                },
            ],
        },
        {
            "@type": "TechArticle",
            "@id": `${caseStudyUrl}#article`,
            headline: project.title,
            description: project.tagline,
            url: caseStudyUrl,
            author: AUTHOR_NODE,
            keywords: project.skills,
        },
    ]

    if (project.visibility === "open-source") {
        graph.push({
            "@type": "SoftwareSourceCode",
            "@id": `${caseStudyUrl}#source`,
            name: project.title,
            description: project.tagline,
            codeRepository: project.repoUrl,
            url: project.liveUrl,
            author: AUTHOR_NODE,
        })
    }

    return {
        "@context": "https://schema.org",
        "@graph": graph,
    }
}

export function buildSitemapEntries(
    projects: readonly ProjectFrontmatter[],
    lastModified: Date = new Date()
): PortfolioSitemapEntry[] {
    const ordered = sortProjectsByOrder(projects)

    return [
        {
            url: SITE_URL,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.8,
        },
        {
            url: PORTFOLIO_URL,
            lastModified,
            changeFrequency: "monthly",
            priority: 1.0,
        },
        ...ordered.map((project) => ({
            url: `${PORTFOLIO_URL}/${project.slug}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.9,
        })),
    ]
}
