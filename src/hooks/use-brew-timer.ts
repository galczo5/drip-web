import { useCallback, useEffect, useRef, useState } from "react"
import type { PourStep } from "@/lib/types"

export interface BrewTimerApi {
  elapsed: number
  running: boolean
  currentStep: PourStep | null
  currentStepIndex: number
  nextStep: PourStep | null
  finished: boolean
  progress: number
  start: () => void
  pause: () => void
  reset: () => void
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function useBrewTimer(steps: PourStep[], totalTimeSeconds: number): BrewTimerApi {
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)

  // Accumulated elapsed (seconds) at the moment the current run started.
  // Frozen while ticking so we can compute drift-free elapsed from a timestamp.
  const accumulatedRef = useRef(0)
  // Timestamp (ms) when the current run started, or null when not ticking.
  const startedAtRef = useRef<number | null>(null)

  const start = useCallback(() => {
    if (startedAtRef.current !== null) return
    startedAtRef.current = Date.now()
    setRunning(true)
  }, [])

  const pause = useCallback(() => {
    if (startedAtRef.current === null) return
    accumulatedRef.current += (Date.now() - startedAtRef.current) / 1000
    startedAtRef.current = null
    setElapsed(accumulatedRef.current)
    setRunning(false)
  }, [])

  const reset = useCallback(() => {
    accumulatedRef.current = 0
    startedAtRef.current = null
    setElapsed(0)
    setRunning(false)
  }, [])

  useEffect(() => {
    if (!running || totalTimeSeconds <= 0) return

    const tick = () => {
      if (startedAtRef.current === null) return
      const next = accumulatedRef.current + (Date.now() - startedAtRef.current) / 1000
      if (next >= totalTimeSeconds) {
        accumulatedRef.current = totalTimeSeconds
        startedAtRef.current = null
        setElapsed(totalTimeSeconds)
        setRunning(false)
        return
      }
      setElapsed(next)
    }

    const id = window.setInterval(tick, 100)
    return () => window.clearInterval(id)
  }, [running, totalTimeSeconds])

  const finished = elapsed >= totalTimeSeconds
  const progress = totalTimeSeconds > 0 ? clamp(elapsed / totalTimeSeconds, 0, 1) : 1

  // currentStep: the LAST step whose time <= elapsed (null if elapsed precedes the first step).
  let currentStepIndex = -1
  for (let i = 0; i < steps.length; i++) {
    if (steps[i].time <= elapsed) currentStepIndex = i
  }
  const currentStep = currentStepIndex === -1 ? null : steps[currentStepIndex]

  // nextStep: the FIRST step whose time > elapsed (null when there is none).
  let nextStep: PourStep | null = null
  for (let i = 0; i < steps.length; i++) {
    if (steps[i].time > elapsed) {
      nextStep = steps[i]
      break
    }
  }

  return {
    elapsed,
    running,
    currentStep,
    currentStepIndex,
    nextStep,
    finished,
    progress,
    start,
    pause,
    reset,
  }
}
