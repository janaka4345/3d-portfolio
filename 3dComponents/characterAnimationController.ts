import { useAnimationStore } from "@/store/animationStore"
import { useCharacterAction } from "@/store/characterActionStore"
import { useStateEngine } from "@/store/statEngine"
import { RootState } from "@react-three/fiber"

const setState = useStateEngine.getState().setState
const setPrevState = useStateEngine.getState().setPrevState
const setPrevPage = useStateEngine.getState().setPrevPage

//variable declaration only once
let characterMove
let page
let prevPage
let animation
let currentState
let previousState
let prevAction

let idleAnimationNumber = 0
let prevIdleAnimationNumber = -1
let homeStartTime: number | null = null

export const resetCharacterAnimationController = () => {
    idleAnimationNumber = 0
    prevIdleAnimationNumber = -1
    homeStartTime = null
}

const characterAnimationController = (state: RootState) => {
    // get the character moves with key presses
    characterMove = useCharacterAction.getState()
    // get the current page state
    page = useStateEngine.getState().page
    prevPage = useStateEngine.getState().prevPage
    // get the animations from store
    animation = useAnimationStore.getState().animations

    if (!animation) return

    // get the set animation and animation current / previous state from store
    currentState = useStateEngine.getState().state
    previousState = useStateEngine.getState().prevState

    prevAction = useStateEngine.getState().prevAction

    // change the character state based on player input
    if (
        (characterMove.forward ||
            characterMove.back ||
            characterMove.left ||
            characterMove.right) &&
        currentState != "walk"
    ) {
        setState("walk")
        setPrevState("idle")
    }
    if (
        !characterMove.forward &&
        !characterMove.back &&
        !characterMove.left &&
        !characterMove.right &&
        currentState != "idle"
    ) {
        setState("idle")
        setPrevState("walk")
    }

    // returning to home from another page: restart rotation at the waving animation (clip 0)
    if (page === "home" && prevPage != null) {
        animation.actions?.[animation.clips[1].name]?.fadeOut(1)
        animation.actions?.[animation.clips[4].name]?.fadeOut(1)
        homeStartTime = state.clock.getElapsedTime()
        idleAnimationNumber = 0
        prevIdleAnimationNumber = -1
        setPrevPage(null)
    }

    if (page === "home") {
        if (homeStartTime === null) {
            homeStartTime = state.clock.getElapsedTime()
        }
        const homeElapsed = Math.max(0, state.clock.getElapsedTime() - homeStartTime)
        idleAnimationNumber = Math.floor((homeElapsed * 0.1) % 3)

        const nextAction = animation.actions?.[animation.clips[idleAnimationNumber].name]

        if (idleAnimationNumber != prevIdleAnimationNumber || (nextAction && !nextAction.isRunning())) {
            if (prevIdleAnimationNumber !== -1 && prevIdleAnimationNumber !== idleAnimationNumber) {
                animation.actions?.[animation.clips[prevIdleAnimationNumber].name]?.fadeOut(2)
                nextAction?.reset().fadeIn(2).play()
            } else if (nextAction && !nextAction.isRunning()) {
                // First animation on load: apply immediately at full weight (no fade-in from static bind pose)
                nextAction.reset().setEffectiveWeight(1).play()
            } else if (nextAction) {
                nextAction.setEffectiveWeight(1)
            }

            if (currentState != "idle") {
                setState("idle")
            }
            prevIdleAnimationNumber = idleAnimationNumber
        }
    }

    if (
        (page === "skills" || page === "projects") &&
        currentState != previousState &&
        currentState === "walk"
    ) {
        if (prevIdleAnimationNumber !== -1 && prevIdleAnimationNumber !== 4) {
            animation.actions?.[animation.clips[prevIdleAnimationNumber].name]?.fadeOut(1)
        }
        animation.actions?.[animation.clips[1].name]?.fadeOut(1)
        animation.actions?.[animation.clips[4].name]?.reset().fadeIn(1).play()
        setPrevState("walk")
        prevIdleAnimationNumber = 4
    }

    if (
        (page === "skills" || page === "projects") &&
        currentState != previousState &&
        currentState === "idle"
    ) {
        if (prevIdleAnimationNumber !== -1 && prevIdleAnimationNumber !== 1) {
            animation.actions?.[animation.clips[prevIdleAnimationNumber].name]?.fadeOut(1)
        }
        animation.actions?.[animation.clips[4].name]?.fadeOut(1)
        animation.actions?.[animation.clips[1].name]?.reset().fadeIn(1).play()
        setPrevState("idle")
        prevIdleAnimationNumber = 1
    }
}
export default characterAnimationController
