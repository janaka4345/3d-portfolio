"use client"

import React from "react"
import { PortfolioLink } from "./PortfolioLink"

export function WebGLFallback() {
    return (
        <div
            role="alert"
            className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#090D16]/90 p-6 text-slate-100 backdrop-blur-sm"
        >
            <div className="max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-8 text-center shadow-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                    3D Graphics Unavailable
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Your browser or device could not create a WebGL context for the
                    interactive 3D showcase. Explore all projects, architecture
                    diagrams, and case studies in the portfolio instead.
                </p>
                <PortfolioLink className="mt-6 inline-flex items-center justify-center rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus:outline-none focus:ring-4 focus:ring-sky-300/40">
                    View Portfolio →
                </PortfolioLink>
            </div>
        </div>
    )
}

interface WebGLErrorBoundaryProps {
    children: React.ReactNode
    onError?: () => void
}

interface WebGLErrorBoundaryState {
    hasError: boolean
}

export class WebGLErrorBoundary extends React.Component<
    WebGLErrorBoundaryProps,
    WebGLErrorBoundaryState
> {
    constructor(props: WebGLErrorBoundaryProps) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(): WebGLErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch() {
        this.props.onError?.()
    }

    render() {
        if (this.state.hasError) {
            return <WebGLFallback />
        }
        return this.props.children
    }
}
