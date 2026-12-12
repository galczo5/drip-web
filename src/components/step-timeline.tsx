import { useEffect, useRef } from "react"
import type { PourStep } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface StepTimelineProps {
  steps: PourStep[]
  currentStepIndex: number
  finished: boolean
  autoScroll?: boolean
}

export function StepTimeline({
  steps,
  currentStepIndex,
  finished,
  autoScroll = false,
}: StepTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null)

  // Keep the active step in view as the brew progresses.
  useEffect(() => {
    if (!autoScroll || currentStepIndex < 0) return
    const item = listRef.current?.children[currentStepIndex] as
      | HTMLElement
      | undefined
    item?.scrollIntoView({ block: "nearest", behavior: "smooth" })
  }, [autoScroll, currentStepIndex])

  return (
    <ol ref={listRef} className="space-y-1">
      {steps.map((step, index) => {
        const isActive = !finished && index === currentStepIndex
        const isDone = finished || index < currentStepIndex

        return (
          <li
            key={index}
            className={cn(
              "flex gap-3 rounded-lg px-3 py-2",
              isActive && "bg-muted",
              isDone && "opacity-60",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs",
                isDone || isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground",
              )}
            >
              {isDone ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-sm font-medium">{step.label}</span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {formatTime(step.time)}
                </span>
                {step.pourAmount != null ? (
                  <Badge variant="secondary">{step.pourAmount} g</Badge>
                ) : null}
                {step.pourDurationSeconds != null ? (
                  <Badge variant="outline">
                    pour {step.pourDurationSeconds} s
                  </Badge>
                ) : null}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {step.instruction}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
