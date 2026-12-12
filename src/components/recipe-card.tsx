import type { Recipe } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface RecipeCardProps {
  recipe: Recipe
  selected: boolean
  onSelect: (id: string) => void
}

export function RecipeCard({ recipe, selected, onSelect }: RecipeCardProps) {
  return (
    <Card
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={() => onSelect(recipe.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onSelect(recipe.id)
        }
      }}
      className={cn(
        "cursor-pointer transition-all",
        selected ? "ring-2 ring-primary" : "hover:ring-primary/40",
      )}
    >
      <CardHeader>
        <CardTitle>{recipe.name}</CardTitle>
        <CardDescription>by {recipe.author}</CardDescription>
        {selected ? (
          <CardAction>
            <Check className="size-4 text-primary" aria-hidden="true" />
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-wrap gap-1.5">
        <Badge variant="secondary">{recipe.coffeeGrams} g</Badge>
        <Badge variant="secondary">{recipe.ratio}</Badge>
        <Badge variant="outline">{recipe.totalTimeLabel}</Badge>
      </CardContent>
    </Card>
  )
}
