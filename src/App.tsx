import { useEffect, useState } from "react"
import { recipes } from "@/data/recipes"
import { RecipeList } from "@/components/recipe-list"
import { RecipeDetail } from "@/components/recipe-detail"
import { BrewTimer } from "@/components/brew-timer"

function App() {
  const [selectedId, setSelectedId] = useState(recipes[0].id)
  const [fullscreen, setFullscreen] = useState(false)
  const selectedRecipe =
    recipes.find((recipe) => recipe.id === selectedId) ?? recipes[0]

  // Lock page scroll while in fullscreen brew mode.
  useEffect(() => {
    if (!fullscreen) return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [fullscreen])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <main className="grid gap-6 lg:grid-cols-2">
        <div className={fullscreen ? "hidden" : undefined}>
          <RecipeList
            recipes={recipes}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        <div className="space-y-6">
          <div className={fullscreen ? "hidden" : undefined}>
            <RecipeDetail recipe={selectedRecipe} />
          </div>
          <BrewTimer
            key={selectedRecipe.id}
            recipe={selectedRecipe}
            fullscreen={fullscreen}
            onSessionChange={setFullscreen}
          />
        </div>
      </main>
    </div>
  )
}

export default App
