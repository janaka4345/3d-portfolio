"use client"

import {
    dismissMobileNudge,
    isMobileNudgeDismissed,
    shouldShowMobileNudge,
} from "@/lib/experience/portfolioBridge"
import { useStateEngine } from "@/store/statEngine"
import { useState } from "react"
import { PortfolioLink } from "./PortfolioLink"

export default function MobilePortfolioNudge() {
    const page = useStateEngine((state) => state.page)
    const [dismissed, setDismissed] = useState(() => isMobileNudgeDismissed())

    if (!shouldShowMobileNudge({ page, dismissed })) {
        return null
    }

    const handleDismiss = () => {
        dismissMobileNudge()
        setDismissed(true)
    }

    return (
        <aside
            aria-label="Quick link to portfolio"
            className="pointer-events-auto fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100svw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-sky-400/60 bg-slate-950/90 px-4 py-2 text-xs font-medium text-slate-100 shadow-lg backdrop-blur-md lg:hidden"
        >
            <span className="truncate">Want a faster overview?</span>
            <PortfolioLink className="whitespace-nowrap font-semibold text-sky-300 underline-offset-2 transition hover:text-white hover:underline focus:outline-none focus:ring-2 focus:ring-sky-300">
                View Portfolio →
            </PortfolioLink>
            <button
                type="button"
                onClick={handleDismiss}
                aria-label="Dismiss portfolio nudge"
                className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-300 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
                ×
            </button>
        </aside>
    )
}
