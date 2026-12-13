import { Inter, Space_Grotesk } from "next/font/google"
import "./portfolio.css"

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    display: "swap",
    adjustFontFallback: true,
    variable: "--font-space",
})

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    adjustFontFallback: true,
    variable: "--font-inter",
})

export default function StaticPortfolioLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div
            className={`portfolio-root min-h-screen antialiased selection:bg-sky-500/30 selection:text-sky-100 ${spaceGrotesk.variable} ${inter.variable}`}
        >
            {children}
        </div>
    )
}
