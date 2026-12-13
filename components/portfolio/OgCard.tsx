import type { ProjectHighlight } from "@/lib/portfolio"
import { PERSON_JOB_TITLE, PERSON_NAME } from "@/lib/site"

export type OgBadgeVariant = "open-source" | "anonymized" | "portfolio"

export interface OgCardProps {
    eyebrow: string
    title: string
    tagline: string
    badgeLabel: string
    badgeVariant: OgBadgeVariant
    highlights: readonly ProjectHighlight[]
    footerPath: string
}

function getBadgeColors(variant: OgBadgeVariant): {
    border: string
    background: string
    text: string
    dot: string
} {
    if (variant === "open-source") {
        return {
            border: "rgba(56, 189, 248, 0.45)",
            background: "rgba(56, 189, 248, 0.14)",
            text: "#7DD3FC",
            dot: "#38BDF8",
        }
    }
    if (variant === "anonymized") {
        return {
            border: "rgba(251, 191, 36, 0.45)",
            background: "rgba(245, 158, 11, 0.14)",
            text: "#FDE68A",
            dot: "#FBBF24",
        }
    }
    return {
        border: "rgba(56, 189, 248, 0.45)",
        background: "rgba(56, 189, 248, 0.14)",
        text: "#38BDF8",
        dot: "#38BDF8",
    }
}

export function OgCard({
    eyebrow,
    title,
    tagline,
    badgeLabel,
    badgeVariant,
    highlights,
    footerPath,
}: OgCardProps) {
    const badge = getBadgeColors(badgeVariant)
    const titleFontSize = title.length > 36 ? 48 : 56

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#090D16",
                backgroundImage:
                    "radial-gradient(circle at 88% 12%, rgba(56, 189, 248, 0.18), transparent 46%), radial-gradient(circle at 10% 90%, rgba(14, 165, 233, 0.12), transparent 42%)",
                color: "#E2E8F0",
                padding: "54px 64px",
                fontFamily: "sans-serif",
            }}
        >
            {/* Top Bar: Eyebrow + Visibility Badge */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        fontSize: 18,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#38BDF8",
                    }}
                >
                    <div
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 9999,
                            backgroundColor: "#38BDF8",
                        }}
                    />
                    <span>{eyebrow}</span>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 18px",
                        borderRadius: 9999,
                        border: `1.5px solid ${badge.border}`,
                        backgroundColor: badge.background,
                        color: badge.text,
                        fontSize: 18,
                        fontWeight: 600,
                    }}
                >
                    <div
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: 9999,
                            backgroundColor: badge.dot,
                        }}
                    />
                    <span>{badgeLabel}</span>
                </div>
            </div>

            {/* Center: Title + Tagline */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    maxWidth: "1040px",
                }}
            >
                <div
                    style={{
                        fontSize: titleFontSize,
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                        color: "#FFFFFF",
                    }}
                >
                    {title}
                </div>
                <div
                    style={{
                        fontSize: 25,
                        lineHeight: 1.4,
                        color: "#CBD5E1",
                    }}
                >
                    {tagline}
                </div>
            </div>

            {/* Bottom: 3 Highlights Pills + Footer */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                    width: "100%",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        gap: 18,
                        width: "100%",
                    }}
                >
                    {highlights.slice(0, 3).map((item) => (
                        <div
                            key={item.label}
                            style={{
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 6,
                                padding: "16px 20px",
                                borderRadius: 14,
                                backgroundColor: "#111827",
                                border: "1px solid #1E293B",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.08em",
                                    color: "#38BDF8",
                                }}
                            >
                                {item.label}
                            </div>
                            <div
                                style={{
                                    fontSize: 20,
                                    fontWeight: 700,
                                    color: "#F8FAFC",
                                }}
                            >
                                {item.value}
                            </div>
                        </div>
                    ))}
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                        paddingTop: 16,
                        fontSize: 17,
                        color: "#94A3B8",
                    }}
                >
                    <span>
                        {PERSON_NAME} · {PERSON_JOB_TITLE}
                    </span>
                    <span style={{ color: "#38BDF8", fontWeight: 600 }}>
                        {footerPath}
                    </span>
                </div>
            </div>
        </div>
    )
}
