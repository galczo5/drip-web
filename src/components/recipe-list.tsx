import type { Recipe } from "@/lib/types"
import { RecipeCard } from "@/components/recipe-card"

interface RecipeListProps {
  recipes: Recipe[]
  selectedId: string
  onSelect: (id: string) => void
}

export function RecipeList({ recipes, selectedId, onSelect }: RecipeListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          selected={recipe.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
