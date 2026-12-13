import type { Metadata } from "next"
import { SITE_URL } from "@/lib/site"
import "./globals.css"

const DEFAULT_TITLE = "Janaka Kariyawasam | Full-Stack, AI & 3D Engineer"
const DEFAULT_DESCRIPTION =
    "Full-stack, AI, and 3D software engineer specializing in Next.js, React, TypeScript, Python, and cloud architecture. Explore interactive 3D work and engineering case studies."

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: DEFAULT_TITLE,
        template: "%s | Janaka Kariyawasam",
    },
    description: DEFAULT_DESCRIPTION,
    openGraph: {
        type: "website",
        url: SITE_URL,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        siteName: "Janaka Kariyawasam Portfolio",
    },
    twitter: {
        card: "summary_large_image",
        creator: "Janaka Kariyawasam",
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-background antialiased">
                {children}
            </body>
        </html>
    )
}
