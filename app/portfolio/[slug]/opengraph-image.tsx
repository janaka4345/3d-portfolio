import { OgCard } from "@/components/portfolio/OgCard"
import {
    getAllProjectSlugs,
    getCaseStudyBySlug,
    PORTFOLIO_TITLE,
} from "@/lib/portfolio"
import { SITE_HOST } from "@/lib/site"
import { ImageResponse } from "next/og"

export const alt = "Engineering Case Study by Janaka Kariyawasam"
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = "image/png"

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
    const slugs = await getAllProjectSlugs()
    return slugs.map((slug) => ({ slug }))
}

export default async function CaseStudyOpenGraphImage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const data = await getCaseStudyBySlug(slug)

    if (!data) {
        return new ImageResponse(
            (
                <OgCard
                    eyebrow="Engineering Case Study"
                    title={PORTFOLIO_TITLE}
                    tagline="Architecture deep-dives by Janaka Kariyawasam."
                    badgeLabel="Static Portfolio"
                    badgeVariant="portfolio"
                    highlights={[
                        { label: "Focus", value: "AI Systems & Agents" },
                        { label: "Stack", value: "Next.js · FastAPI · AWS" },
                        { label: "Format", value: "Architecture Deep-Dives" },
                    ]}
                    footerPath={`${SITE_HOST}/portfolio`}
                />
            ),
            { ...size }
        )
    }

    const { frontmatter: project } = data.caseStudy
    const isOpenSource = project.visibility === "open-source"

    return new ImageResponse(
        (
            <OgCard
                eyebrow={project.domain}
                title={project.title}
                tagline={project.tagline}
                badgeLabel={isOpenSource ? "Open-Source Project" : "Anonymized Project"}
                badgeVariant={project.visibility}
                highlights={project.highlights}
                footerPath={`${SITE_HOST}/portfolio/${project.slug}`}
            />
        ),
        { ...size }
    )
}
