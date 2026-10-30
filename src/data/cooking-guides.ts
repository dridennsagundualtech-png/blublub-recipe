import type { Recipe } from "./recipes";
import { scaleQty } from "@/lib/store";

export interface CookingGuide {
  title: string;
  actions: string[];
  /** Zero-based action that begins the timed activity, never preparation. */
  timerAfter?: number | undefined;
  timerStart?: string | undefined;
}

const g = (title: string, actions: string[], timerAfter?: number, timerStart?: string): CookingGuide => ({ title, actions, timerAfter, timerStart });

// Ingredient references use {index} or {index:fraction} of the recipe total.
// These references keep quantities synchronized with the selected servings.
export const cookingGuides: Record<string, CookingGuide[]> = {
  "chicken-adobo": [
    g("Mix, then marinate", ["Put {0} in a bowl. Add {1}, {3} and {5}.", "Turn the chicken until every piece is coated. Cover the bowl and put it in the refrigerator.", "Start the 15-minute timer now, after coating and refrigerating the chicken—not while measuring or chopping."], 1, "After the coated chicken is covered and in the refrigerator."),
    g("Brown the chicken", ["Lift the chicken out of the bowl and let excess marinade drip off. Keep all the marinade for the next step.", "Heat {6} in a pan over medium-high heat. Add chicken in a single layer; brown in batches if crowded.", "Turn each piece when the underside is golden, then brown the other side. The chicken will finish cooking in the sauce."]),
    g("Boil the sauce", ["Return all chicken to the pan. Pour in the reserved marinade, {2} and {4}.", "Bring to a boil over medium heat without stirring. Let it boil for 2–3 minutes before stirring.", "The reserved marinade touched raw chicken: boil it with the chicken; never use it as an uncooked dipping sauce."]),
    g("Simmer, then check doneness", ["Lower the heat until the sauce gently bubbles, then cover the pan.", "Start the 30-minute timer once the covered pan is gently simmering. Check occasionally; add a splash of water if the pan dries out.", "At the timer, check the thickest part of the chicken reaches 74°C, away from bone. Cook longer if needed.", "Uncover and gently simmer until the sauce is as thick as you like. Turn off the heat and serve."], 0, "After lowering the heat to a gentle simmer and covering the pan."),
  ],
  "sinigang-baboy": [
    g("Make the pork broth", ["Put {0}, {3} and {2} in a pot. Add enough water to cover the pork by about 2 cm.", "Bring to a boil, skim the foam, then lower to a gentle simmer. Start the 45-minute timer at this point.", "Simmer until the ribs are tender; add water as needed and cook longer if still tough."], 1, "When the broth reaches a gentle simmer, after boiling and skimming."),
    g("Cook the radish", ["Add {4} and {1} to the simmering broth. Stir to dissolve the mix.", "Start the 8-minute timer after the broth returns to a simmer.", "Check a radish slice with a fork; simmer longer if it is still firm."], 1, "After adding radish and soup mix and returning to a simmer."),
    g("Season and add greens", ["Stir in {6}; taste the broth and adjust with water if too salty.", "Add {5} to the hot broth. Start the 1-minute timer when the greens are in.", "When the greens have wilted, turn off the heat."], 1, "As soon as the kangkong is added to the hot broth."),
  ],
  tinola: [
    g("Soften the aromatics", ["Heat {7} in a pot over medium heat.", "Add {1}, {2} and {3}. Stir until the onion is soft and the ginger smells fragrant."]),
    g("Add the chicken", ["Add {0} and {6}. Turn the pieces to coat them in the aromatics.", "Start the 5-minute timer when the chicken goes into the hot pot. Stir occasionally until the outside turns opaque; it is not fully cooked yet."], 1, "When the chicken is added to the hot pot."),
    g("Simmer chicken and papaya", ["Pour in 6 cups water (for the original batch; adjust for your servings) and add {4}.", "Bring to a boil, then reduce to a gentle simmer. Start the 25-minute timer now.", "Check the chicken reaches 74°C in its thickest part and the papaya is fork-tender; continue cooking if needed."], 1, "Once the chicken and papaya broth is gently simmering."),
    g("Finish with leaves", ["Add {5} to the hot soup and stir gently.", "Turn off the heat once the leaves wilt, then serve."]),
  ],
  "kare-kare": [
    g("Tenderize the oxtail", ["Place {0} in a pot and cover with water. Bring to a boil and skim the foam.", "Reduce to a gentle simmer. Start the 120-minute timer now; keep the meat covered with liquid.", "Continue until a fork enters easily. Reserve the oxtail and cooking broth."], 1, "After boiling and skimming, when the oxtail is gently simmering."),
    g("Build the stew base", ["In a nonstick pan with a splash of reserved broth, soften {8} and {9} over medium heat.", "Stir in {3}, then add the cooked oxtail and enough reserved broth to make a stew."]),
    g("Thicken the peanut sauce", ["Mix {2} with a little cool broth to make a smooth slurry.", "Stir {1} and the slurry into the simmering stew. Start the 5-minute timer now.", "Stir often until thick; add broth if too thick."], 1, "Once peanut butter and the rice-flour slurry are stirred into the simmering stew."),
    g("Cook vegetables and serve", ["Bring a separate pot of water to a boil. Add {4} and {5}.", "Start the 3-minute timer after the water returns to a boil. Check tenderness and add {6} near the end.", "Drain the vegetables, arrange with the stew, and serve {7} on the side."], 1, "After the eggplant and beans are added and the water returns to a boil."),
  ],
  "pancit-canton": [
    g("Sauté the aromatics", ["Heat {8} over medium heat. Add {6} and stir until lightly golden.", "Add {7} and cook until softened."]),
    g("Cook the chicken", ["Add {1} and spread it out in the hot pan.", "Start the 5-minute timer as the chicken begins frying. Stir occasionally and cook until the thickest pieces reach 74°C."], 1, "When the chicken starts frying in the hot pan."),
    g("Add the cooking liquid", ["Pour in 2 cups water (for the original batch; adjust for your servings), {4} and {5}.", "Stir and bring the liquid to a boil."]),
    g("Toss noodles and vegetables", ["Add {0}, {2} and {3} to the boiling liquid.", "Start the 5-minute timer now. Toss gently with tongs as the noodles soften.", "Continue until the noodles are tender and the liquid is absorbed; add a splash of water if needed."], 0, "Once the noodles and vegetables are in the boiling liquid."),
  ],
  "lumpiang-shanghai": [
    g("Mix the filling", ["Put {0}, {1}, {2}, {3}, {4} and {6} in a bowl.", "Mix well until evenly combined. Keep the raw pork filling chilled while working in batches."]),
    g("Fill and roll", ["Separate {5}. Put a thin strip of filling near the bottom of each wrapper, dividing the filling evenly.", "Fold in the sides, roll tightly, and dab water along the edge to seal."]),
    g("Fry in batches", ["Heat {7} in a deep pan to about 170–175°C. Carefully add a few rolls without crowding.", "Start the 6-minute timer after the rolls enter the hot oil. Turn as needed until golden.", "Check the pork filling reaches 71°C; fry longer if needed. Drain on a rack and repeat for each batch."], 1, "After each batch of rolls is placed in the hot oil."),
  ],
  "ginisang-monggo": [
    g("Soften the beans", ["Rinse {0}; put in a pot with 6 cups water (for the original batch; adjust for servings).",
      "Bring to a boil, lower to a gentle simmer and start the 35-minute timer.", "Simmer until the beans soften and split. Add water if needed."], 1, "Once the beans and water are gently simmering."),
    g("Cook the pork base", ["Heat {7} in a pan. Soften {3}, {4} and {2} over medium heat.", "Add {1} and start the 8-minute timer as it begins frying. Stir until browned and cooked through."], 1, "When the pork is added to the hot pan, after softening the aromatics."),
    g("Combine and finish", ["Add the cooked beans and their broth to the pork. Stir in {6}.", "Return to a gentle simmer and start the 5-minute timer. Stir occasionally.", "Add {5} near the end and cook until wilted."], 1, "When the combined beans and pork return to a gentle simmer."),
  ],
  pinakbet: [
    g("Render pork and soften aromatics", ["Place {0} in a pan over medium heat. Start the 8-minute timer as the pork starts sizzling.", "Turn until fat renders and the pork browns. Add {6} and {7}; stir until softened."], 0, "When the pork begins sizzling in the pan."),
    g("Give squash a head start", ["Add {1} and 1 cup water (for the original batch; adjust for servings).",
      "Cover, bring to a gentle simmer and start the 6-minute timer. Squash should start softening, not fall apart."], 1, "When the covered squash and water begin gently simmering."),
    g("Steam the remaining vegetables", ["Slice {2} and {3}; add them with {4} and {5}.", "Cover and start the 6-minute timer once the pan is simmering again.", "Gently shake the pan occasionally. Check all vegetables are tender before turning off the heat."], 1, "After adding the remaining vegetables and returning the covered pan to a simmer."),
  ],
  bistek: [
    g("Coat and marinate beef", ["Combine {0}, {1}, {2} and {4} in a bowl.", "Turn until coated, cover and refrigerate. Start the 30-minute timer only now.", "Keep all the marinade when lifting out the beef for searing."], 1, "After the beef is coated, covered and refrigerated."),
    g("Fry the onions", ["Cut {3} into rings. Heat {5} over medium heat.", "Add the rings and start the 2-minute timer. Turn briefly, then lift out and set aside."], 1, "When the onion rings enter the hot oil."),
    g("Sear and simmer beef", ["Sear the drained beef in the same pan in a single layer, working in batches.", "Add all the reserved marinade, bring it to a boil, then lower to a gentle simmer. Start the 10-minute timer now.", "Cook until the beef is tender and cooked through, then top with the onion rings. Do not serve raw marinade."], 1, "After the reserved marinade has boiled and the beef is gently simmering."),
  ],
  sisig: [
    g("Tenderize the pork", ["Cover {0} with water in a pot. Bring to a boil and skim foam.", "Lower to a gentle simmer and start the 40-minute timer. Cook longer if the pork is not fork-tender; drain."], 1, "When the pork is gently simmering, after boiling."),
    g("Crisp and chop", ["Grill or pan-fry the drained pork over medium-high heat.", "Start the 10-minute timer when it starts sizzling. Turn until crispy, then transfer to a board and finely chop."], 1, "When the cooked pork begins sizzling on the grill or pan."),
    g("Combine the sisig", ["Finely chop {1}, {2} and {3}. In the pork's rendered fat, sauté onion, liver and chilies.", "Start the 5-minute timer when the liver enters the hot pan; stir and cook until the liver reaches 74°C.", "Add the chopped pork, {4} and {5}. Stir until hot throughout."], 1, "When the liver starts cooking in the hot pan."),
    g("Cook the egg and serve", ["Crack {6} into the hot sisig and stir over the heat.", "Cook until the egg is fully set; residual sizzling alone may not cook it safely. Serve hot."]),
  ],
  "arroz-caldo": [
    g("Start the chicken base", ["Heat {7} in a pot and sauté {2}, {3} and {4} over medium heat.", "Add {0} and start the 5-minute timer. Turn the pieces until the outside becomes opaque."], 1, "When the chicken is added to the hot aromatics."),
    g("Toast rice and add water", ["Stir in {1} and cook, stirring, for about 1 minute.", "Pour in 8 cups water (for the original batch; adjust for servings) and stir to loosen the bottom."]),
    g("Simmer into porridge", ["Bring to a boil, lower to a gentle simmer and start the 35-minute timer.", "Stir often so the rice does not stick. Add water if the porridge becomes too thick.", "Check the rice is soft and the chicken reaches 74°C. Stir in {5} and {6}; serve."], 0, "When the rice and chicken broth begin gently simmering."),
  ],
  pandesal: [
    g("Mix the dough", ["Combine {0}, {1}, {2} and {3} in a bowl.", "Add {4}, {6} and {5}. Mix until no dry flour remains; milk should be warm, not hot."]),
    g("Knead the dough", ["Move the dough to a clean work surface.", "Start the 10-minute timer as you begin kneading. Push, fold and turn until smooth and stretchy."], 1, "When you actually begin kneading, not while mixing."),
    g("First rise", ["Put the dough in a bowl and cover it. Leave in a warm, draft-free spot.", "Start the 60-minute timer now. Wait until doubled in size; a cool room may take longer."], 0, "After the dough is covered and set aside to rise."),
    g("Shape and rise again", ["Press out excess air. Roll into a log and cut into equal rolls for your selected servings.", "Coat the rolls with {7} and place on a baking tray with gaps. Cover.", "Start the 30-minute timer after all rolls are shaped and covered. Let them become puffy; preheat the oven to 180°C."], 1, "After all shaped rolls are on the tray and covered."),
    g("Bake the rolls", ["Wait until the oven reaches 180°C. Place the tray on the middle rack.", "Start the 15-minute timer after the tray goes into the preheated oven.", "Bake until golden, then move to a rack to cool."], 0, "When the tray is in the oven already preheated to 180°C."),
  ],
  ensaymada: [
    g("Make the dough", ["Mix {0}, {1} and {2} in a bowl. Add {3} and {4}.", "Stir into a soft dough; use warm, not hot, milk."]),
    g("Knead in butter", ["Set aside a little of {5} for topping. Add the rest to the dough in small pieces.", "Start the 12-minute timer as you knead in the butter. Continue until the dough is silky and stretchy."], 1, "When you begin kneading butter into the dough."),
    g("First rise", ["Cover the dough in a bowl and put in a warm, draft-free spot.", "Start the 90-minute timer after covering. Continue resting if it has not doubled."], 0, "After the dough is covered and set aside."),
    g("Coil and rise again", ["Divide into equal pieces for your selected servings. Roll each into a rope and loosely coil in a mold.", "Cover the molds and start the 45-minute timer now. Let the coils become puffy; preheat to 175°C."], 1, "After all coils are shaped in their molds and covered."),
    g("Bake and top", ["Put the molds into the oven preheated to 175°C. Start the 18-minute timer now.", "Bake until golden and cooked through. Remove and cool before topping.", "Brush with the butter reserved earlier and sprinkle {6}. Extra topping sugar is optional."], 0, "When the molds enter the oven already preheated to 175°C."),
  ],
  "ube-cheese-pandesal": [
    g("Mix the ube dough", ["Combine {0}, {1} and {3} in a bowl.", "Mix in {2}, {4} and {5} until no dry flour remains."]),
    g("Knead", ["Transfer to a clean work surface.", "Start the 10-minute timer when you begin kneading. Push, fold and turn until smooth and slightly tacky."], 1, "When kneading begins, after mixing the dough."),
    g("Let it rise", ["Cover the dough in a bowl and leave somewhere warm and draft-free.", "Start the 60-minute timer now. Wait until doubled, even if that takes longer."], 0, "After covering and setting the dough aside to rise."),
    g("Fill and shape", ["Divide into equal rolls for your selected servings. Divide {6} between the pieces.", "Wrap dough around each cheese piece and pinch seams shut. Place on a tray with gaps and cover.", "Start the 30-minute timer once all rolls are shaped and covered. Let them become puffy; preheat the oven to 180°C."], 1, "After all filled rolls are shaped, placed on the tray and covered."),
    g("Bake", ["Place the tray in the oven preheated to 180°C and start the 15-minute timer.", "Bake until cooked through and lightly browned. Cool on a rack before eating; the cheese is hot."], 0, "When the tray enters the oven already preheated to 180°C."),
  ],
  "leche-flan": [
    g("Caramelize the sugar", ["Put {3} in the llanera over low heat. Start the 5-minute timer as heating begins.", "Watch continuously and gently swirl until amber; stop sooner if it darkens. Swirl to coat the bottom, then remove from heat. Caramel is very hot."], 0, "When you begin heating the sugar; watch the color, not just the timer."),
    g("Mix and strain custard", ["Gently combine {0}, {1}, {2} and {4} without whipping in air.", "Strain through a fine sieve into a pouring bowl."]),
    g("Steam the flan", ["Pour the custard over the set caramel and cover the llanera with foil.", "Bring steamer water to a boil, lower to gentle steaming, then put the covered llanera inside and close the lid. Start the 40-minute timer now.", "Check the center is just set with a slight wobble; steam longer if still liquid."], 1, "After the covered llanera is in the steaming pot and the lid is closed."),
    g("Chill and unmold", ["Remove carefully and allow to stop steaming, then refrigerate until thoroughly cold and set.", "Run a thin knife around the edge and invert onto a plate. Keep refrigerated until serving."]),
  ],
  bibingka: [
    g("Prepare the pan", ["Preheat the oven to 190°C.", "Soften clean banana leaves with hot water, dry them, and line the baking pan."]),
    g("Whisk the batter", ["Combine {0}, {1} and {2}.", "Whisk in {3} and {4} until smooth."]),
    g("Bake", ["Pour into the lined pan and arrange {5} on top.", "Place in the oven preheated to 190°C and start the 25-minute timer.", "Bake until a toothpick in the center comes out clean; continue if still wet."], 1, "When the pan enters the oven already preheated to 190°C."),
    g("Finish and serve", ["Brush the warm cake with {6}.", "Slice and serve warm. Additional sugar on top is optional."]),
  ],
  puto: [
    g("Mix the batter", ["Whisk together {0}, {1} and {2}.", "Add {3} and {4}. Mix just until combined; do not beat excessively."]),
    g("Fill the molds", ["Divide the batter between molds, filling each only three-quarters full.", "Divide {5} between the tops."]),
    g("Steam", ["Bring the steamer water to a rolling boil and put the molds in the basket.", "Close the lid and start the 15-minute timer now. Keep the water boiling without splashing onto the cakes.", "Check a toothpick comes out clean, then carefully lift out the molds."], 1, "After molds are in the steamer over boiling water and the lid is closed."),
  ],
  mamon: [
    g("Mix the yolk batter", ["Preheat the oven to 160°C. Separate {1} into yolks and whites; keep the whites in a clean, grease-free bowl.", "Mix the yolks with {2:0.5}, {3} and {4}.", "Sift in {0} and {5}; gently mix until smooth."]),
    g("Whip the whites", ["Beat the reserved egg whites with the remaining {2:0.5}.", "Start the 5-minute timer when beating starts. Stop when stiff peaks hold upright; the texture matters more than exact time."], 1, "When beating the egg whites begins."),
    g("Fold gently", ["Fold a third of the whipped whites into the yolk batter to lighten it.", "Fold in the remaining whites with broad, gentle strokes until no white streaks remain."]),
    g("Bake the cakes", ["Divide into molds and place in the oven preheated to 160°C.", "Start the 20-minute timer after the molds enter the oven. Bake until a toothpick comes out clean, then cool."], 0, "When the molds enter the oven already preheated to 160°C."),
  ],
  "banana-bread": [
    g("Mix the wet ingredients", ["Preheat the oven to 175°C and line a loaf pan.", "Mash {0}. Stir in {3}, {2} and {4} until combined."]),
    g("Fold in the flour", ["Combine {1} and {5} separately.", "Fold into the banana mixture just until no dry flour remains. Pour into the prepared loaf pan."]),
    g("Bake the loaf", ["Place in the oven preheated to 175°C and start the 55-minute timer.", "Check a toothpick in the center comes out clean. If the top browns too early, loosely cover with foil and continue baking.", "Cool in the pan briefly, then on a rack before slicing."], 0, "When the loaf pan enters the oven already preheated to 175°C."),
  ],
  "choco-crinkles": [
    g("Make the dough", ["Mix {1}, {2} and {3}. Beat in {4}.", "Fold in {0} until no dry flour remains."]),
    g("Chill the dough", ["Cover the bowl and place it in the refrigerator.", "Start the 60-minute timer only after the covered dough is refrigerated. It should be firm enough to roll."], 0, "After the covered dough is placed in the refrigerator."),
    g("Coat and bake", ["Preheat the oven to 175°C. Roll dough into equal balls and coat them in {5}.", "Place on a lined tray with space between cookies. Put into the preheated oven and start the 12-minute timer.", "Remove when edges are set and centers remain soft. Cool on the tray before moving."], 1, "When the coated cookies enter the oven already preheated to 175°C."),
  ],
  brownies: [
    g("Melt chocolate and butter", ["Preheat the oven to 175°C and line a square pan.", "Melt {0} and {1} together over very low heat, stirring. Remove from heat and let cool slightly."]),
    g("Whisk sugar and eggs", ["Add {2} and {3} to the warm—not hot—chocolate mixture.", "Start the 3-minute timer when you begin whisking vigorously. Whisk until glossy."], 1, "When vigorous whisking begins, after adding sugar and eggs."),
    g("Fold and bake", ["Fold in {4} and {5} just until combined. Spread into the lined pan.", "Put the pan into the oven preheated to 175°C and start the 25-minute timer.", "Bake until the center is set and a toothpick has moist crumbs, not liquid batter. Cool before cutting."], 1, "When the pan enters the oven already preheated to 175°C."),
  ],
  "light-adobo": [
    g("Cut and sear", ["Cut {0} into even chunks and heat a nonstick pan over medium heat.", "Add the chicken in one layer and start the 5-minute timer. Turn to lightly brown the surfaces."], 1, "When the chicken is placed in the hot nonstick pan."),
    g("Boil the sauce", ["Add {1}, {2}, {3}, {4} and {5}.", "Bring to a boil without stirring and let it boil for 2–3 minutes before stirring."]),
    g("Simmer and reduce", ["Lower to a gentle simmer and cover. Start the 15-minute timer now.", "Check the thickest chicken piece reaches 74°C; continue cooking if needed.", "Uncover to reduce the sauce to your liking; add a splash of water if it dries out."], 0, "When the sauce is gently simmering and the pan is covered."),
  ],
  "sinigang-isda": [
    g("Make the vegetable broth", ["Quarter {2}, chop {3} and slice {4}. Put in a pot with enough water to cover.", "Bring to a boil, lower to a gentle simmer and start the 10-minute timer. Cook until radish begins to soften."], 1, "When the vegetable broth reaches a gentle simmer."),
    g("Gently cook the fish", ["Stir in {1} and gently lower {0} into the broth.", "Return to a gentle simmer and start the 8-minute timer. Avoid vigorous stirring.", "Check the fish reaches 63°C in the thickest part and flakes easily; cook longer if needed."], 1, "After the fish is added and the broth returns to a gentle simmer."),
    g("Wilt the greens", ["Add {5} to the hot broth.", "Turn off the heat once the leaves wilt; serve carefully to keep the fish pieces intact."]),
  ],
  "light-pinakbet": [
    g("Make the tomato base", ["Heat {7} over medium heat and sauté {6} until fragrant.", "Chop {4}, add to the pan, and stir until soft and saucy."]),
    g("Cook the squash first", ["Add {0} and ½ cup water (for the original batch; adjust for servings).",
      "Cover and bring to a gentle simmer. Start the 6-minute timer when bubbling gently."], 1, "When the covered squash and water reach a gentle simmer."),
    g("Add remaining vegetables", ["Slice {1}, trim {2}, and cut {3} into bite-sized lengths. Add them with {5}.", "Cover and start the 6-minute timer when simmering resumes.", "Check the vegetables are tender; add a splash of water or extra time if needed."], 1, "After adding the vegetables and returning the covered pan to a simmer."),
  ],
  "steamed-lumpia": [
    g("Mix the filling", ["Combine {0}, {1}, {2}, {3} and {4} in a bowl.", "Mix evenly and keep the raw chicken filling chilled while rolling batches."]),
    g("Roll and seal", ["Separate {5} and divide the filling evenly among the wrappers in thin strips.", "Fold in the sides, roll tightly, and dab water on the edge to seal."]),
    g("Steam the rolls", ["Bring steamer water to a boil. Arrange rolls in one layer in the basket.", "Place over boiling water, close the lid and start the 15-minute timer now.", "Check the filling reaches 74°C; keep steaming if needed before serving."], 1, "When the rolls are over boiling water and the steamer lid is closed."),
  ],
  "airfried-bangus": [
    g("Marinate the fish", ["Combine {1}, {2}, {3} and {4}. Coat {0} on both sides.", "Cover and refrigerate the coated fish. Start the 60-minute timer only now."], 1, "After coating the fish, covering it and placing it in the refrigerator."),
    g("Air-fry skin side down", ["Preheat the air fryer to 200°C. Lift out the fish, discard the raw marinade and pat the fish dry.", "Place skin side down in the hot basket. Start the 12-minute timer after cooking begins."], 1, "When the fish starts cooking in the air fryer preheated to 200°C."),
    g("Flip and finish", ["Carefully flip the fish and return the basket to the air fryer.", "Start the 3-minute timer as cooking resumes. Check the thickest part reaches 63°C; cook longer if needed."], 1, "After flipping the fish and restarting the air fryer."),
  ],
  "chicken-tinola-light": [
    g("Make the ginger broth", ["Put {1} and {2} in a pot with enough water to cover the chicken and sayote when added.", "Bring to a boil, lower to a gentle simmer and start the 5-minute timer."], 1, "When the ginger and onion water reaches a gentle simmer."),
    g("Cook chicken and sayote", ["Add {0} and {3}. Add water if needed to cover.", "Return to a gentle simmer and start the 20-minute timer.", "Check the chicken reaches 74°C and the sayote is fork-tender. Continue cooking if necessary."], 1, "After adding chicken and sayote and returning the broth to a simmer."),
    g("Season and finish", ["Stir in {5} and {4}.", "When the leaves wilt, turn off the heat and serve."]),
  ],
  "tofu-sisig": [
    g("Crisp the tofu", ["Drain {0}, wrap in a clean towel and gently press out excess water. Cut into even cubes.", "Preheat the air fryer to 190°C. Spread the cubes in one layer in the basket.", "Start the 15-minute timer when air-frying begins. Shake halfway and cook until golden."], 2, "When the prepared tofu starts air-frying, not while pressing or cutting it."),
    g("Toss and serve", ["Finely chop {1} and {2}.", "Toss the hot tofu with the onion, chilies, {3}, {4} and {5}. Serve immediately."]),
  ],
  "chicken-arroz-light": [
    g("Start the chicken base", ["Heat {6} over medium heat; sauté {2} and {3} until fragrant.", "Add {0} and start the 5-minute timer. Turn until the outside becomes opaque."], 1, "When the chicken enters the hot pan after sautéing the aromatics."),
    g("Simmer the brown rice", ["Add {1} and 8 cups water (for the original batch; adjust for servings).",
      "Bring to a boil, lower to a gentle simmer and start the 45-minute timer.", "Stir regularly and add water if thick. Cook until rice is soft and chicken reaches 74°C."], 1, "When the rice and chicken broth reach a gentle simmer."),
    g("Season and garnish", ["Stir in {4} and taste.", "Slice {5}, scatter over the porridge, and serve hot."]),
  ],
  "chicken-burritos": [
    g("Cook the filling", ["Heat {8} and soften {7} over medium heat.", "Add {0} and {6}. Start the 10-minute timer as the chicken begins frying.", "Stir and cook until the chicken reaches 74°C. Remove from heat and let the filling stop steaming."], 1, "When the chicken starts frying, after softening the onion."),
    g("Fill the tortillas", ["Mix the cooked chicken with {1}, {2} and {3}.", "Divide among {5}, leaving space at the edges. Divide {4} over the filling."]),
    g("Wrap and store", ["Fold in each tortilla's sides, then roll tightly. Wrap individually and label with the date.", "Refrigerate promptly; freeze portions for later days. Reheat the center to 74°C before eating, removing foil before microwaving."]),
  ],
  "teriyaki-bowls": [
    g("Prepare rice and vegetables", ["Cook {5} with water following its package or rice-cooker instructions.", "Bring a pot of water to a boil. Add {6} and {7}; start the 3-minute timer once boiling resumes.", "Drain the vegetables when just tender. This timer is for the vegetables, not the rice."], 1, "When the vegetable water returns to a boil; rice cooks separately."),
    g("Make teriyaki chicken", ["Mix {3} into a smooth slurry using the water listed in its ingredient name. Keep it aside.", "Brown {0} in a nonstick pan. Start the 12-minute timer when the chicken starts frying.", "Add {1}, {2} and {4}. Simmer until the chicken reaches 74°C, then stir in the slurry and cook until glossy."], 1, "When the chicken begins frying; add sauce after browning."),
    g("Portion and chill", ["Divide the cooked rice, vegetables and chicken among containers for your selected servings.", "Use shallow containers, refrigerate promptly and cover once steam has subsided. Reheat to 74°C before eating."]),
  ],
  "adobo-flakes-bowls": [
    g("Simmer the adobo", ["Put {0}, {1}, {2}, {3:0.5} and {4} in a pot.", "Bring to a boil, then lower to a gentle simmer. Start the 35-minute timer now; add a splash of water if drying before tender.", "Cook until tender and cooked through: chicken must reach 74°C. Reduce excess sauce without scorching."], 1, "After the sauce boils and the meat begins gently simmering."),
    g("Shred and crisp", ["Lift out the cooked meat and shred with two forks.", "Heat {7:0.6666667} in a pan, add the shreds and start the 10-minute timer. Turn until crisp."], 1, "When the shredded, cooked meat begins frying in the hot oil."),
    g("Make garlic rice and pack", ["Heat the remaining {7:0.3333333}; fry the remaining {3:0.5} until lightly golden.", "Add {5} and start the 5-minute timer while tossing until hot throughout.", "Portion rice and flakes into shallow containers and refrigerate promptly. Cook {6} fresh if wanted. Freeze portions intended for later days."], 1, "When the rice enters the hot garlic pan."),
  ],
  "overnight-oats": [
    g("Mix the oats", ["Combine {0}, {1}, {2}, {3} and {4} in a bowl.", "Stir thoroughly so no dry pockets remain."]),
    g("Fill the jars", ["Divide the mixture into clean jars for your selected servings.", "Divide {5} over the tops, leaving a little room below each lid."]),
    g("Refrigerate overnight", ["Close the lids and place the jars in the refrigerator.", "Leave overnight until the oats soften. Eat cold, or warm a portion in a microwave-safe bowl."]),
  ],
  "beef-chili": [
    g("Brown the beef", ["Heat {7} in a pot; soften {1}, {2} and {3} over medium heat.", "Add {0}, break into small pieces and start the 8-minute timer as frying begins.", "Cook until browned and reaching 71°C, then drain excess fat."], 1, "When the ground beef begins frying, after softening the vegetables."),
    g("Simmer the chili", ["Stir in {4}, {5} and {6}.", "Bring to a gentle simmer and start the 35-minute timer now. Stir occasionally to prevent sticking.", "Add a splash of water if too thick; turn off the heat once the flavors combine."], 1, "After the tomatoes, beans and spices are added and the chili is simmering."),
    g("Portion and store", ["Divide into shallow containers and label with the date.", "Refrigerate promptly or freeze for later days. Reheat portions to 74°C before eating."]),
  ],
  "pancit-bihon-prep": [
    g("Soak the noodles", ["Put {0} in a bowl and cover with water, following the package's recommended water temperature.", "Start the 10-minute timer after the noodles are submerged. Drain once flexible; package directions take priority."], 1, "After the noodles are fully submerged in soaking water."),
    g("Cook the chicken and vegetables", ["Heat {8}; sauté {6} and {7} over medium heat.", "Add {1} and start the 8-minute timer when the chicken begins frying. Cook until it reaches 74°C.", "Add {2}, {3}, {5} and {4}. Bring to a simmer."], 1, "When the chicken starts frying, after sautéing the garlic and onion."),
    g("Toss and pack", ["Add the drained noodles to the simmering broth.", "Start the 3-minute timer and toss gently until noodles are tender and broth is absorbed.", "Divide into shallow containers and refrigerate promptly. Reheat to 74°C before eating."], 1, "When tossing the soaked noodles in the simmering broth begins."),
  ],
};

export function resolveAction(text: string, recipe: Recipe, servings = recipe.servings, metric = false) {
  return text.replace(/\{(\d+)(?::([\d.]+))?\}/g, (_, index: string, fraction?: string) => {
    const ingredient = recipe.ingredients[Number(index)];
    if (!ingredient) throw new Error(`Unknown ingredient ${index} in ${recipe.id}`);
    const qty = scaleQty((metric ? ingredient.metric : ingredient.qty) * Number(fraction ?? 1), recipe.servings, servings);
    const fractions: Record<string, string> = { "0.25": "¼", "0.33": "⅓", "0.5": "½", "0.66": "⅔", "0.75": "¾" };
    return `${fractions[String(qty)] ?? qty} ${metric ? ingredient.metricUnit : ingredient.unit} ${ingredient.name}`;
  });
}

export function remainingSeconds(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}