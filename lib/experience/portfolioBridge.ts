export const MOBILE_NUDGE_DISMISSED_KEY = "portfolio-mobile-nudge-dismissed"

type WebGLProbeContext = {
    getExtension?: (name: string) => { loseContext?: () => void } | null
}

type CanvasLike = {
    getContext: (contextId: string) => unknown
}

type StorageLike = Pick<Storage, "getItem" | "setItem">

export function isWebGLAvailable(
    createCanvas?: () => CanvasLike | null
): boolean {
    try {
        const canvas = createCanvas
            ? createCanvas()
            : typeof document !== "undefined"
              ? document.createElement("canvas")
              : null

        if (!canvas) {
            return false
        }

        const contextIds = ["webgl2", "webgl", "experimental-webgl"]
        for (const contextId of contextIds) {
            const context = canvas.getContext(contextId) as WebGLProbeContext | null
            if (context) {
                context.getExtension?.("WEBGL_lose_context")?.loseContext?.()
                return true
            }
        }

        return false
    } catch {
        return false
    }
}

function resolveSessionStorage(storage?: StorageLike | null): StorageLike | null {
    if (storage !== undefined) {
        return storage
    }
    try {
        return typeof window !== "undefined" ? window.sessionStorage : null
    } catch {
        return null
    }
}

export function isMobileNudgeDismissed(storage?: StorageLike | null): boolean {
    try {
        const target = resolveSessionStorage(storage)
        return target?.getItem(MOBILE_NUDGE_DISMISSED_KEY) === "1"
    } catch {
        return false
    }
}

export function dismissMobileNudge(storage?: StorageLike | null): void {
    try {
        const target = resolveSessionStorage(storage)
        target?.setItem(MOBILE_NUDGE_DISMISSED_KEY, "1")
    } catch {
        // Ignore storage errors in restricted browser environments.
    }
}

export type ExperiencePage = "load" | "home" | "skills" | "projects"

export function shouldShowMobileNudge({
    page,
    dismissed,
}: {
    page: ExperiencePage | null
    dismissed: boolean
}): boolean {
    return page === "home" && !dismissed
}
