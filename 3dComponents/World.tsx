"use client"
import TouchInput from "@/components/custom/TouchInput"
import { useStateEngine } from "@/store/statEngine"
import {
    CameraControls,
    KeyboardControls,
    KeyboardControlsEntry
} from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Physics } from "@react-three/rapier"
import { Perf } from 'r3f-perf'
import { isMobile } from "react-device-detect"
import { MathUtils } from "three"
import Experience from "./Experience"
import Lights from "./Lights"
import CarouselButtons from "@/components/custom/CarouselButtons"
import { SkipToPortfolioLink } from "@/components/custom/PortfolioLink"
import { WebGLErrorBoundary, WebGLFallback } from "@/components/custom/WebGLFallback"
import Loading from "@/components/skeletons/Loading"
import { isWebGLAvailable } from "@/lib/experience/portfolioBridge"
import { Suspense, useEffect, useMemo, useRef, useState } from "react"

const World = ({
    showSkipLink = true,
    onWebGLUnavailable,
}: {
    showSkipLink?: boolean
    onWebGLUnavailable?: () => void
}) => {

    enum Controls {
        forward = "forward",
        back = "back",
        left = "left",
        right = "right",
        jump = "jump",
    }

    const map = useMemo<KeyboardControlsEntry<Controls>[]>(
        () => [
            { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
            { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
            { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
            { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
            { name: Controls.jump, keys: ["Space"] },
        ],
        []
    )

    const cameraControlsRef = useRef<CameraControls>(null)
    const page = useStateEngine((state) => state.page)
    const [webglSupported] = useState(() => isWebGLAvailable())

    useEffect(() => {
        cameraControlsRef.current?.reset()

        return () => { }
    }, [])

    useEffect(() => {
        if (!webglSupported) {
            onWebGLUnavailable?.()
        }
    }, [webglSupported, onWebGLUnavailable])

    if (!webglSupported) {
        return <WebGLFallback />
    }

    return (
        // <StrictMode>//TODO
        <>

            {page === "projects" && <CarouselButtons />}
            {page != "home" && <TouchInput />}
            <WebGLErrorBoundary onError={onWebGLUnavailable}>
            <KeyboardControls map={map}>
                <Suspense
                    fallback={
                        <>
                            <Loading className='w-16 h-16 absolute left-1/2 top-1/2' />
                            {showSkipLink && <SkipToPortfolioLink />}
                        </>
                    }
                >
                    <Canvas
                        style={{ touchAction: 'none', width: "100svw", height: "100svh" }}
                        camera={{
                            fov: 50,
                            near: 0.1,
                            far: 90,
                            position: [0, 0.8, 2.1],
                        }}
                    >
                        <CameraControls
                            ref={cameraControlsRef}
                            makeDefault
                            minDistance={2}
                            maxDistance={2.5}
                            minZoom={1}
                            maxZoom={2}
                            minPolarAngle={1.1}
                            maxPolarAngle={1.2}
                            minAzimuthAngle={0}
                            maxAzimuthAngle={0.3}
                            azimuthAngle={
                                isMobile ? 23 * MathUtils.DEG2RAD : undefined
                            }
                            distance={isMobile ? 3 : undefined}
                            mouseButtons={{
                                left: 1,
                                wheel: 16,
                                middle: 0,
                                right: 0,
                            }}
                            touches={{
                                one: 32,
                                two: 512,
                                three: 0,
                            }}
                            enabled={page === "home"}
                        />

                        <Physics
                        // debug
                        >
                            {/* <OrbitControls /> */}
                            {/* <Perf position="top-right" /> */}
                            <Lights />
                            <Experience />
                        </Physics>
                    </Canvas>
                </Suspense>
            </KeyboardControls>
            </WebGLErrorBoundary>
        </>
        // </StrictMode>
    )
}
export default World
