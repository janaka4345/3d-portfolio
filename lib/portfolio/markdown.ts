import matter from "gray-matter"
import rehypeRaw from "rehype-raw"
import rehypeSlug from "rehype-slug"
import rehypeStringify from "rehype-stringify"
import remarkGfm from "remark-gfm"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import { unified } from "unified"
import {
    validateProjectFrontmatter,
    type ProjectFrontmatter,
} from "./schema.ts"
import { REQUIRED_CASE_STUDY_HEADINGS } from "./taxonomy.ts"

export interface TocItem {
    id: string
    title: string
}

export interface CaseStudyDiagram {
    id: string
    title: string
    caption: string
    svg: string
    width: number
    height: number
}

export interface CompiledCaseStudy {
    frontmatter: ProjectFrontmatter
    html: string
    toc: TocItem[]
    diagrams: CaseStudyDiagram[]
}

const markdownProcessor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeStringify)

function stripHtmlTags(input: string): string {
    return input
        .replace(/<[^>]*>/g, "")
        .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
            String.fromCodePoint(parseInt(hex, 16))
        )
        .replace(/&#(\d+);/g, (_, dec: string) =>
            String.fromCodePoint(parseInt(dec, 10))
        )
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim()
}

function extractH2Toc(html: string): TocItem[] {
    const items: TocItem[] = []
    const regex = /<h2\s+id="([^"]+)">([\s\S]*?)<\/h2>/g
    let match: RegExpExecArray | null
    while ((match = regex.exec(html)) !== null) {
        items.push({
            id: match[1],
            title: stripHtmlTags(match[2]),
        })
    }
    return items
}

function extractHtmlAttribute(tag: string, attr: string): string | null {
    const regex = new RegExp(`${attr}="([^"]+)"`, "i")
    const match = regex.exec(tag)
    return match ? stripHtmlTags(match[1]) : null
}

export function namespaceSvgIds(svg: string, prefix: string): string {
    const ids = new Set<string>()
    for (const match of svg.matchAll(/\bid="([^"]+)"/g)) {
        ids.add(match[1])
    }
    let result = svg
    for (const id of ids) {
        const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        const nextId = `${prefix}-${id}`
        result = result
            .replace(new RegExp(`\\bid="${escaped}"`, "g"), `id="${nextId}"`)
            .replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${nextId})`)
    }
    return result
}

function assertAllSvgsHaveExplicitDimensions(html: string): void {
    const svgOpenTagRegex = /<svg\b[^>]*>/g
    let match: RegExpExecArray | null
    while ((match = svgOpenTagRegex.exec(html)) !== null) {
        const openTag = match[0]
        const width = Number(extractHtmlAttribute(openTag, "width") ?? "0")
        const height = Number(extractHtmlAttribute(openTag, "height") ?? "0")
        if (
            !Number.isFinite(width) ||
            width <= 0 ||
            !Number.isFinite(height) ||
            height <= 0
        ) {
            throw new Error(
                "Inline <svg> in Case Study must specify explicit positive width and height attributes"
            )
        }
    }
}

function extractDiagrams(html: string): CaseStudyDiagram[] {
    const diagrams: CaseStudyDiagram[] = []
    const figureRegex = /<figure([^>]*)>([\s\S]*?)<\/figure>/g
    let match: RegExpExecArray | null
    let index = 0

    while ((match = figureRegex.exec(html)) !== null) {
        const figureAttrs = match[1]
        const figureBody = match[2]
        const svgMatch = /<svg\b[\s\S]*?<\/svg>/.exec(figureBody)
        if (!svgMatch) continue

        const svg = svgMatch[0]
        const openTagMatch = /<svg\b[^>]*>/.exec(svg)
        const openTag = openTagMatch ? openTagMatch[0] : ""
        const width = Number(extractHtmlAttribute(openTag, "width") ?? "0")
        const height = Number(extractHtmlAttribute(openTag, "height") ?? "0")

        const captionMatch = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(figureBody)
        const caption = captionMatch ? stripHtmlTags(captionMatch[1]) : ""
        const dataTitle = extractHtmlAttribute(figureAttrs, "data-diagram-title")
        const ariaLabel = extractHtmlAttribute(openTag, "aria-label")
        const title = dataTitle || ariaLabel || caption || `Architecture Diagram ${index + 1}`

        index += 1
        diagrams.push({
            id: `diagram-${index}`,
            title,
            caption,
            svg,
            width,
            height,
        })
    }

    return diagrams
}

function assertMandatoryH2Spine(toc: readonly TocItem[], slug: string): void {
    const titles = new Set(toc.map((item) => item.title))
    const missing = REQUIRED_CASE_STUDY_HEADINGS.filter(
        (heading) => !titles.has(heading)
    )
    if (missing.length > 0) {
        throw new Error(
            `Case Study "${slug}" is missing mandatory H2 section(s): ${missing.join(", ")}`
        )
    }
}

export async function compileCaseStudyMarkdown(
    rawMarkdown: string,
    expectedSlug?: string
): Promise<CompiledCaseStudy> {
    const { data, content } = matter(rawMarkdown)
    const frontmatter = validateProjectFrontmatter(data, expectedSlug)

    const processed = await markdownProcessor.process(content)
    const html = String(processed)
    const toc = extractH2Toc(html)
    assertMandatoryH2Spine(toc, frontmatter.slug)
    assertAllSvgsHaveExplicitDimensions(html)
    const diagrams = extractDiagrams(html)

    return {
        frontmatter,
        html,
        toc,
        diagrams,
    }
}
