'use client'
import World from "@/3dComponents/World"
import Hero from "@/components/custom/Hero"
import MobilePortfolioNudge from "@/components/custom/MobilePortfolioNudge"
import { SkipToPortfolioLink } from "@/components/custom/PortfolioLink"
import StartAnimation from "@/components/custom/StartAnimation"
import Loading from "@/components/skeletons/Loading"
import { Suspense, useCallback, useEffect, useState } from "react"

export default function HomeClient({
    bootComplete = false,
    onBootComplete,
}: {
    bootComplete?: boolean
    onBootComplete?: () => void
}) {
    const [cue, setCue] = useState(false)
    const [webglUnavailable, setWebglUnavailable] = useState(false)
    const handleWebGLUnavailable = useCallback(() => {
        setWebglUnavailable(true)
    }, [])

    useEffect(() => {
        const timer = setTimeout(() => {
            setCue(true)
        }, 2000)
        return () => clearTimeout(timer)
    }, [])

    return (
        <main className="relative h-[100dvh] w-[100svw] overflow-hidden bg-[url('/lebombo_placeholder.jpg')] bg-cover bg-blend-lighten">
            <StartAnimation onComplete={onBootComplete} />
            {cue && (
                <Suspense
                    fallback={
                        <>
                            <Loading className="absolute left-1/2 top-1/2 h-16 w-16" />
                            {bootComplete && <SkipToPortfolioLink />}
                        </>
                    }
                >
                    <Hero />
                    {bootComplete && !webglUnavailable && (
                        <MobilePortfolioNudge />
                    )}
                    <World
                        showSkipLink={bootComplete}
                        onWebGLUnavailable={handleWebGLUnavailable}
                    />
                </Suspense>
            )}
        </main>
    )
}
