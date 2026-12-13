import { CaseStudyGallery } from "@/components/portfolio/CaseStudyGallery"
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter"
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader"
import { VisibilityBadge } from "@/components/portfolio/VisibilityBadge"
import {
    buildCaseStudyJsonLd,
    getAllProjectSlugs,
    getCaseStudyBySlug,
    serializeJsonLd,
} from "@/lib/portfolio"
import {
    ArrowLeft,
    ArrowRight,
    ExternalLink,
    Github,
    ShieldCheck,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

export const dynamicParams = false

interface CaseStudyPageProps {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
    const slugs = await getAllProjectSlugs()
    return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
    params,
}: CaseStudyPageProps): Promise<Metadata> {
    const { slug } = await params
    const data = await getCaseStudyBySlug(slug)
    if (!data) {
        return {
            title: "Case Study Not Found",
        }
    }

    const { frontmatter: project } = data.caseStudy
    const canonicalPath = `/portfolio/${project.slug}`

    return {
        title: `${project.title} — Case Study`,
        description: project.tagline,
        alternates: {
            canonical: canonicalPath,
        },
        openGraph: {
            type: "article",
            url: canonicalPath,
            title: `${project.title} — Case Study`,
            description: project.tagline,
        },
    }
}

export default async function CaseStudyDetailPage({
    params,
}: CaseStudyPageProps) {
    const { slug } = await params
    const data = await getCaseStudyBySlug(slug)
    if (!data) {
        notFound()
    }

    const { caseStudy, prev, next } = data
    const { frontmatter: project, html, toc, diagrams } = caseStudy
    const jsonLd = buildCaseStudyJsonLd(project)

    return (
        <div className="min-h-screen bg-[#090D16] text-[#E2E8F0]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
            />
            <PortfolioHeader isDetailPage />

            {/* Full-Bleed #111827 Header Band */}
            <section className="border-b border-slate-800 bg-[#111827]">
                <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 transition hover:text-sky-300"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Back to Portfolio
                    </Link>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                        <VisibilityBadge visibility={project.visibility} />
                        <span className="text-xs font-medium text-slate-300">
                            {project.domain}
                        </span>
                        <span className="text-xs text-slate-400" aria-hidden="true">
                            ·
                        </span>
                        <span className="text-xs text-slate-400">
                            {project.role}
                        </span>
                        <span className="text-xs text-slate-400" aria-hidden="true">
                            ·
                        </span>
                        <span className="text-xs text-slate-400">
                            {project.timeframe}
                        </span>
                    </div>

                    <h1 className="portfolio-heading mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                        {project.title}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                        {project.tagline}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                        Team Context: {project.teamContext}
                    </p>

                    {project.visibility === "open-source" ? (
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                            >
                                {project.liveUrlLabel ?? "Live Demo"}
                                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#090D16] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                            >
                                <Github className="h-4 w-4" aria-hidden="true" />
                                View Repository
                            </a>
                        </div>
                    ) : (
                        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
                            <ShieldCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                                aria-hidden="true"
                            />
                            <p>{project.ndaNotice}</p>
                        </div>
                    )}

                    {/* 3-Column Highlights Strip */}
                    <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {project.highlights.map((highlight) => (
                            <div
                                key={highlight.label}
                                className="rounded-xl border border-slate-800 bg-[#090D16] p-4"
                            >
                                <dt className="text-xs text-slate-400">
                                    {highlight.label}
                                </dt>
                                <dd className="portfolio-heading mt-1 text-base font-bold text-white">
                                    {highlight.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    {/* Canonical Skills */}
                    <ul
                        aria-label="Technologies used"
                        className="mt-6 flex flex-wrap gap-1.5"
                    >
                        {project.skills.map((skill) => (
                            <li
                                key={skill}
                                className="rounded-md border border-slate-800 bg-[#090D16]/70 px-2.5 py-1 text-xs text-slate-200"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Zero-JS CSS Scroll-Snap Gallery */}
            <CaseStudyGallery
                screenshots={
                    project.visibility === "open-source"
                        ? project.screenshots
                        : undefined
                }
                diagrams={diagrams}
            />

            {/* 68ch Reading Column + Sticky Right-Hand Contents Outline */}
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 pt-12 lg:grid-cols-[1fr_220px]">
                <main className="min-w-0 max-w-[68ch]">
                    <article
                        className="case-study-prose"
                        dangerouslySetInnerHTML={{ __html: html }}
                    />

                    {/* Prev / Next Case Study Navigation */}
                    <nav
                        aria-label="Case Study navigation"
                        className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800 pt-8 sm:grid-cols-2"
                    >
                        {prev ? (
                            <Link
                                href={`/portfolio/${prev.slug}`}
                                className="group rounded-xl border border-slate-800 bg-[#111827] p-4 text-left transition hover:border-sky-400"
                            >
                                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                                    Previous Case Study
                                </span>
                                <p className="portfolio-heading mt-1 text-sm font-semibold text-white group-hover:text-sky-300">
                                    {prev.title}
                                </p>
                            </Link>
                        ) : (
                            <Link
                                href="/portfolio"
                                className="group rounded-xl border border-slate-800 bg-[#111827] p-4 text-left transition hover:border-sky-400"
                            >
                                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                                    Portfolio Hub
                                </span>
                                <p className="portfolio-heading mt-1 text-sm font-semibold text-white group-hover:text-sky-300">
                                    All Case Studies
                                </p>
                            </Link>
                        )}

                        {next ? (
                            <Link
                                href={`/portfolio/${next.slug}`}
                                className="group rounded-xl border border-slate-800 bg-[#111827] p-4 text-right transition hover:border-sky-400"
                            >
                                <span className="inline-flex items-center justify-end gap-1 text-xs text-slate-400">
                                    Next Case Study
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <p className="portfolio-heading mt-1 text-sm font-semibold text-white group-hover:text-sky-300">
                                    {next.title}
                                </p>
                            </Link>
                        ) : (
                            <Link
                                href="/portfolio#contact"
                                className="group rounded-xl border border-slate-800 bg-[#111827] p-4 text-right transition hover:border-sky-400"
                            >
                                <span className="inline-flex items-center justify-end gap-1 text-xs text-slate-400">
                                    Start a Conversation
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <p className="portfolio-heading mt-1 text-sm font-semibold text-white group-hover:text-sky-300">
                                    Get in Touch
                                </p>
                            </Link>
                        )}
                    </nav>
                </main>

                {/* Sticky Contents Outline (Desktop) */}
                <aside aria-label="Table of contents" className="hidden lg:block">
                    <div className="sticky top-24 space-y-2.5 border-l border-slate-800 pl-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Contents
                        </p>
                        <ul className="space-y-2">
                            {toc.map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        className="block text-xs leading-snug text-slate-400 transition hover:text-sky-300"
                                    >
                                        {item.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>

            <PortfolioFooter />
        </div>
    )
}
