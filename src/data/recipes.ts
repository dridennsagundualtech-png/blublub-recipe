import catFilipino from "@/assets/cat-filipino.jpg";
import catBaking from "@/assets/cat-baking.jpg";
import catLight from "@/assets/cat-light.jpg";
import catMealprep from "@/assets/cat-mealprep.jpg";

export type Category = "filipino" | "baking" | "light" | "mealprep";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Section = "meat" | "vegetables" | "baking" | "pantry" | "dairy";

export interface Ingredient {
  name: string;
  qty: number;
  unit: string; // cups/tbsp/pcs
  metric: number;
  metricUnit: string; // g/ml/pcs
  section: Section;
}
export interface Step {
  text: string;
  tip: string;
  emoji: string;
  timerMin?: number | undefined;
  basic?: string | undefined;
}
export interface Recipe {
  id: string;
  name: string;
  category: Category;
  emoji: string;
  blurb: string;
  prep: number;
  cook: number;
  servings: number;
  difficulty: Difficulty;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  equipment: string[];
  ingredients: Ingredient[];
  steps: Step[];
  where: string;
  subs: string;
  lighterSwap?: string | undefined;
  /** Meal prep: how many days it keeps in the fridge */
  keepsDays?: number | undefined;
  storage?: string | undefined;
}

export const categories: { id: Category; name: string; emoji: string; image: string; tagline: string }[] = [
  { id: "filipino", name: "Filipino Cuisine", emoji: "🍲", image: catFilipino, tagline: "Lutong bahay classics" },
  { id: "baking", name: "Baking", emoji: "🧁", image: catBaking, tagline: "Breads & sweet treats" },
  { id: "light", name: "Light Meals", emoji: "🥗", image: catLight, tagline: "Calorie-smart favorites" },
  { id: "mealprep", name: "Meal Prep", emoji: "🍱", image: catMealprep, tagline: "Cook once, eat for days" },
];

const recipeImgs = import.meta.glob<string>("../assets/recipes/*.jpg", { eager: true, import: "default" });
export const recipeImage = (r: { id: string; category: Category }) =>
  recipeImgs[`../assets/recipes/${r.id}.jpg`] ?? categoryImage(r.category);
const stepImgs = import.meta.glob<string>("../assets/steps/*.jpg", { eager: true, import: "default" });
export const stepImage = (recipeId: string, index: number) => stepImgs[`../assets/steps/${recipeId}-${index + 1}.jpg`];
export const categoryImage = (c: Category) => categories.find((x) => x.id === c)!.image;

const i = (name: string, qty: number, unit: string, metric: number, metricUnit: string, section: Section): Ingredient => ({
  name, qty, unit, metric, metricUnit, section,
});
const s = (text: string, tip: string, emoji: string, timerMin?: number, basic?: string): Step => ({ text, tip, emoji, timerMin, basic });

const garlic = (n = 6) => i("garlic cloves, minced", n, "pcs", n, "pcs", "vegetables");
const onion = (n = 1) => i("onion, chopped", n, "pcs", n * 150, "g", "vegetables");
const oil = (t = 2) => i("cooking oil", t, "tbsp", t * 15, "ml", "pantry");
const sauteStep = s("Heat oil in the pan. Sauté garlic until golden, then add onion until soft.", "Garlic first, on medium heat, so it turns sweet and golden, not bitter.", "🧄", undefined, "saute");

const base = { where: "Available at any palengke or supermarket.", subs: "Ask your suki at the palengke for the freshest cuts." };

