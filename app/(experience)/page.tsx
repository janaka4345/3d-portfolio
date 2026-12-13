import { PortfolioLink, SkipToPortfolioLink } from "@/components/custom/PortfolioLink"
import type { Metadata } from "next"
import HomeLoader from "../HomeLoader"

export const metadata: Metadata = {
    alternates: {
        canonical: "/",
    },
}

export default function Home() {
    return (
        <>
            <HomeLoader bootEscapeHatch={<SkipToPortfolioLink />} />
            <noscript>
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090D16] p-6 text-slate-100">
                    <div className="max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-8 text-center shadow-2xl">
                        <h2 className="text-2xl font-bold tracking-tight text-white">
                            Interactive 3D Showcase Requires JavaScript
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                            JavaScript is currently disabled in your browser. You can
                            browse all engineering case studies, architecture diagrams,
                            and project links without WebGL or client scripts.
                        </p>
                        <PortfolioLink className="mt-6 inline-flex items-center justify-center rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
                            View Portfolio →
                        </PortfolioLink>
                    </div>
                </div>
            </noscript>
        </>
    )
}
