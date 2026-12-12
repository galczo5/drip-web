import type { Recipe } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface RecipeDetailProps {
  recipe: Recipe
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  )
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{recipe.name}</CardTitle>
        <CardDescription>by {recipe.author}</CardDescription>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {recipe.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {recipe.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
          <Stat label="Coffee" value={`${recipe.coffeeGrams} g`} />
          <Stat label="Water" value={`${recipe.waterGrams} g`} />
          <Stat label="Ratio" value={recipe.ratio} />
          <Stat label="Grind" value={recipe.grind} />
          <Stat label="Temperature" value={recipe.temperature} />
          <Stat label="Total time" value={recipe.totalTimeLabel} />
        </div>
      </CardContent>
    </Card>
  )
}
