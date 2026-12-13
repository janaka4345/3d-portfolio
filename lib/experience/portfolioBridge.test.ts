import assert from "node:assert/strict"
import { describe, it } from "node:test"

import {
    MOBILE_NUDGE_DISMISSED_KEY,
    dismissMobileNudge,
    isMobileNudgeDismissed,
    isWebGLAvailable,
    shouldShowMobileNudge,
} from "./portfolioBridge.ts"

describe("isWebGLAvailable", () => {
    it("returns true and releases probe context when webgl2 context is available", () => {
        let lostCalled = false
        const fakeCanvas = {
            getContext(type: string) {
                if (type === "webgl2") {
                    return {
                        getExtension(ext: string) {
                            if (ext === "WEBGL_lose_context") {
                                return {
                                    loseContext() {
                                        lostCalled = true
                                    },
                                }
                            }
                            return null
                        },
                    }
                }
                return null
            },
        }

        assert.equal(isWebGLAvailable(() => fakeCanvas), true)
        assert.equal(lostCalled, true)
    })

    it("falls back to webgl when webgl2 is unavailable", () => {
        const tried: string[] = []
        const fakeCanvas = {
            getContext(type: string) {
                tried.push(type)
                if (type === "webgl") {
                    return { getExtension: () => null }
                }
                return null
            },
        }

        assert.equal(isWebGLAvailable(() => fakeCanvas), true)
        assert.deepEqual(tried, ["webgl2", "webgl"])
    })

    it("returns false when no WebGL context can be created", () => {
        const fakeCanvas = {
            getContext() {
                return null
            },
        }

        assert.equal(isWebGLAvailable(() => fakeCanvas), false)
    })

    it("returns false when canvas creation or getContext throws", () => {
        assert.equal(
            isWebGLAvailable(() => {
                throw new Error("WebGL disabled by policy")
            }),
            false
        )
    })
})

describe("mobile nudge session state", () => {
    function createMemoryStorage() {
        const map = new Map<string, string>()
        return {
            getItem(key: string) {
                return map.has(key) ? (map.get(key) ?? null) : null
            },
            setItem(key: string, value: string) {
                map.set(key, value)
            },
        }
    }

    it("persists dismissal in session storage for the tab session", () => {
        const storage = createMemoryStorage()

        assert.equal(isMobileNudgeDismissed(storage), false)

        dismissMobileNudge(storage)

        assert.equal(storage.getItem(MOBILE_NUDGE_DISMISSED_KEY), "1")
        assert.equal(isMobileNudgeDismissed(storage), true)
    })

    it("handles restricted storage that throws without crashing", () => {
        const throwingStorage = {
            getItem() {
                throw new Error("SecurityError")
            },
            setItem() {
                throw new Error("SecurityError")
            },
        }

        assert.equal(isMobileNudgeDismissed(throwingStorage), false)
        assert.doesNotThrow(() => dismissMobileNudge(throwingStorage))
    })

    it("shows the mobile nudge only on the home page when not dismissed", () => {
        assert.equal(shouldShowMobileNudge({ page: "home", dismissed: false }), true)
        assert.equal(shouldShowMobileNudge({ page: "home", dismissed: true }), false)
        assert.equal(shouldShowMobileNudge({ page: "skills", dismissed: false }), false)
        assert.equal(shouldShowMobileNudge({ page: "projects", dismissed: false }), false)
        assert.equal(shouldShowMobileNudge({ page: null, dismissed: false }), false)
    })
})
