import type { AnchorHTMLAttributes, ReactNode } from "react"

type PortfolioLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    children: ReactNode
}

/**
 * Plain HTML <a> to /portfolio (never next/link) so leaving the 3D Experience
 * triggers a full document load that cleanly tears down WebGL, Three.js, and Rapier WASM.
 */
export function PortfolioLink({ children, ...props }: PortfolioLinkProps) {
    return (
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a href="/portfolio" {...props}>
            {children}
        </a>
    )
}

export function SkipToPortfolioLink() {
    return (
        <PortfolioLink className="fixed bottom-10 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full border border-sky-400/70 bg-slate-950/90 px-5 py-2.5 text-sm font-semibold text-sky-300 shadow-lg backdrop-blur-sm transition hover:border-sky-300 hover:bg-slate-900 hover:text-white focus:outline-none focus:ring-4 focus:ring-sky-300/40">
            Skip to Portfolio →
        </PortfolioLink>
    )
}
