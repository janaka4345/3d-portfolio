import { useAnimationStore } from "@/store/animationStore"
import { useStateEngine } from "@/store/statEngine"
import { useAnimations, useGLTF } from "@react-three/drei"
import { type ThreeElements } from "@react-three/fiber"

import { Ref, forwardRef, useEffect, useLayoutEffect, useMemo } from "react"
import {
    AnimationClip,
    type BufferGeometry,
    type Material,
    type Mesh,
    type NormalBufferAttributes,
    type Object3DEventMap,
} from "three"
import { resetCharacterAnimationController } from "./characterAnimationController"

const PlayerModel = (
    props: ThreeElements["mesh"],
    playerRef: Ref<
        Mesh<
            BufferGeometry<NormalBufferAttributes>,
            Material | Material[],
            Object3DEventMap
        >
    >
) => {
    //get the setAnimation Action from animation store

    const setAnimation = useAnimationStore((state) => state.setAnimations)

    // console.log("player model renderd")
    // const num = Math.floor(Math.random() * 5)
    // // const num = 6

    //loading the models and animations
    const { animationArray, playerAvatar } = useLoadGLTFModels()

    //provide the animation array to use animation
    const animation = useAnimations(animationArray, playerAvatar.scene)

    // console.log(animationArray);

    // const page = useStateEngine((state) => state.page)// cause re render

    useLayoutEffect(() => {
        playerAvatar.scene.traverse((child) => {
            if (child.isObject3D) {
                child.castShadow = true
            }
        })

        // Apply the initial waving animation before the first paint so the avatar never appears in a static bind pose
        if (useStateEngine.getState().page === "home") {
            const waveClip = animation.clips[0]
            const waveAction = waveClip ? animation.actions?.[waveClip.name] : null
            if (waveAction && !waveAction.isRunning()) {
                waveAction.reset().setEffectiveWeight(1).play()
                animation.mixer.update(0)
            }
        }
    }, [playerAvatar.scene, animation])

    useEffect(() => {
        resetCharacterAnimationController()
        setAnimation(animation)

        if (useStateEngine.getState().page === "home") {
            const waveClip = animation.clips[0]
            const waveAction = waveClip ? animation.actions?.[waveClip.name] : null
            if (waveAction && !waveAction.isRunning()) {
                waveAction.reset().setEffectiveWeight(1).play()
                animation.mixer.update(0)
            }
        }

        return () => {
            setAnimation(null)
            resetCharacterAnimationController()
        }
    }, [animation, setAnimation])

    return (
        <mesh ref={playerRef}>
            <primitive object={playerAvatar.scene} {...props} />
        </mesh>
    )
}

const PlayerAvatar = forwardRef(PlayerModel)
export default PlayerAvatar

function useLoadGLTFModels() {
    // Character model
    const playerAvatar = useGLTF("./avatarcompreed.glb")

    // Character animations: index 0 (M_Standing_Expressions_001) is played first on load
    const glbExpression = useGLTF("./M_Standing_Expressions_001.glb")
    const glbIdleVariation = useGLTF("./F_Standing_Idle_Variations_003.glb")
    const glbWave = useGLTF("./M_Standing_Expressions_013.glb")
    const glbIdle = useGLTF("./idle.glb")
    const glbWalk = useGLTF("./walking2.glb")

    // Memoize the clip array so useAnimations does not tear down and stop active actions on re-render
    const animationArray = useMemo<AnimationClip[]>(
        () => [
            glbExpression.animations[0],
            glbIdleVariation.animations[0],
            glbWave.animations[0],
            glbIdle.animations[0],
            glbWalk.animations[0],
        ],
        [
            glbExpression.animations,
            glbIdleVariation.animations,
            glbWave.animations,
            glbIdle.animations,
            glbWalk.animations,
        ]
    )

    return { animationArray, playerAvatar }
}
