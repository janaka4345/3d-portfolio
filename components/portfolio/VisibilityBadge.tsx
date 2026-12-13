import type { ProjectFrontmatter } from "@/lib/portfolio"

interface VisibilityBadgeProps {
    visibility: ProjectFrontmatter["visibility"]
}

export function VisibilityBadge({ visibility }: VisibilityBadgeProps) {
    if (visibility === "open-source") {
        return (
            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-inset ring-emerald-500/30">
                Open-Source
            </span>
        )
    }

    return (
        <span className="inline-flex items-center rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-300 ring-1 ring-inset ring-amber-500/30">
            Anonymized Project
        </span>
    )
}
