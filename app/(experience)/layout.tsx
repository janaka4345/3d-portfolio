import { Navbar } from "@/components/custom/Navbar"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import { Poppins } from "next/font/google"

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "800"],
    variable: "--font-sans",
})

export default function ExperienceLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className={cn("min-h-screen font-sans", poppins.variable)}>
            <Navbar />
            {children}
            <Toaster position="bottom-right" expand={false} richColors />
        </div>
    )
}
