export interface Basic { id: string; title: string; emoji: string; summary: string; points: string[] }

export const basics: Basic[] = [
  { id: "knife", title: "Knife Cuts", emoji: "🔪", summary: "Dice, mince, julienne: safe and even.", points: ["Curl your fingertips into a 'claw' when holding food.", "Mince: chop very fine, rock the blade.", "Dice: cut into even cubes so they cook at the same rate.", "Julienne: thin matchsticks, great for ginger and carrots."] },
  { id: "measure", title: "Measuring Flour", emoji: "🥄", summary: "Spoon & level for perfect bakes.", points: ["Fluff flour in the bag first.", "Spoon it into the cup; don't scoop with the cup.", "Level off with the back of a knife.", "Best of all: weigh it! 1 cup ≈ 125g."] },
  { id: "knead", title: "Kneading Dough", emoji: "👐", summary: "Push, fold, turn and repeat.", points: ["Push dough away with the heel of your hand.", "Fold it back over, turn a quarter.", "Repeat 8–10 minutes until smooth.", "Windowpane test: stretch thin. It shouldn't tear."] },
  { id: "proof", title: "Proofing Dough", emoji: "⏳", summary: "Let yeast do the work.", points: ["Cover with a damp towel or cling wrap.", "Find a warm spot (around 27–30°C).", "Doubled in size = ready.", "Poke test: dent springs back slowly."] },
  { id: "doneness", title: "Checking Doneness", emoji: "🌡️", summary: "Know when it's ready.", points: ["Chicken: juices run clear, 74°C inside.", "Fish: flakes easily with a fork.", "Cakes: toothpick comes out clean.", "Bread: bottom sounds hollow when tapped."] },
  { id: "saute", title: "Garlic & Onion Sauté", emoji: "🧄", summary: "The gisa foundation of Filipino food.", points: ["Medium heat, not high.", "Garlic first until light golden.", "Then onion until soft and translucent.", "Add tomatoes next if the recipe calls for it."] },
];
export const getBasic = (id: string) => basics.find((b) => b.id === id);
