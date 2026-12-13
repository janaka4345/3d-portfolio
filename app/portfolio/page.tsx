import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter"
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader"
import { ProjectCard } from "@/components/portfolio/ProjectCard"
import {
    buildPortfolioJsonLd,
    getAllCaseStudies,
    PORTFOLIO_DESCRIPTION,
    PORTFOLIO_TITLE,
    serializeJsonLd,
    SKILL_PILLARS,
} from "@/lib/portfolio"
import { ArrowDownRight, Box, Mail } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: PORTFOLIO_TITLE,
    description: PORTFOLIO_DESCRIPTION,
    alternates: {
        canonical: "/portfolio",
    },
    openGraph: {
        type: "website",
        url: "/portfolio",
        title: PORTFOLIO_TITLE,
        description: PORTFOLIO_DESCRIPTION,
    },
}

function getBentoSpanClass(index: number, totalFeatured: number): string {
    if (totalFeatured === 1) return "md:col-span-12"
    if (index === 0) return "md:col-span-8"
    if (index === 1) return "md:col-span-4"
    return "md:col-span-6"
}

export default async function StaticPortfolioPage() {
    const studies = await getAllCaseStudies()
    const featured = studies.filter((s) => s.frontmatter.featured)
    const archive = studies.filter((s) => !s.frontmatter.featured)
    const jsonLd = buildPortfolioJsonLd(studies.map((s) => s.frontmatter))

    return (
        <div className="min-h-screen bg-[#090D16] text-[#E2E8F0]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
            />
            <PortfolioHeader />

            <main className="mx-auto max-w-6xl space-y-16 px-6 pt-12">
                {/* 60/40 Split Hero + Static 4-Skill Pillar Capability Matrix */}
                <section
                    id="capabilities"
                    className="grid grid-cols-1 gap-8 scroll-mt-24 lg:grid-cols-12 lg:items-start"
                >
                    <div className="lg:col-span-7 lg:pr-4">
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                            Engineering Portfolio &amp; Architecture Case Studies
                        </p>
                        <h1 className="portfolio-heading mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
                            Full-stack, AI systems, and production architecture.
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
                            End-to-end engineering work by Janaka Kariyawasam spanning
                            deterministic clinical AI safety, stateful LangGraph orchestration,
                            modular Python &amp; TypeScript backends, hardened AWS delivery, and
                            real-time 3D web graphics.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="#case-studies"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                            >
                                Explore Case Studies
                                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                            >
                                <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                                Contact
                            </a>
                            {/* Plain HTML <a> ensures clean full navigation to the 3D Experience */}
                            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                            <a
                                href="/"
                                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 hover:text-white"
                            >
                                <Box className="h-4 w-4" aria-hidden="true" />
                                Explore in 3D
                            </a>
                        </div>
                    </div>

                    {/* Static 4-Skill Pillar Capability Matrix (zero client JS) */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                        {SKILL_PILLARS.map((pillar) => (
                            <div
                                key={pillar.id}
                                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-4"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="portfolio-heading text-sm font-bold text-white">
                                            {pillar.name}
                                        </h2>
                                        <a
                                            href="#case-studies"
                                            className="text-xs font-medium text-sky-400 transition hover:text-sky-300"
                                            aria-label={`Work — jump to Case Studies for ${pillar.name}`}
                                        >
                                            Work ↓
                                        </a>
                                    </div>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                                        {pillar.description}
                                    </p>
                                </div>
                                <ul className="mt-3 flex flex-wrap gap-1">
                                    {pillar.skills.slice(0, 4).map((skill) => (
                                        <li
                                            key={skill}
                                            className="rounded bg-slate-800/90 px-1.5 py-0.5 text-[11px] text-slate-300"
                                        >
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Featured 4 Asymmetric 12-Column Bento Grid (8/4 + 6/6) */}
                <section id="case-studies" className="scroll-mt-24 space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h2 className="portfolio-heading text-2xl font-bold text-white">
                                Featured Case Studies
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Flagship open-source and commercial engineering deep-dives.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                        {featured.map((study, index) => (
                            <ProjectCard
                                key={study.frontmatter.slug}
                                study={study}
                                variant="featured"
                                isLcpCandidate={index === 0}
                                className={getBentoSpanClass(index, featured.length)}
                            />
                        ))}
                    </div>
                </section>

                {/* Additional Projects Archive (2-Column Grid) */}
                {archive.length > 0 && (
                    <section id="archive" className="space-y-6">
                        <div>
                            <h2 className="portfolio-heading text-xl font-bold text-white">
                                Additional Projects ({archive.length})
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Complete catalog of shipped open-source platforms and anonymized
                                commercial team engagements.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {archive.map((study) => (
                                <ProjectCard
                                    key={study.frontmatter.slug}
                                    study={study}
                                    variant="archive"
                                />
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <PortfolioFooter />
        </div>
    )
}
