"use client"

import Loading from "@/components/skeletons/Loading"
import dynamic from "next/dynamic"
import { useState, type ReactNode } from "react"

const HomeClient = dynamic(() => import("./HomeClient"), {
    ssr: false,
    loading: () => (
        <main className="relative flex h-[100dvh] w-[100svw] items-center justify-center overflow-hidden bg-background">
            <Loading className="h-16 w-16" />
        </main>
    ),
})

export default function HomeLoader({
    bootEscapeHatch,
}: {
    bootEscapeHatch: ReactNode
}) {
    const [bootComplete, setBootComplete] = useState(false)

    return (
        <>
            <HomeClient
                bootComplete={bootComplete}
                onBootComplete={() => setBootComplete(true)}
            />
            {!bootComplete && bootEscapeHatch}
        </>
    )
}
