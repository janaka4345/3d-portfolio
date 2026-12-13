import { OgCard } from "@/components/portfolio/OgCard"
import { getAllProjects, PORTFOLIO_TITLE, SKILL_PILLARS } from "@/lib/portfolio"
import { SITE_HOST } from "@/lib/site"
import { ImageResponse } from "next/og"

export const alt =
    "Janaka Kariyawasam — Engineering Portfolio & Architecture Case Studies"
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = "image/png"

export default async function PortfolioOpenGraphImage() {
    const projects = await getAllProjects()
    const openSourceCount = projects.filter(
        (p) => p.visibility === "open-source"
    ).length
    const anonymizedCount = projects.length - openSourceCount

    return new ImageResponse(
        (
            <OgCard
                eyebrow="Static Portfolio"
                title={PORTFOLIO_TITLE}
                tagline="Full-stack, AI systems, and production architecture deep-dives across open-source platforms and commercial engagements."
                badgeLabel="Open-Source & Commercial"
                badgeVariant="portfolio"
                highlights={[
                    {
                        label: "Catalog",
                        value: `${projects.length} Engineering Case Studies`,
                    },
                    {
                        label: "Visibility",
                        value: `${openSourceCount} Open-Source · ${anonymizedCount} Anonymized`,
                    },
                    {
                        label: "Capabilities",
                        value: `${SKILL_PILLARS.length} Core Skill Pillars`,
                    },
                ]}
                footerPath={`${SITE_HOST}/portfolio`}
            />
        ),
        { ...size }
    )
}
