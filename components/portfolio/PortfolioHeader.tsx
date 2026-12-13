import { Box } from "lucide-react"
import Link from "next/link"

interface PortfolioHeaderProps {
    isDetailPage?: boolean
}

export function PortfolioHeader({ isDetailPage = false }: PortfolioHeaderProps) {
    const anchorPrefix = isDetailPage ? "/portfolio" : ""

    return (
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
                <div className="flex items-center gap-3">
                    <Link
                        href="/portfolio"
                        className="portfolio-heading text-base font-bold tracking-tight text-white transition hover:text-sky-300"
                    >
                        Janaka Kariyawasam
                    </Link>
                </div>

                <nav aria-label="Portfolio navigation" className="flex items-center gap-5 text-sm">
                    <a
                        href={`${anchorPrefix}#capabilities`}
                        className="hidden text-slate-300 transition hover:text-white sm:inline"
                    >
                        Capabilities
                    </a>
                    <a
                        href={`${anchorPrefix}#case-studies`}
                        className="hidden text-slate-300 transition hover:text-white sm:inline"
                    >
                        Case Studies
                    </a>
                    <a
                        href={`${anchorPrefix}#contact`}
                        className="hidden text-slate-300 transition hover:text-white sm:inline"
                    >
                        Contact
                    </a>
                    {/* Plain HTML <a> forces a full document load so WebGL/Three.js stays isolated from /portfolio* */}
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a
                        href="/"
                        className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/10 px-3.5 py-1.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 hover:text-white"
                    >
                        <Box className="h-4 w-4" aria-hidden="true" />
                        Explore in 3D
                    </a>
                </nav>
            </div>
        </header>
    )
}
