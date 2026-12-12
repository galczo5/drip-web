import { useState } from "react"
import { recipes } from "@/data/recipes"
import { RecipeList } from "@/components/recipe-list"
import { RecipeDetail } from "@/components/recipe-detail"
import { BrewTimer } from "@/components/brew-timer"

function App() {
  const [selectedId, setSelectedId] = useState(recipes[0].id)
  const selectedRecipe =
    recipes.find((recipe) => recipe.id === selectedId) ?? recipes[0]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <main className="grid gap-6 lg:grid-cols-2">
        <RecipeList
          recipes={recipes}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <div className="space-y-6">
          <RecipeDetail recipe={selectedRecipe} />
          <BrewTimer key={selectedRecipe.id} recipe={selectedRecipe} />
        </div>
      </main>
    </div>
  )
}

export default App
