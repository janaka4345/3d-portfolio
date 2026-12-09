import { namespaceSvgIds, type CompiledCaseStudy } from "@/lib/portfolio"
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react"
import Link from "next/link"
import { VisibilityBadge } from "./VisibilityBadge"

interface ProjectCardProps {
    study: CompiledCaseStudy
    variant: "featured" | "archive"
    isLcpCandidate?: boolean
    className?: string
}

export function ProjectCard({
    study,
    variant,
    isLcpCandidate = false,
    className = "",
}: ProjectCardProps) {
    const { frontmatter: project, diagrams } = study
    const primaryDiagram = diagrams[0] ?? null
    const maxSkills = variant === "featured" ? 6 : 5

    return (
        <article
            className={`flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6 transition hover:border-slate-600 ${className}`}
        >
            <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <VisibilityBadge visibility={project.visibility} />
                        <span className="text-xs text-slate-400">{project.domain}</span>
                    </div>
                    <span className="text-xs text-slate-400">{project.timeframe}</span>
                </div>

                <h3 className="portfolio-heading mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    <Link
                        href={`/portfolio/${project.slug}`}
                        className="transition hover:text-sky-300"
                    >
                        {project.title}
                    </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.tagline}
                </p>

                {/* Single 16:9 visual preview (explicit dimensions, zero CLS) */}
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#090D16] aspect-video">
                    {project.visibility === "open-source" && project.coverImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                            src={project.coverImage.src}
                            alt={project.coverImage.alt}
                            width={project.coverImage.width}
                            height={project.coverImage.height}
                            loading={isLcpCandidate ? "eager" : "lazy"}
                            fetchPriority={isLcpCandidate ? "high" : "auto"}
                            className="h-full w-full object-cover"
                        />
                    ) : primaryDiagram ? (
                        <div
                            className="portfolio-svg-frame flex h-full w-full items-center justify-center p-2"
                            dangerouslySetInnerHTML={{
                                __html: namespaceSvgIds(
                                    primaryDiagram.svg,
                                    `card-${project.slug}`
                                ),
                            }}
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-slate-400">
                            {project.domain} · {project.role}
                        </div>
                    )}
                </div>

                {/* Mandatory 3 highlights */}
                <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {project.highlights.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-lg border border-slate-800/90 bg-[#090D16]/80 px-3 py-2"
                        >
                            <dt className="text-[11px] text-slate-400">{item.label}</dt>
                            <dd className="portfolio-heading mt-0.5 text-xs font-semibold text-white">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                {/* Canonical skill tags */}
                <ul
                    aria-label="Core technologies"
                    className="mt-4 flex flex-wrap gap-1.5"
                >
                    {project.skills.slice(0, maxSkills).map((skill) => (
                        <li
                            key={skill}
                            className="rounded-md bg-slate-800/90 px-2 py-0.5 text-[11px] font-medium text-slate-200"
                        >
                            {skill}
                        </li>
                    ))}
                    {project.skills.length > maxSkills && (
                        <li className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] text-slate-400">
                            +{project.skills.length - maxSkills}
                        </li>
                    )}
                </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition hover:text-sky-300"
                >
                    Read Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {project.visibility === "open-source" ? (
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-white"
                        >
                            {project.liveUrlLabel ?? "Live Demo"}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-white"
                        >
                            GitHub
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                    </div>
                ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Commercial · Anonymized
                    </span>
                )}
            </div>
        </article>
    )
}