export const recipes: Recipe[] = [
  // ---------- FILIPINO ----------
  {
    id: "chicken-adobo", name: "Chicken Adobo", category: "filipino", emoji: "🍗", blurb: "The national favorite: savory, tangy and garlicky.",
    prep: 10, cook: 40, servings: 4, difficulty: "Beginner", kcal: 520, protein: 38, carbs: 6, fat: 36,
    equipment: ["🍳 Pan", "🔪 Knife", "🥄 Spoon"],
    ingredients: [i("chicken thighs", 1, "kg", 1000, "g", "meat"), i("soy sauce", 0.5, "cup", 120, "ml", "pantry"), i("cane vinegar", 0.33, "cup", 80, "ml", "pantry"), garlic(8), i("bay leaves", 3, "pcs", 3, "pcs", "pantry"), i("peppercorns", 1, "tsp", 3, "g", "pantry"), oil(1)],
    steps: [
      s("Marinate the chicken in soy sauce, garlic and peppercorns.", "Even 15 minutes lets the flavors start soaking in.", "🥣", 15),
      s("Sear the chicken pieces in oil until browned on both sides.", "Searing first creates deep, roasty flavor.", "🍳", undefined, "doneness"),
      s("Add the marinade, vinegar and bay leaves. Don't stir until it boils.", "Letting vinegar boil unstirred cooks off its harsh sharpness.", "🫗"),
      s("Cover and simmer until the chicken is tender and the sauce reduces.", "Low and slow makes the meat fall-off-the-bone soft.", "⏲️", 30),
    ],
    ...base, subs: "Pork belly works too. Use coconut vinegar if no cane vinegar.", lighterSwap: "light-adobo",
  },
  {
    id: "sinigang-baboy", name: "Sinigang na Baboy", category: "filipino", emoji: "🍜", blurb: "Comforting sour tamarind soup with pork and veggies.",
    prep: 15, cook: 60, servings: 5, difficulty: "Beginner", kcal: 480, protein: 30, carbs: 12, fat: 34,
    equipment: ["🍲 Pot", "🔪 Knife"],
    ingredients: [i("pork ribs", 1, "kg", 1000, "g", "meat"), i("tamarind soup mix", 1, "pack", 40, "g", "pantry"), i("tomatoes, quartered", 2, "pcs", 200, "g", "vegetables"), onion(), i("radish (labanos), sliced", 1, "pcs", 200, "g", "vegetables"), i("kangkong", 1, "bunch", 200, "g", "vegetables"), i("fish sauce", 2, "tbsp", 30, "ml", "pantry")],
    steps: [
      s("Boil pork in water with onion and tomatoes. Skim off scum.", "Skimming keeps the broth clear and clean-tasting.", "🍲", 45),
      s("Add radish and the tamarind mix. Simmer.", "Radish needs a head start since it's the firmest veggie.", "🥬", 8),
      s("Season with fish sauce, then add kangkong last.", "Kangkong wilts in a minute; add it last so it stays green.", "🌿", 1),
    ],
    ...base, subs: "Use fresh sampalok for a brighter sourness.", lighterSwap: "sinigang-isda",
  },
  {
    id: "tinola", name: "Chicken Tinola", category: "filipino", emoji: "🥣", blurb: "Gingery chicken soup with papaya and malunggay.",
    prep: 10, cook: 40, servings: 4, difficulty: "Beginner", kcal: 330, protein: 32, carbs: 10, fat: 18,
    equipment: ["🍲 Pot", "🔪 Knife"],
    ingredients: [i("chicken, cut up", 1, "kg", 1000, "g", "meat"), i("ginger, julienned", 2, "tbsp", 30, "g", "vegetables"), garlic(4), onion(), i("green papaya, wedged", 1, "pcs", 400, "g", "vegetables"), i("malunggay leaves", 1, "cup", 30, "g", "vegetables"), i("fish sauce", 2, "tbsp", 30, "ml", "pantry"), oil(1)],
    steps: [
      s("Sauté ginger, garlic and onion in oil until fragrant.", "Ginger is the soul of tinola; let it bloom in oil.", "🫚", undefined, "saute"),
      s("Add chicken and fish sauce. Cook until chicken turns opaque.", "Browning lightly seals in juices.", "🍗", 5),
      s("Pour in 6 cups water and simmer. Add papaya.", "Papaya absorbs the gingery broth as it cooks.", "🍲", 25),
      s("Add malunggay, turn off heat.", "Residual heat is enough for delicate leaves.", "🌿"),
    ],
    ...base, subs: "Sayote can replace papaya; chili leaves replace malunggay.",
  },
  {
    id: "kare-kare", name: "Kare-Kare", category: "filipino", emoji: "🥜", blurb: "Rich peanut stew with oxtail and veggies.",
    prep: 20, cook: 150, servings: 6, difficulty: "Advanced", kcal: 640, protein: 40, carbs: 18, fat: 46,
    equipment: ["🍲 Pot", "🍳 Pan", "🔪 Knife"],
    ingredients: [i("oxtail", 1, "kg", 1000, "g", "meat"), i("peanut butter", 0.5, "cup", 130, "g", "pantry"), i("toasted rice flour", 3, "tbsp", 25, "g", "baking"), i("annatto powder", 1, "tbsp", 7, "g", "pantry"), i("eggplant, sliced", 2, "pcs", 300, "g", "vegetables"), i("string beans", 1, "bunch", 200, "g", "vegetables"), i("pechay", 1, "bunch", 200, "g", "vegetables"), i("bagoong alamang", 0.25, "cup", 60, "g", "pantry"), garlic(5), onion()],
    steps: [
      s("Boil oxtail until very tender.", "Oxtail is full of collagen that needs time to melt.", "🐂", 120),
      s("Sauté garlic and onion, add annatto, then the oxtail and some broth.", "Annatto gives the signature orange color.", "🧄", undefined, "saute"),
      s("Stir in peanut butter and toasted rice flour until thick.", "Toasted rice flour thickens and adds nuttiness.", "🥜", 5),
      s("Blanch the veggies separately, then arrange. Serve with bagoong.", "Separate blanching keeps veggies bright and crisp.", "🍆", 3),
    ],
    ...base, subs: "Use beef tripe or shank instead of oxtail.",
  },
  {
    id: "pancit-canton", name: "Pancit Canton", category: "filipino", emoji: "🍝", blurb: "Stir-fried egg noodles for long life and celebrations.",
    prep: 20, cook: 20, servings: 6, difficulty: "Intermediate", kcal: 450, protein: 20, carbs: 60, fat: 14,
    equipment: ["🥘 Wok", "🔪 Knife"],
    ingredients: [i("canton noodles", 1, "pack", 450, "g", "pantry"), i("chicken breast, sliced", 0.5, "kg", 500, "g", "meat"), i("cabbage, shredded", 2, "cups", 150, "g", "vegetables"), i("carrot, julienned", 1, "pcs", 100, "g", "vegetables"), i("soy sauce", 0.25, "cup", 60, "ml", "pantry"), i("oyster sauce", 2, "tbsp", 30, "ml", "pantry"), garlic(5), onion(), oil(2)],
    steps: [
      sauteStep,
      s("Add chicken and stir-fry until cooked.", "High heat gives a light char without steaming.", "🍗", 5),
      s("Add 2 cups water, soy and oyster sauce. Bring to boil.", "This liquid is what the noodles drink up.", "🫗"),
      s("Add noodles and veggies; toss until liquid is absorbed.", "Toss with tongs to avoid breaking the noodles.", "🍝", 5),
    ],
    ...base,
  },
  {
    id: "lumpiang-shanghai", name: "Lumpiang Shanghai", category: "filipino", emoji: "🥢", blurb: "Crispy pork spring rolls everyone fights over.",
    prep: 40, cook: 20, servings: 6, difficulty: "Intermediate", kcal: 420, protein: 18, carbs: 24, fat: 28,
    equipment: ["🍳 Deep pan", "🥣 Bowl"],
    ingredients: [i("ground pork", 0.5, "kg", 500, "g", "meat"), i("carrot, minced", 1, "pcs", 100, "g", "vegetables"), onion(), garlic(4), i("egg", 1, "pcs", 1, "pcs", "dairy"), i("lumpia wrappers", 30, "pcs", 30, "pcs", "pantry"), i("salt & pepper", 1, "tsp", 5, "g", "pantry"), oil(16)],
    steps: [
      s("Mix pork, carrot, onion, garlic, egg, salt and pepper.", "The egg binds the filling so it won't crumble.", "🥣"),
      s("Roll a thin log of filling in each wrapper; seal with water.", "Thin rolls cook through before the wrapper burns.", "🌯", undefined, "knife"),
      s("Deep fry in medium-hot oil until golden.", "Too hot = raw inside. Medium heat is key.", "🔥", 6, "doneness"),
    ],
    ...base, lighterSwap: "steamed-lumpia",
  },
  {
    id: "ginisang-monggo", name: "Ginisang Monggo", category: "filipino", emoji: "🫘", blurb: "Friday's mung bean stew with greens.",
    prep: 10, cook: 50, servings: 5, difficulty: "Beginner", kcal: 310, protein: 18, carbs: 36, fat: 10,
    equipment: ["🍲 Pot"],
    ingredients: [i("mung beans", 1, "cup", 200, "g", "pantry"), i("pork, diced", 0.25, "kg", 250, "g", "meat"), i("tomato, chopped", 1, "pcs", 100, "g", "vegetables"), garlic(4), onion(), i("ampalaya leaves or spinach", 2, "cups", 60, "g", "vegetables"), i("fish sauce", 2, "tbsp", 30, "ml", "pantry"), oil(1)],
    steps: [
      s("Boil mung beans in 6 cups water until soft and splitting.", "Fully soft beans make it creamy.", "🫘", 35),
      s("Sauté garlic, onion, tomato, then pork until browned.", "Tomatoes add gentle sweetness.", "🧄", 8, "saute"),
      s("Add beans and fish sauce; simmer, then add greens.", "Greens go in last for color.", "🌿", 5),
    ],
    ...base,
  },
  {
    id: "pinakbet", name: "Pinakbet", category: "filipino", emoji: "🎃", blurb: "Ilocano veggie medley with bagoong.",
    prep: 15, cook: 25, servings: 4, difficulty: "Beginner", kcal: 260, protein: 12, carbs: 20, fat: 15,
    equipment: ["🥘 Wok", "🔪 Knife"],
    ingredients: [i("pork belly, sliced", 0.25, "kg", 250, "g", "meat"), i("squash, cubed", 2, "cups", 300, "g", "vegetables"), i("eggplant", 2, "pcs", 200, "g", "vegetables"), i("ampalaya", 1, "pcs", 150, "g", "vegetables"), i("okra", 8, "pcs", 100, "g", "vegetables"), i("bagoong isda", 2, "tbsp", 30, "g", "pantry"), garlic(4), onion()],
    steps: [
      s("Render pork belly until crisp; sauté garlic and onion in the fat.", "Rendered fat carries flavor into the veggies.", "🥓", 8, "saute"),
      s("Add squash and 1 cup water; cook until half-soft.", "Squash takes longest, so it goes first.", "🎃", 6),
      s("Add remaining veggies and bagoong. Cover and cook.", "Shake the pan instead of stirring to keep veggies intact.", "🍆", 6, "doneness"),
    ],
    ...base,
  },
  {
    id: "bistek", name: "Bistek Tagalog", category: "filipino", emoji: "🥩", blurb: "Beef in soy-calamansi with sweet onion rings.",
    prep: 40, cook: 20, servings: 4, difficulty: "Intermediate", kcal: 430, protein: 34, carbs: 10, fat: 28,
    equipment: ["🍳 Pan", "🔪 Knife"],
    ingredients: [i("beef sirloin, thinly sliced", 0.5, "kg", 500, "g", "meat"), i("soy sauce", 0.33, "cup", 80, "ml", "pantry"), i("calamansi juice", 0.25, "cup", 60, "ml", "vegetables"), onion(2), garlic(4), oil(2)],
    steps: [
      s("Marinate beef in soy sauce, calamansi and garlic.", "Calamansi acid tenderizes the beef.", "🍋", 30, "knife"),
      s("Fry onion rings briefly; set aside.", "Keep them slightly crisp for texture.", "🧅", 2),
      s("Sear beef quickly, add marinade and simmer. Top with onions.", "Quick searing keeps thin beef tender.", "🥩", 10),
    ],
    ...base,
  },
  {
    id: "sisig", name: "Pork Sisig", category: "filipino", emoji: "🔥", blurb: "Sizzling chopped pork from Pampanga.",
    prep: 30, cook: 60, servings: 4, difficulty: "Advanced", kcal: 600, protein: 32, carbs: 6, fat: 50,
    equipment: ["🍲 Pot", "🍳 Pan", "🔪 Knife"],
    ingredients: [i("pork belly or face", 0.75, "kg", 750, "g", "meat"), i("chicken liver", 100, "g", 100, "g", "meat"), onion(2), i("chilies", 3, "pcs", 3, "pcs", "vegetables"), i("calamansi juice", 3, "tbsp", 45, "ml", "vegetables"), i("mayonnaise", 2, "tbsp", 30, "g", "dairy"), i("egg", 1, "pcs", 1, "pcs", "dairy")],
    steps: [
      s("Boil pork until tender.", "Boiling first makes it tender before crisping.", "🍲", 40),
      s("Grill or pan-fry pork until crispy, then finely chop.", "The crispy bits are the best part!", "🔪", 10, "knife"),
      s("Sauté onion, liver and chilies; add pork, calamansi and mayo.", "Calamansi cuts through richness.", "🌶️", 5),
      s("Serve on a hot plate topped with a raw egg.", "Mix the egg into the sizzle right away.", "🍳"),
    ],
    ...base,
  },
  {
    id: "arroz-caldo", name: "Arroz Caldo", category: "filipino", emoji: "🍚", blurb: "Ginger rice porridge for rainy days.",
    prep: 10, cook: 45, servings: 5, difficulty: "Beginner", kcal: 360, protein: 22, carbs: 44, fat: 10,
    equipment: ["🍲 Pot"],
    ingredients: [i("chicken, cut up", 0.5, "kg", 500, "g", "meat"), i("glutinous rice", 1, "cup", 200, "g", "pantry"), i("ginger, julienned", 2, "tbsp", 30, "g", "vegetables"), garlic(6), onion(), i("fish sauce", 2, "tbsp", 30, "ml", "pantry"), i("safflower (kasubha)", 1, "tsp", 1, "g", "pantry"), oil(2)],
    steps: [
      s("Sauté ginger, garlic and onion; add chicken.", "Save some fried garlic for topping!", "🫚", 5, "saute"),
      s("Add rice and toast for a minute, then 8 cups water.", "Toasting rice adds a nutty depth.", "🍚"),
      s("Simmer, stirring often, until thick. Season and add kasubha.", "Stir so the rice doesn't stick to the bottom.", "🥄", 35),
    ],
    ...base,
  },
  // ---------- BAKING ----------
  {
    id: "pandesal", name: "Classic Pandesal", category: "baking", emoji: "🥖", blurb: "Soft, slightly sweet breakfast rolls.",
    prep: 30, cook: 15, servings: 24, difficulty: "Intermediate", kcal: 140, protein: 4, carbs: 24, fat: 3,
    equipment: ["🥣 Bowl", "⚖️ Scale", "🔥 Oven", "🍪 Tray"],
    ingredients: [i("bread flour", 4, "cups", 500, "g", "baking"), i("instant yeast", 2, "tsp", 7, "g", "baking"), i("sugar", 0.33, "cup", 65, "g", "baking"), i("salt", 1, "tsp", 6, "g", "pantry"), i("warm milk", 1.25, "cups", 300, "ml", "dairy"), i("butter, melted", 4, "tbsp", 56, "g", "dairy"), i("egg", 1, "pcs", 1, "pcs", "dairy"), i("breadcrumbs", 0.5, "cup", 50, "g", "baking")],
    steps: [
      s("Mix flour, yeast, sugar and salt. Add milk, egg and butter.", "Spoon & level flour so you don't add too much.", "🥣", undefined, "measure"),
      s("Knead for 10 minutes until smooth and stretchy.", "Kneading builds gluten for a soft, chewy crumb.", "👐", 10, "knead"),
      s("Cover and let rise until doubled.", "Warm, draft-free spots help the yeast work.", "⏳", 60, "proof"),
      s("Roll into a log, cut pieces, coat in breadcrumbs. Rise again.", "A second rise gives the fluffy texture.", "🥖", 30, "proof"),
      s("Bake at 180°C until golden.", "Tap the bottom: hollow sound = done.", "🔥", 15, "doneness"),
    ],
    where: "Bread flour is sold at baking supply stores and big supermarkets.", subs: "All-purpose flour works but gives a softer, less chewy roll.",
  },
  {
    id: "ensaymada", name: "Ensaymada", category: "baking", emoji: "🧀", blurb: "Buttery coiled brioche with sugar and cheese.",
    prep: 45, cook: 18, servings: 12, difficulty: "Advanced", kcal: 320, protein: 7, carbs: 38, fat: 16,
    equipment: ["🥣 Bowl", "⚖️ Scale", "🔥 Oven", "🧁 Molds"],
    ingredients: [i("bread flour", 3, "cups", 375, "g", "baking"), i("instant yeast", 2, "tsp", 7, "g", "baking"), i("sugar", 0.5, "cup", 100, "g", "baking"), i("egg yolks", 4, "pcs", 4, "pcs", "dairy"), i("warm milk", 0.75, "cup", 180, "ml", "dairy"), i("butter, softened", 0.5, "cup", 115, "g", "dairy"), i("grated cheese", 1, "cup", 100, "g", "dairy")],
    steps: [
      s("Combine flour, yeast, sugar, yolks and milk into a dough.", "Yolks make it rich and golden.", "🥣", undefined, "measure"),
      s("Knead in the butter bit by bit until silky.", "Add butter slowly so the dough can absorb it.", "👐", 12, "knead"),
      s("Let rise until doubled.", "Enriched dough rises slower, so be patient!", "⏳", 90, "proof"),
      s("Roll into ropes, coil into molds, rise again.", "Loose coils give room to puff.", "🌀", 45, "proof"),
      s("Bake at 175°C. Top with butter, sugar and cheese when cool.", "Wait for it to cool so the butter doesn't melt away.", "🔥", 18, "doneness"),
    ],
    ...base, where: "Baking supply stores.", subs: "Queso de bola is extra festive.",
  },
  {
    id: "ube-cheese-pandesal", name: "Ube Cheese Pandesal", category: "baking", emoji: "💜", blurb: "Purple pandesal with gooey cheese inside.",
    prep: 40, cook: 15, servings: 16, difficulty: "Intermediate", kcal: 190, protein: 6, carbs: 28, fat: 6,
    equipment: ["🥣 Bowl", "🔥 Oven", "🍪 Tray"],
    ingredients: [i("bread flour", 3, "cups", 375, "g", "baking"), i("instant yeast", 2, "tsp", 7, "g", "baking"), i("ube halaya", 0.5, "cup", 150, "g", "baking"), i("sugar", 0.25, "cup", 50, "g", "baking"), i("warm milk", 0.75, "cup", 180, "ml", "dairy"), i("butter", 3, "tbsp", 42, "g", "dairy"), i("cheese, cubed", 16, "pcs", 160, "g", "dairy")],
    steps: [
      s("Mix flour, yeast, sugar, then ube, milk and butter.", "Ube halaya adds color and moisture.", "💜", undefined, "measure"),
      s("Knead until smooth.", "It should be tacky but not sticky.", "👐", 10, "knead"),
      s("Rise until doubled.", "Ube dough can be heavier; give it time.", "⏳", 60, "proof"),
      s("Divide, wrap each around a cheese cube, roll in crumbs. Rise again.", "Pinch seams tight so the cheese doesn't escape.", "🧀", 30, "proof"),
      s("Bake at 180°C.", "Ube browns fast, so watch the last minutes.", "🔥", 15, "doneness"),
    ],
    ...base, where: "Ube halaya jars at supermarkets.", subs: "Use ube flavoring + mashed sweet potato.",
  },
  {
    id: "leche-flan", name: "Leche Flan", category: "baking", emoji: "🍮", blurb: "Silky caramel custard, the star of every party.",
    prep: 15, cook: 45, servings: 8, difficulty: "Intermediate", kcal: 290, protein: 8, carbs: 40, fat: 11,
    equipment: ["🍲 Steamer", "🥘 Llanera", "🥣 Bowl"],
    ingredients: [i("egg yolks", 10, "pcs", 10, "pcs", "dairy"), i("condensed milk", 1, "can", 390, "g", "dairy"), i("evaporated milk", 1, "can", 370, "ml", "dairy"), i("sugar (caramel)", 0.5, "cup", 100, "g", "baking"), i("vanilla", 1, "tsp", 5, "ml", "baking")],
    steps: [
      s("Melt sugar in the llanera until amber. Swirl to coat.", "Don't stir; swirl. Stirring makes it crystallize.", "🍯", 5),
      s("Gently mix yolks, milks and vanilla. Strain.", "Straining = silky, bubble-free flan.", "🥣"),
      s("Pour over caramel, cover with foil, steam on low.", "Low steam prevents a holey texture.", "♨️", 40, "doneness"),
      s("Chill, then invert onto a plate.", "Cold flan sets firm and slides out cleanly.", "❄️"),
    ],
    ...base,
  },
  {
    id: "bibingka", name: "Bibingka", category: "baking", emoji: "🥥", blurb: "Christmas rice cake on banana leaf.",
    prep: 15, cook: 25, servings: 6, difficulty: "Intermediate", kcal: 300, protein: 6, carbs: 46, fat: 10,
    equipment: ["🔥 Oven", "🥧 Pan", "🍃 Banana leaves"],
    ingredients: [i("rice flour", 1.5, "cups", 200, "g", "baking"), i("baking powder", 2, "tsp", 8, "g", "baking"), i("sugar", 0.75, "cup", 150, "g", "baking"), i("coconut milk", 1, "cup", 240, "ml", "pantry"), i("eggs", 3, "pcs", 3, "pcs", "dairy"), i("salted egg, sliced", 1, "pcs", 1, "pcs", "dairy"), i("butter", 2, "tbsp", 28, "g", "dairy")],
    steps: [
      s("Line pans with wilted banana leaves.", "Passing leaves over flame makes them flexible and fragrant.", "🍃"),
      s("Whisk flour, baking powder, sugar, coconut milk and eggs.", "Whisk until smooth, no lumps.", "🥣", undefined, "measure"),
      s("Pour, top with salted egg, bake at 190°C.", "Salted egg gives that sweet-salty magic.", "🔥", 25, "doneness"),
      s("Brush with butter and sprinkle sugar.", "Serve warm!", "🧈"),
    ],
    ...base,
  },
  {
    id: "puto", name: "Puto", category: "baking", emoji: "☁️", blurb: "Fluffy steamed rice cakes.",
    prep: 10, cook: 15, servings: 12, difficulty: "Beginner", kcal: 120, protein: 3, carbs: 22, fat: 2,
    equipment: ["♨️ Steamer", "🧁 Molds"],
    ingredients: [i("all-purpose flour", 2, "cups", 250, "g", "baking"), i("sugar", 0.75, "cup", 150, "g", "baking"), i("baking powder", 1, "tbsp", 12, "g", "baking"), i("milk", 1.25, "cups", 300, "ml", "dairy"), i("egg", 1, "pcs", 1, "pcs", "dairy"), i("cheese strips", 12, "pcs", 60, "g", "dairy")],
    steps: [
      s("Whisk dry ingredients, then add milk and egg.", "Don't overmix; a few lumps are fine.", "🥣", undefined, "measure"),
      s("Fill molds ¾ full, top with cheese.", "Space to rise = fluffy domes.", "🧁"),
      s("Steam over rolling water.", "Wrap the lid in cloth so drips don't spot the tops.", "♨️", 15, "doneness"),
    ],
    ...base,
  },
  {
    id: "mamon", name: "Mamon", category: "baking", emoji: "🧈", blurb: "Airy butter sponge cakes.",
    prep: 25, cook: 20, servings: 10, difficulty: "Advanced", kcal: 210, protein: 4, carbs: 26, fat: 10,
    equipment: ["🥣 Bowl", "🌀 Mixer", "🔥 Oven"],
    ingredients: [i("cake flour", 1, "cup", 120, "g", "baking"), i("eggs, separated", 6, "pcs", 6, "pcs", "dairy"), i("sugar", 0.75, "cup", 150, "g", "baking"), i("butter, melted", 0.25, "cup", 57, "g", "dairy"), i("milk", 0.33, "cup", 80, "ml", "dairy"), i("baking powder", 1, "tsp", 4, "g", "baking")],
    steps: [
      s("Mix yolks, half the sugar, butter, milk and flour.", "Sift flour so it's light.", "🥣", undefined, "measure"),
      s("Whip whites with remaining sugar to stiff peaks.", "Stiff peaks hold the air that lifts the cake.", "🌀", 5),
      s("Fold whites into batter gently.", "Fold, don't stir, to keep the bubbles.", "🥄"),
      s("Fill molds and bake at 160°C.", "Toothpick should come out clean.", "🔥", 20, "doneness"),
    ],
    ...base,
  },
  {
    id: "banana-bread", name: "Banana Bread", category: "baking", emoji: "🍌", blurb: "Use those overripe saba or lakatan!",
    prep: 15, cook: 55, servings: 10, difficulty: "Beginner", kcal: 260, protein: 4, carbs: 40, fat: 10,
    equipment: ["🥣 Bowl", "🍞 Loaf pan", "🔥 Oven"],
    ingredients: [i("ripe bananas", 3, "pcs", 350, "g", "vegetables"), i("all-purpose flour", 1.5, "cups", 190, "g", "baking"), i("brown sugar", 0.66, "cup", 130, "g", "baking"), i("butter, melted", 0.33, "cup", 75, "g", "dairy"), i("egg", 1, "pcs", 1, "pcs", "dairy"), i("baking soda", 1, "tsp", 5, "g", "baking")],
    steps: [
      s("Mash bananas, mix in butter, sugar and egg.", "The spottier the banana, the sweeter the bread.", "🍌"),
      s("Fold in flour and baking soda.", "Mix just until combined for a tender crumb.", "🥄", undefined, "measure"),
      s("Bake at 175°C.", "Tent with foil if the top browns too fast.", "🔥", 55, "doneness"),
    ],
    ...base,
  },
  {
    id: "choco-crinkles", name: "Chocolate Crinkles", category: "baking", emoji: "🍪", blurb: "Fudgy cookies with snowy cracks.",
    prep: 20, cook: 12, servings: 24, difficulty: "Beginner", kcal: 110, protein: 2, carbs: 18, fat: 4,
    equipment: ["🥣 Bowl", "🍪 Tray", "🔥 Oven"],
    ingredients: [i("all-purpose flour", 1, "cup", 125, "g", "baking"), i("cocoa powder", 0.5, "cup", 45, "g", "baking"), i("sugar", 1, "cup", 200, "g", "baking"), i("oil", 0.25, "cup", 60, "ml", "pantry"), i("eggs", 2, "pcs", 2, "pcs", "dairy"), i("powdered sugar", 0.5, "cup", 60, "g", "baking")],
    steps: [
      s("Mix cocoa, sugar, oil, eggs, then flour.", "Spoon & level the flour!", "🥣", undefined, "measure"),
      s("Chill the dough.", "Cold dough is easy to roll and cracks prettier.", "❄️", 60),
      s("Roll balls in powdered sugar, bake at 175°C.", "Pull them out when still soft in the middle.", "🍪", 12, "doneness"),
    ],
    ...base,
  },
  {
    id: "brownies", name: "Fudgy Brownies", category: "baking", emoji: "🟫", blurb: "Crackly top, gooey center.",
    prep: 15, cook: 25, servings: 16, difficulty: "Beginner", kcal: 220, protein: 3, carbs: 28, fat: 12,
    equipment: ["🥣 Bowl", "🟫 Square pan", "🔥 Oven"],
    ingredients: [i("dark chocolate", 200, "g", 200, "g", "baking"), i("butter", 0.5, "cup", 115, "g", "dairy"), i("sugar", 1, "cup", 200, "g", "baking"), i("eggs", 3, "pcs", 3, "pcs", "dairy"), i("all-purpose flour", 0.66, "cup", 85, "g", "baking"), i("cocoa powder", 2, "tbsp", 12, "g", "baking")],
    steps: [
      s("Melt chocolate and butter together.", "Low heat so chocolate doesn't seize.", "🍫"),
      s("Whisk in sugar and eggs vigorously.", "Vigorous whisking makes the shiny crackly top.", "🌀", 3),
      s("Fold in flour and cocoa, bake at 175°C.", "Slightly underbake for maximum fudge.", "🔥", 25, "doneness"),
    ],
    ...base,
  },
  // ---------- LIGHT ----------
  {
    id: "light-adobo", name: "Light Chicken Adobo", category: "light", emoji: "🍗", blurb: "Skinless breast, all the adobo flavor.",
    prep: 10, cook: 30, servings: 4, difficulty: "Beginner", kcal: 260, protein: 36, carbs: 5, fat: 9,
    equipment: ["🍳 Pan", "🔪 Knife"],
    ingredients: [i("skinless chicken breast", 0.75, "kg", 750, "g", "meat"), i("low-sodium soy sauce", 0.33, "cup", 80, "ml", "pantry"), i("cane vinegar", 0.33, "cup", 80, "ml", "pantry"), garlic(10), i("bay leaves", 3, "pcs", 3, "pcs", "pantry"), i("peppercorns", 1, "tsp", 3, "g", "pantry")],
    steps: [
      s("Cut chicken into chunks; dry-sear in a nonstick pan.", "Nonstick lets you skip most of the oil.", "🍳", 5, "knife"),
      s("Add soy, vinegar, garlic, bay leaves and pepper. Boil without stirring.", "Lots of garlic = flavor without extra calories.", "🧄"),
      s("Simmer covered, then uncover to reduce.", "Breast cooks fast; don't overcook or it dries out.", "⏲️", 15, "doneness"),
    ],
    ...base,
  },
  {
    id: "sinigang-isda", name: "Sinigang na Isda", category: "light", emoji: "🐟", blurb: "Bright sour soup with bangus or tilapia.",
    prep: 10, cook: 25, servings: 4, difficulty: "Beginner", kcal: 220, protein: 28, carbs: 10, fat: 7,
    equipment: ["🍲 Pot"],
    ingredients: [i("bangus or tilapia, sliced", 0.75, "kg", 750, "g", "meat"), i("tamarind soup mix", 1, "pack", 40, "g", "pantry"), i("tomatoes", 2, "pcs", 200, "g", "vegetables"), onion(), i("radish", 1, "pcs", 200, "g", "vegetables"), i("kangkong", 1, "bunch", 200, "g", "vegetables")],
    steps: [
      s("Boil water with tomatoes, onion and radish.", "Building the broth first keeps fish from overcooking.", "🍲", 10),
      s("Add tamarind mix and fish. Simmer gently.", "Gentle simmer keeps the fish from breaking.", "🐟", 8, "doneness"),
      s("Add kangkong and turn off heat.", "Done in a minute!", "🌿"),
    ],
    ...base,
  },
  {
    id: "light-pinakbet", name: "Veggie Pinakbet", category: "light", emoji: "🥬", blurb: "All veggies, shrimp paste magic.",
    prep: 15, cook: 20, servings: 4, difficulty: "Beginner", kcal: 150, protein: 6, carbs: 22, fat: 4,
    equipment: ["🥘 Wok"],
    ingredients: [i("squash, cubed", 2, "cups", 300, "g", "vegetables"), i("eggplant", 2, "pcs", 200, "g", "vegetables"), i("okra", 8, "pcs", 100, "g", "vegetables"), i("string beans", 1, "bunch", 150, "g", "vegetables"), i("tomatoes", 2, "pcs", 200, "g", "vegetables"), i("bagoong", 1, "tbsp", 15, "g", "pantry"), garlic(4), oil(1)],
    steps: [
      { ...sauteStep, text: "Sauté garlic and tomatoes in 1 tbsp oil until saucy." },
      s("Add squash with ½ cup water; cook half-way.", "Firmest veggies first.", "🎃", 6),
      s("Add remaining veggies and bagoong; cover and cook.", "Steam-cooking uses minimal oil.", "🥬", 6, "doneness"),
    ],
    ...base,
  },
  {
    id: "steamed-lumpia", name: "Steamed Lumpia", category: "light", emoji: "🥟", blurb: "Lean chicken rolls, no frying.",
    prep: 30, cook: 15, servings: 5, difficulty: "Intermediate", kcal: 210, protein: 20, carbs: 22, fat: 5,
    equipment: ["♨️ Steamer", "🥣 Bowl"],
    ingredients: [i("lean ground chicken", 0.5, "kg", 500, "g", "meat"), i("carrot, minced", 1, "pcs", 100, "g", "vegetables"), i("singkamas, minced", 1, "cup", 120, "g", "vegetables"), onion(), i("egg white", 1, "pcs", 1, "pcs", "dairy"), i("lumpia wrappers", 20, "pcs", 20, "pcs", "pantry")],
    steps: [
      s("Mix chicken, carrot, singkamas, onion and egg white.", "Singkamas adds crunch without calories.", "🥣", undefined, "knife"),
      s("Roll into thin logs and seal.", "Tight rolls steam evenly.", "🌯"),
      s("Steam until cooked through.", "Filling should be firm and no longer pink.", "♨️", 15, "doneness"),
    ],
    ...base,
  },
  {
    id: "airfried-bangus", name: "Air-Fried Daing na Bangus", category: "light", emoji: "🐠", blurb: "Crispy garlic-vinegar milkfish, almost no oil.",
    prep: 60, cook: 15, servings: 3, difficulty: "Beginner", kcal: 310, protein: 32, carbs: 3, fat: 18,
    equipment: ["💨 Air fryer"],
    ingredients: [i("boneless bangus", 1, "pcs", 500, "g", "meat"), i("vinegar", 0.5, "cup", 120, "ml", "pantry"), garlic(8), i("peppercorns, crushed", 1, "tsp", 3, "g", "pantry"), i("salt", 1, "tsp", 6, "g", "pantry")],
    steps: [
      s("Marinate bangus in vinegar, garlic, pepper and salt.", "Longer marinating = more daing flavor.", "🥣", 60),
      s("Pat dry and air-fry skin side down at 200°C.", "Dry skin gets crispier.", "💨", 12, "doneness"),
      s("Flip and crisp for a few more minutes.", "Serve with tomato-onion salad.", "🍅", 3),
    ],
    ...base,
  },
  {
    id: "chicken-tinola-light", name: "Malunggay Chicken Soup", category: "light", emoji: "🌿", blurb: "Lean tinola loaded with greens.",
    prep: 10, cook: 30, servings: 4, difficulty: "Beginner", kcal: 230, protein: 30, carbs: 10, fat: 6,
    equipment: ["🍲 Pot"],
    ingredients: [i("skinless chicken breast", 0.5, "kg", 500, "g", "meat"), i("ginger", 2, "tbsp", 30, "g", "vegetables"), onion(), i("sayote, wedged", 1, "pcs", 300, "g", "vegetables"), i("malunggay", 2, "cups", 60, "g", "vegetables"), i("fish sauce", 1, "tbsp", 15, "ml", "pantry")],
    steps: [
      s("Simmer ginger and onion in water (no oil).", "Skipping the sauté saves ~120 kcal.", "🫚", 5),
      s("Add chicken and sayote; simmer.", "Chicken breast in broth stays juicy.", "🍲", 20, "doneness"),
      s("Season, add malunggay, serve.", "Malunggay is packed with iron and vitamins.", "🌿"),
    ],
    ...base,
  },
  {
    id: "tofu-sisig", name: "Tofu Sisig", category: "light", emoji: "🧈", blurb: "All the sizzle, way less fat.",
    prep: 15, cook: 15, servings: 3, difficulty: "Beginner", kcal: 280, protein: 18, carbs: 10, fat: 18,
    equipment: ["💨 Air fryer", "🍳 Pan"],
    ingredients: [i("firm tofu", 400, "g", 400, "g", "dairy"), onion(), i("chilies", 2, "pcs", 2, "pcs", "vegetables"), i("calamansi juice", 3, "tbsp", 45, "ml", "vegetables"), i("soy sauce", 2, "tbsp", 30, "ml", "pantry"), i("light mayo", 1, "tbsp", 15, "g", "dairy")],
    steps: [
      s("Press and cube tofu; air-fry until golden.", "Pressing out water makes it crispy.", "💨", 15, "knife"),
      s("Toss with onion, chilies, calamansi, soy and light mayo.", "Calamansi brightens everything.", "🍋"),
    ],
    ...base,
  },
  {
    id: "chicken-arroz-light", name: "Brown Rice Arroz Caldo", category: "light", emoji: "🍚", blurb: "Fiber-rich comfort porridge.",
    prep: 10, cook: 50, servings: 5, difficulty: "Beginner", kcal: 290, protein: 24, carbs: 38, fat: 5,
    equipment: ["🍲 Pot"],
    ingredients: [i("skinless chicken breast", 0.4, "kg", 400, "g", "meat"), i("brown rice", 0.75, "cup", 150, "g", "pantry"), i("ginger", 2, "tbsp", 30, "g", "vegetables"), garlic(6), i("fish sauce", 1, "tbsp", 15, "ml", "pantry"), i("spring onions", 3, "pcs", 30, "g", "vegetables"), oil(1)],
    steps: [
      s("Sauté ginger and garlic in 1 tbsp oil; add chicken.", "Just a little oil goes a long way.", "🫚", 5, "saute"),
      s("Add rice and 8 cups water; simmer.", "Brown rice needs longer, so stir now and then.", "🍚", 45),
      s("Season and top with spring onions.", "Toasted garlic on top is a must!", "🧅"),
    ],
    ...base,
  },
  // ---------- MEAL PREP ----------
  {
    id: "chicken-burritos", name: "Freezer Chicken Burritos", category: "mealprep", emoji: "🌯", blurb: "Wrap a batch, reheat any day in minutes.",
    prep: 20, cook: 20, servings: 8, difficulty: "Beginner", kcal: 480, protein: 30, carbs: 52, fat: 16,
    equipment: ["🍳 Pan", "🥣 Bowl", "🧊 Foil or freezer bags"],
    ingredients: [i("chicken breast, diced", 0.6, "kg", 600, "g", "meat"), i("cooked rice", 3, "cups", 480, "g", "pantry"), i("canned black or red beans, drained", 1, "can", 400, "g", "pantry"), i("corn kernels", 1, "cup", 150, "g", "vegetables"), i("grated cheese", 1.5, "cups", 150, "g", "dairy"), i("large flour tortillas", 8, "pcs", 8, "pcs", "baking"), i("taco seasoning or paprika + cumin", 2, "tbsp", 16, "g", "pantry"), onion(), oil(1)],
    steps: [
      s("Cook onion and chicken in oil with the seasoning until no longer pink.", "Let the filling cool before wrapping, or the tortillas get soggy.", "🍗", 10, "doneness"),
      s("Mix chicken with rice, beans and corn. Spoon onto tortillas and top with cheese.", "Don't overfill: about ¾ cup per burrito.", "🥣"),
      s("Fold in the sides, roll tightly, and wrap each in foil. Chill or freeze.", "To reheat: unwrap, microwave 2 min, flip, 1 min more.", "🌯"),
    ],
    ...base, subs: "Use ground pork or leftover adobo flakes instead of chicken.", keepsDays: 5, storage: "4–5 days in the fridge, up to 3 months frozen.",
  },
  {
    id: "teriyaki-bowls", name: "Chicken Teriyaki Rice Bowls", category: "mealprep", emoji: "🍱", blurb: "Sweet-savory chicken, rice and veggies, boxed for the week.",
    prep: 15, cook: 25, servings: 5, difficulty: "Beginner", kcal: 520, protein: 34, carbs: 62, fat: 12,
    equipment: ["🍳 Pan", "🍚 Rice cooker", "🍱 5 containers"],
    ingredients: [i("chicken thigh, sliced", 0.75, "kg", 750, "g", "meat"), i("soy sauce", 0.33, "cup", 80, "ml", "pantry"), i("brown sugar", 3, "tbsp", 40, "g", "pantry"), i("cornstarch + 3 tbsp water", 1, "tbsp", 8, "g", "pantry"), garlic(4), i("uncooked rice", 2.5, "cups", 460, "g", "pantry"), i("broccoli florets", 3, "cups", 270, "g", "vegetables"), i("carrots, sliced", 2, "pcs", 200, "g", "vegetables")],
    steps: [
      s("Cook the rice. Steam or blanch broccoli and carrots for 3 minutes.", "Slightly undercook veggies so they stay crisp after reheating.", "🥦", 3),
      s("Brown the chicken, then add soy, sugar, garlic and the cornstarch slurry until glossy.", "Sauce thickens fast, so keep stirring.", "🍗", 12, "doneness"),
      s("Divide rice, veggies and chicken into containers. Cool, then cover and chill.", "Cool for 30 min before lidding to avoid steam and sogginess.", "🍱"),
    ],
    ...base, keepsDays: 4, storage: "Up to 4 days in the fridge.",
  },
  {
    id: "adobo-flakes-bowls", name: "Adobo Flakes Garlic Rice Bowls", category: "mealprep", emoji: "🧄", blurb: "Crispy shredded adobo that keeps well all week.",
    prep: 10, cook: 50, servings: 5, difficulty: "Beginner", kcal: 560, protein: 32, carbs: 58, fat: 22,
    equipment: ["🍲 Pot", "🍳 Pan", "🍱 Containers"],
    ingredients: [i("chicken or pork, cubed", 0.75, "kg", 750, "g", "meat"), i("soy sauce", 0.5, "cup", 120, "ml", "pantry"), i("vinegar", 0.5, "cup", 120, "ml", "pantry"), garlic(12), i("bay leaves", 3, "pcs", 3, "pcs", "pantry"), i("day-old rice", 5, "cups", 800, "g", "pantry"), i("eggs (optional, cook fresh)", 5, "pcs", 5, "pcs", "dairy"), oil(3)],
    steps: [
      s("Simmer the meat with soy, vinegar, half the garlic and bay leaves until tender and dry.", "Vinegar is a natural preservative, so adobo keeps for days.", "🍲", 35),
      s("Shred the meat with two forks, then fry in oil until crispy.", "The drier and crispier, the longer it keeps.", "🍳", 10),
      s("Fry the rest of the garlic, toss with rice, and pack with the flakes.", "Store toasted garlic separately to keep it crunchy.", "🍚", 5, "saute"),
    ],
    ...base, keepsDays: 7, storage: "Flakes keep up to 7 days in the fridge; rice 4–5 days.",
  },
  {
    id: "overnight-oats", name: "Mango Overnight Oats", category: "mealprep", emoji: "🥭", blurb: "No-cook breakfast jars, ready when you wake up.",
    prep: 10, cook: 0, servings: 4, difficulty: "Beginner", kcal: 320, protein: 12, carbs: 52, fat: 8,
    equipment: ["🫙 4 jars", "🥣 Bowl"],
    ingredients: [i("rolled oats", 2, "cups", 180, "g", "pantry"), i("milk", 2, "cups", 480, "ml", "dairy"), i("plain yogurt", 1, "cup", 240, "g", "dairy"), i("chia seeds", 2, "tbsp", 24, "g", "pantry"), i("honey", 2, "tbsp", 42, "g", "pantry"), i("ripe mango, diced", 2, "pcs", 400, "g", "vegetables")],
    steps: [
      s("Stir oats, milk, yogurt, chia and honey together.", "Chia makes it thick and creamy overnight.", "🥣"),
      s("Spoon into jars and top with mango.", "Leave a little space on top for stirring.", "🫙"),
      s("Cover and chill overnight. Eat cold or warm.", "Add a splash of milk if it gets too thick.", "🌙"),
    ],
    ...base, keepsDays: 4, storage: "Up to 4 days in the fridge.",
  },
  {
    id: "beef-chili", name: "Big-Batch Beef & Bean Chili", category: "mealprep", emoji: "🌶️", blurb: "One pot, many meals: over rice, in wraps, or on its own.",
    prep: 15, cook: 45, servings: 6, difficulty: "Beginner", kcal: 430, protein: 32, carbs: 34, fat: 18,
    equipment: ["🍲 Big pot", "🍱 Containers"],
    ingredients: [i("ground beef", 0.75, "kg", 750, "g", "meat"), onion(2), garlic(5), i("bell pepper, diced", 1, "pcs", 150, "g", "vegetables"), i("crushed tomatoes", 2, "cans", 800, "g", "pantry"), i("canned beans, drained", 2, "cans", 800, "g", "pantry"), i("chili powder + cumin", 2, "tbsp", 16, "g", "pantry"), oil(1)],
    steps: [
      s("Sauté onion, garlic and bell pepper, then brown the beef.", "Drain extra fat for a lighter chili.", "🥩", 8, "saute"),
      s("Add tomatoes, beans and spices. Simmer, stirring now and then.", "Chili tastes even better on day 2!", "🍲", 35),
      s("Cool, then portion into containers. Fridge or freeze.", "Freeze flat in bags so they thaw fast.", "🍱"),
    ],
    ...base, keepsDays: 5, storage: "4–5 days in the fridge, 3 months frozen.",
  },
  {
    id: "pancit-bihon-prep", name: "Chicken Pancit Bihon Boxes", category: "mealprep", emoji: "🥡", blurb: "Lunchbox pancit that reheats beautifully.",
    prep: 20, cook: 20, servings: 5, difficulty: "Beginner", kcal: 410, protein: 22, carbs: 60, fat: 9,
    equipment: ["🍳 Wok", "🍱 Containers"],
    ingredients: [i("rice noodles (bihon)", 0.5, "kg", 500, "g", "pantry"), i("chicken breast, sliced", 0.4, "kg", 400, "g", "meat"), i("cabbage, shredded", 3, "cups", 210, "g", "vegetables"), i("carrots, julienned", 1, "pcs", 100, "g", "vegetables"), i("soy sauce", 0.33, "cup", 80, "ml", "pantry"), i("chicken broth", 2, "cups", 480, "ml", "pantry"), garlic(5), onion(), oil(2)],
    steps: [
      s("Soak bihon in water until soft, then drain.", "Soaked, not boiled: it finishes cooking in the broth.", "💧", 10),
      s("Sauté garlic, onion and chicken; add veggies, broth and soy.", "Keep veggies crunchy, since they soften on reheating.", "🥕", 8, "saute"),
      s("Toss in noodles until the broth is absorbed. Cool and pack with calamansi.", "Reheat with a tablespoon of water.", "🥡", 3),
    ],
    ...base, keepsDays: 3, storage: "2–3 days in the fridge.",
  },
];

export const getRecipe = (id: string) => recipes.find((r) => r.id === id);
export const isLight = (r: Recipe) => r.kcal < 450;
