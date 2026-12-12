import { useCallback, useEffect, useRef, useState } from "react"
import type { Recipe } from "@/lib/types"
import { useBrewTimer } from "@/hooks/use-brew-timer"
import { useWakeLock } from "@/hooks/use-wake-lock"
import { formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { StepTimeline } from "@/components/step-timeline"
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react"

interface BrewTimerProps {
  recipe: Recipe
  fullscreen: boolean
  onSessionChange?: (active: boolean) => void
}

export function BrewTimer({
  recipe,
  fullscreen,
  onSessionChange,
}: BrewTimerProps) {
  const {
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
  } = useBrewTimer(recipe.steps, recipe.totalTimeSeconds)

  // Keep the screen on while the timer is running.
  useWakeLock(running)

  const [soundOn, setSoundOn] = useState(true)
  const audioContextRef = useRef<AudioContext | null>(null)
  const previousStepIndexRef = useRef(currentStepIndex)

  // Create/resume the AudioContext. Call this within a user gesture (e.g. the
  // Start button) so the browser's autoplay policy doesn't keep it suspended
  // and silence the beeps.
  const getAudioContext = useCallback(() => {
    let context = audioContextRef.current
    if (!context) {
      context = new AudioContext()
      audioContextRef.current = context
    }
    if (context.state === "suspended") {
      void context.resume()
    }
    return context
  }, [])

  const playBeep = useCallback(() => {
    const context = getAudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = "sine"
    oscillator.frequency.value = 880
    gain.gain.value = 0.08
    oscillator.connect(gain)
    gain.connect(context.destination)
    const startTime = context.currentTime
    oscillator.start(startTime)
    oscillator.stop(startTime + 0.15)
  }, [getAudioContext])

  useEffect(() => {
    const previousIndex = previousStepIndexRef.current
    previousStepIndexRef.current = currentStepIndex
    if (running && soundOn && currentStepIndex > previousIndex) {
      playBeep()
    }
  }, [currentStepIndex, running, soundOn, playBeep])

  return (
    <Card className={cn(fullscreen && "fixed inset-0 z-50 rounded-none ring-0")}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <CardTitle>Brew</CardTitle>
            <p className="text-sm text-muted-foreground">{recipe.name}</p>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
              onClick={() => setSoundOn((value) => !value)}
            >
              {soundOn ? <Volume2 /> : <VolumeX />}
            </Button>
            {fullscreen ? (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Exit fullscreen"
                onClick={() => {
                  reset()
                  onSessionChange?.(false)
                }}
              >
                <X />
              </Button>
            ) : null}
          </div>
        </div>
      </CardHeader>
      <CardContent
        className={
          fullscreen ? "flex min-h-0 flex-1 flex-col gap-5" : "space-y-5"
        }
      >
        <div className="text-center">
          <div className="font-mono text-6xl font-semibold tabular-nums tracking-tight">
            {formatTime(elapsed)}
          </div>
        </div>

        <Progress value={Math.round(progress * 100)} />

        {finished ? (
          <div className="rounded-lg bg-primary/10 p-4 text-center">
            <p className="text-lg font-semibold">Done — enjoy!</p>
            <p className="text-sm text-muted-foreground">
              Your {recipe.name} is ready.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {currentStep ? (
              <>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Now · {currentStep.label}
                </p>
                {currentStep.pourDurationSeconds != null ? (
                  <p className="text-sm font-medium">
                    Pour for {currentStep.pourDurationSeconds} s
                  </p>
                ) : null}
                <p className="text-base">{currentStep.instruction}</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Press Start to begin brewing.
              </p>
            )}
            {nextStep ? (
              <p className="text-sm text-muted-foreground">
                Next: {nextStep.label} at {formatTime(nextStep.time)}
              </p>
            ) : null}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {finished ? (
            <Button
              variant="default"
              onClick={() => {
                reset()
                start()
              }}
            >
              <RotateCcw />
              Brew again
            </Button>
          ) : (
            <>
              <Button
                variant="default"
                onClick={() => {
                  if (running) {
                    pause()
                  } else {
                    getAudioContext()
                    start()
                    onSessionChange?.(true)
                  }
                }}
              >
                {running ? <Pause /> : <Play />}
                {running ? "Pause" : "Start"}
              </Button>
              <Button variant="outline" onClick={reset}>
                <RotateCcw />
                Reset
              </Button>
            </>
          )}
        </div>

        <div className={cn(fullscreen && "min-h-0 flex-1 overflow-y-auto")}>
          <StepTimeline
            steps={recipe.steps}
            currentStepIndex={currentStepIndex}
            finished={finished}
            autoScroll={fullscreen}
          />
        </div>
      </CardContent>
    </Card>
  )
}
