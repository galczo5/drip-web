import type { Recipe } from "@/lib/types"

export const recipes: Recipe[] = [
  {
    id: "hoffmann",
    name: "The Ultimate V60 Technique",
    author: "James Hoffmann",
    description:
      "A simple, repeatable recipe that keeps the cone full and the bed even. Start here — only a few pours and easy-to-remember timings.",
    tags: ["Beginner-friendly", "2 cups"],
    coffeeGrams: 30,
    waterGrams: 500,
    ratio: "1:16.7",
    grind: "Medium-fine",
    temperature: "Just off boil (~100 °C)",
    totalTimeLabel: "3:30",
    totalTimeSeconds: 210,
    steps: [
      {
        time: 0,
        label: "Bloom",
        pourAmount: 60,
        cumulative: 60,
        pourDurationSeconds: 10,
        instruction:
          "Pour 60 g of water (2× coffee weight) in a spiral, then swirl the brewer until the slurry looks evenly mixed. Bloom for up to 45 s.",
      },
      {
        time: 45,
        label: "Pour to 300 g",
        pourAmount: 240,
        cumulative: 300,
        pourDurationSeconds: 30,
        instruction:
          "Pour to 300 g total (60% of brew weight) with light agitation. Aim to reach it by 1:15.",
      },
      {
        time: 75,
        label: "Pour to 500 g",
        pourAmount: 200,
        cumulative: 500,
        pourDurationSeconds: 30,
        instruction:
          "Pour to 500 g total, a little slower and gentler. Aim to reach it by 1:45.",
      },
      {
        time: 105,
        label: "Stir & swirl",
        instruction:
          "Stir once clockwise and once anticlockwise to knock grounds off the sides, let it drain a little, then give a gentle swirl to flatten the bed.",
      },
      {
        time: 210,
        label: "Finish",
        instruction:
          "Drawdown should finish around 3:30. Remove the dripper and enjoy.",
      },
    ],
  },
  {
    id: "kasuya-4-6",
    name: "4:6 Method",
    author: "Tetsu Kasuya",
    description:
      "The 2016 World Brewers Cup–winning method. Split the water 40% / 60%: the first two pours set sweetness vs acidity, the last three pours set strength.",
    tags: ["2016 World Brewers Cup", "Pulse pours"],
    coffeeGrams: 20,
    waterGrams: 300,
    ratio: "1:15",
    grind: "Coarse",
    temperature: "92–93 °C",
    totalTimeLabel: "3:30",
    totalTimeSeconds: 210,
    steps: [
      {
        time: 0,
        label: "Pour 50 g",
        pourAmount: 50,
        cumulative: 50,
        pourDurationSeconds: 10,
        instruction:
          "Pour 50 g. First pour of the 40% phase — a smaller first pour favors sweetness.",
      },
      {
        time: 45,
        label: "Pour 70 g",
        pourAmount: 70,
        cumulative: 120,
        pourDurationSeconds: 10,
        instruction:
          "Pour 70 g to reach 120 g total, completing the 40% phase. Wait for the water to almost fully drain before the next pour.",
      },
      {
        time: 90,
        label: "Pour 60 g",
        pourAmount: 60,
        cumulative: 180,
        pourDurationSeconds: 10,
        instruction: "Pour 60 g to 180 g total (first pour of the 60% phase).",
      },
      {
        time: 130,
        label: "Pour 60 g",
        pourAmount: 60,
        cumulative: 240,
        pourDurationSeconds: 10,
        instruction: "Pour 60 g to 240 g total.",
      },
      {
        time: 160,
        label: "Pour 60 g",
        pourAmount: 60,
        cumulative: 300,
        pourDurationSeconds: 10,
        instruction: "Pour 60 g to 300 g total.",
      },
      {
        time: 210,
        label: "Remove dripper",
        instruction: "Remove the dripper at 3:30, even if a little water remains.",
      },
    ],
  },
  {
    id: "rao",
    name: "Scott Rao Method",
    author: "Scott Rao",
    description:
      "The “Rao spin” flattens the coffee bed for an even extraction. Fewer, gentler pours over a slightly longer brew.",
    tags: ["Rao spin", "Gentle pours"],
    coffeeGrams: 20,
    waterGrams: 330,
    ratio: "1:16.5",
    grind: "Medium-fine",
    temperature: "97 °C",
    totalTimeLabel: "4:00–4:30",
    totalTimeSeconds: 240,
    steps: [
      {
        time: 0,
        label: "Bloom & spin",
        pourAmount: 60,
        cumulative: 60,
        pourDurationSeconds: 10,
        instruction:
          "Pour 60 g and spin the brewer hard right away so every ground gets wet (the “Rao spin”). Wait about 40 s.",
      },
      {
        time: 40,
        label: "Pour to 200 g",
        pourAmount: 140,
        cumulative: 200,
        pourDurationSeconds: 20,
        instruction:
          "Pour to 200 g total, then give a very short, gentle spin.",
      },
      {
        time: 90,
        label: "Pour to 330 g",
        pourAmount: 130,
        cumulative: 330,
        pourDurationSeconds: 40,
        instruction:
          "When the slurry is about 70% drained (≈ 1:30), pour to 330 g with a steady, low stream, then spin gently once more.",
      },
      {
        time: 240,
        label: "Finish",
        instruction: "Let it drain. Total time is about 4:00–4:30. Remove and enjoy.",
      },
    ],
  },
  {
    id: "hario-basic",
    name: "Hario Starter Recipe",
    author: "Hario",
    description:
      "Hario's own one-cup recipe — a gentle starting point that's easy to dial in.",
    tags: ["Starter recipe", "1 cup"],
    coffeeGrams: 15,
    waterGrams: 250,
    ratio: "1:16.7",
    grind: "Medium",
    temperature: "92–94 °C",
    totalTimeLabel: "2:30–3:00",
    totalTimeSeconds: 165,
    steps: [
      {
        time: 0,
        label: "Bloom 45 g",
        pourAmount: 45,
        cumulative: 45,
        pourDurationSeconds: 10,
        instruction:
          "Pour 45 g, centre first and spiralling out, without touching the paper. Wait 30–45 s.",
      },
      {
        time: 45,
        label: "Pour to 150 g",
        pourAmount: 105,
        cumulative: 150,
        pourDurationSeconds: 20,
        instruction:
          "Pour to 150 g in slow circles, then pause and let the bed drop.",
      },
      {
        time: 90,
        label: "Pour to 250 g",
        pourAmount: 100,
        cumulative: 250,
        pourDurationSeconds: 20,
        instruction:
          "Pour to 250 g, still in slow circles and keeping water off the paper.",
      },
      {
        time: 165,
        label: "Finish",
        instruction: "Let it drain. The brew should finish between 2:30 and 3:00.",
      },
    ],
  },
]
