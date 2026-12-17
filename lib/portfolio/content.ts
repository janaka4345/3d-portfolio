import fs from "node:fs"
import path from "node:path"
import {
    compileCaseStudyMarkdown,
    type CompiledCaseStudy,
} from "./markdown.ts"
import { validateProjectCatalog, type ProjectFrontmatter } from "./schema.ts"

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), "content", "case-studies")

export interface CaseStudyNeighbor {
    slug: string
    title: string
    domain: string
}

export interface CaseStudyWithNeighbors {
    caseStudy: CompiledCaseStudy
    prev: CaseStudyNeighbor | null
    next: CaseStudyNeighbor | null
}

let defaultCatalogPromise: Promise<CompiledCaseStudy[]> | null = null

async function loadAllCaseStudiesUncached(
    contentDir: string
): Promise<CompiledCaseStudy[]> {
    if (!fs.existsSync(contentDir)) {
        return []
    }

    const entries = fs
        .readdirSync(contentDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map((entry) => entry.name)
        .sort()

    const compiled = await Promise.all(
        entries.map(async (filename) => {
            const expectedSlug = filename.slice(0, -3)
            const fullPath = path.join(contentDir, filename)
            const raw = fs.readFileSync(fullPath, "utf8")
            return compileCaseStudyMarkdown(raw, expectedSlug)
        })
    )

    validateProjectCatalog(compiled.map((item) => item.frontmatter))
    compiled.sort((a, b) => a.frontmatter.order - b.frontmatter.order)

    return compiled
}

export function getAllCaseStudies(
    contentDir: string = DEFAULT_CONTENT_DIR
): Promise<CompiledCaseStudy[]> {
    if (
        contentDir !== DEFAULT_CONTENT_DIR ||
        process.env.NODE_ENV !== "production"
    ) {
        return loadAllCaseStudiesUncached(contentDir)
    }

    if (!defaultCatalogPromise) {
        defaultCatalogPromise = loadAllCaseStudiesUncached(contentDir)
    }
    return defaultCatalogPromise
}

export async function getAllProjects(
    contentDir: string = DEFAULT_CONTENT_DIR
): Promise<ProjectFrontmatter[]> {
    const studies = await getAllCaseStudies(contentDir)
    return studies.map((s) => s.frontmatter)
}

export async function getAllProjectSlugs(
    contentDir: string = DEFAULT_CONTENT_DIR
): Promise<string[]> {
    const studies = await getAllCaseStudies(contentDir)
    return studies.map((s) => s.frontmatter.slug)
}

export async function getCaseStudyBySlug(
    slug: string,
    contentDir: string = DEFAULT_CONTENT_DIR
): Promise<CaseStudyWithNeighbors | null> {
    const studies = await getAllCaseStudies(contentDir)
    const index = studies.findIndex((s) => s.frontmatter.slug === slug)
    if (index === -1) {
        return null
    }

    const prevStudy = index > 0 ? studies[index - 1] : null
    const nextStudy = index < studies.length - 1 ? studies[index + 1] : null

    return {
        caseStudy: studies[index],
        prev: prevStudy
            ? {
                  slug: prevStudy.frontmatter.slug,
                  title: prevStudy.frontmatter.title,
                  domain: prevStudy.frontmatter.domain,
              }
            : null,
        next: nextStudy
            ? {
                  slug: nextStudy.frontmatter.slug,
                  title: nextStudy.frontmatter.title,
                  domain: nextStudy.frontmatter.domain,
              }
            : null,
    }
}
