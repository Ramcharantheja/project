// Recipes data
const recipes = {
  spaghetti: {
    title: "🍝 Spaghetti Bolognese",
    ingredients: [
      "300g Spaghetti", "400g minced beef", "1 onion, chopped",
      "2 garlic cloves, minced", "400g canned tomatoes", "Salt, pepper, oregano"
    ],
    steps: [
      "Boil spaghetti in salted water until soft.",
      "In a pan, fry onion and garlic until golden.",
      "Add minced beef and cook until brown.",
      "Mix in tomatoes and spices, simmer for 20 minutes.",
      "Serve hot with spaghetti and grated cheese."
    ]
  },
  pancakes: {
    title: "🥞 Fluffy Pancakes",
    ingredients: [
      "1 cup flour", "1 cup milk", "2 tbsp sugar", "1 egg",
      "1 tbsp baking powder", "Butter for frying"
    ],
    steps: [
      "Whisk all ingredients together into a smooth batter.",
      "Heat a pan and melt butter.",
      "Pour a ladle of batter and cook till bubbles form.",
      "Flip and cook until golden brown.",
      "Serve warm with honey or syrup."
    ]
  },
  paneer: {
    title: "🍛 Paneer Butter Masala",
    ingredients: [
      "250g Paneer cubes", "2 onions", "2 tomatoes (pureed)",
      "2 tbsp butter", "1 tsp ginger-garlic paste", "Garam masala and cream"
    ],
    steps: [
      "Fry onions in butter until golden.",
      "Add tomato puree, ginger-garlic paste, and spices.",
      "Cook until thick gravy forms.",
      "Add paneer and cream, simmer 5 minutes.",
      "Serve hot with naan or roti."
    ]
  },
  burger: {
    title: "🍔 Cheese Burger",
    ingredients: [
      "1 burger bun", "1 beef/chicken patty", "1 cheese slice",
      "Lettuce, tomato, onion", "Sauce and mayo"
    ],
    steps: [
      "Grill the patty till fully cooked.",
      "Toast the bun lightly.",
      "Assemble the burger with veggies, patty, and cheese.",
      "Add sauces and serve immediately."
    ]
  },
  pizza: {
    title: "🍕 Supreme Pizza",
    ingredients: [
      "Pizza base", "Tomato sauce", "Cheese",
      "Bell peppers, olives, mushrooms", "Oregano, chili flakes"
    ],
    steps: [
      "Spread tomato sauce on the pizza base.",
      "Add toppings and sprinkle cheese.",
      "Bake at 200°C for 15 minutes.",
      "Slice and serve hot."
    ]
  },
  biryani: {
    title: "🍗 Chicken Biryani",
    ingredients: [
      "500g chicken", "2 cups basmati rice", "2 onions, sliced",
      "1 cup curd", "Biryani masala, mint, coriander"
    ],
    steps: [
      "Marinate chicken with curd and spices for 30 mins.",
      "Fry onions until golden brown.",
      "Layer rice and chicken in pot.",
      "Cook on low flame for 25 minutes.",
      "Garnish and serve with raita."
    ]
  },
  salad: {
    title: "🥗 Greek Salad",
    ingredients: [
      "Tomatoes, cucumber, olives, onion", "Feta cheese", "Olive oil, vinegar, salt"
    ],
    steps: [
      "Chop vegetables and mix in a bowl.",
      "Add feta cheese and olives.",
      "Drizzle with olive oil and vinegar.",
      "Toss gently and serve fresh."
    ]
  },
  noodles: {
    title: "🍜 Veg Hakka Noodles",
    ingredients: [
      "200g noodles", "1 cup mixed veggies", "2 tbsp soy sauce",
      "1 tbsp chili sauce", "1 tsp vinegar"
    ],
    steps: [
      "Boil noodles, rinse, and toss with oil.",
      "Stir-fry vegetables on high flame.",
      "Add sauces and mix noodles well.",
      "Cook for 2 minutes and serve hot."
    ]
  },
  sandwich: {
    title: "🥪 Club Sandwich",
    ingredients: [
      "3 bread slices", "Lettuce, tomato, cucumber",
      "Cheese, mayo", "Butter for toasting"
    ],
    steps: [
      "Toast bread slices.",
      "Spread mayo on one, place veggies and cheese.",
      "Layer the slices and cut diagonally.",
      "Serve with fries or ketchup."
    ]
  },
  icecream: {
    title: "🍫 Chocolate Ice Cream",
    ingredients: [
      "1 cup cream", "½ cup milk", "2 tbsp cocoa powder", "½ cup sugar"
    ],
    steps: [
      "Whip cream until thick.",
      "Mix milk, cocoa, and sugar till smooth.",
      "Combine all and freeze for 5 hours.",
      "Scoop and serve chilled."
    ]
  }
};

function openRecipe(dish) {
  const recipe = recipes[dish];
  const recipeDiv = document.getElementById("recipeDetails");
  recipeDiv.innerHTML = `
    <h2>${recipe.title}</h2>
    <h3>🧂 Ingredients:</h3>
    <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
    <h3>👨‍🍳 Step-by-Step Process:</h3>
    <ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
  `;
  document.getElementById("recipeModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("recipeModal").style.display = "none";
}
