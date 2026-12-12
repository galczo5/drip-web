export interface PourStep {
  time: number
  label: string
  pourAmount?: number
  cumulative?: number
  pourDurationSeconds?: number
  instruction: string
}

export interface Recipe {
  id: string
  name: string
  author: string
  description: string
  tags: string[]
  coffeeGrams: number
  waterGrams: number
  ratio: string
  grind: string
  temperature: string
  totalTimeLabel: string
  totalTimeSeconds: number
  steps: PourStep[]
}
