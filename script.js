// 1. Data Structure: Array of Meal Objects
const mealDatabase = [
    {
        title: "Thai Green Curry",
        description: "A vibrant, aromatic Thai classic with creamy coconut milk and fresh herbs.",
        level: "Intermediate", category: "Asian",
        prep: "15 min", cook: "25 min", servings: "4 people",
        rating: "4.7", reviews: "312",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80",
        ingredients: ["2 tbsp green curry paste", "400ml coconut milk", "300g chicken breast", "1 eggplant, cubed", "1 tbsp fish sauce", "Fresh Thai basil"],
        instructions: ["Fry curry paste in a hot pan", "Stir in half the coconut milk", "Add chicken and cook through", "Add veggies and remaining milk", "Simmer for 15 minutes"],
        nutrition: { cal: "420", pro: "26g", fat: "22g", carb: "18g" },
        tips: ["Use full-fat coconut milk for richness", "Add extra chillies if you like it spicy"]
    },
    {
        title: "Classic Beef Burger",
        description: "Juicy flame-grilled beef patty with melted cheddar and fresh toppings.",
        level: "Easy", category: "American",
        prep: "10 min", cook: "10 min", servings: "2 people",
        rating: "4.9", reviews: "1.2k",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        ingredients: ["500g ground beef", "Burger buns", "Cheddar cheese", "Lettuce and tomato", "Pickles"],
        instructions: ["Shape meat into patties", "Season with salt and pepper", "Grill for 4 mins each side", "Melt cheese on top", "Assemble with sauce and veg"],
        nutrition: { cal: "650", pro: "34g", fat: "40g", carb: "25g" },
        tips: ["Don't over-handle the meat", "Toast your buns for extra crunch"]
    },
    {
        title: "Italian Margherita Pizza",
        description: "Authentic thin-crust pizza with San Marzano tomatoes and fresh mozzarella.",
        level: "Hard", category: "Italian",
        prep: "30 min", cook: "10 min", servings: "3 people",
        rating: "4.8", reviews: "850",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Fresh basil", "Extra virgin olive oil"],
        instructions: ["Roll out the dough thinly", "Spread sauce evenly", "Add mozzarella chunks", "Bake at max heat", "Garnish with basil and oil"],
        nutrition: { cal: "510", pro: "18g", fat: "15g", carb: "60g" },
        tips: ["Use a pizza stone if possible", "Dough should be room temperature"]
    },
    {
        title: "Salmon Avocado Sushi",
        description: "Fresh Atlantic salmon paired with creamy avocado and vinegared rice.",
        level: "Hard", category: "Japanese",
        prep: "45 min", cook: "20 min", servings: "2 people",
        rating: "4.7", reviews: "520",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Sushi rice", "Nori sheets", "Fresh salmon", "Avocado", "Soy sauce and wasabi"],
        instructions: ["Prepare and season sushi rice", "Lay rice on nori sheet", "Place salmon/avocado in center", "Roll tightly using a mat", "Slice into 8 pieces"],
        nutrition: { cal: "380", pro: "15g", fat: "12g", carb: "55g" },
        tips: ["Keep hands wet when handling rice", "Use a very sharp knife to cut"]
    },
    {
        title: "Chicken Shawarma Wrap",
        description: "Spiced marinated chicken wrapped in soft pita with garlic sauce.",
        level: "Intermediate", category: "Middle Eastern",
        prep: "20 min", cook: "15 min", servings: "4 people",
        rating: "4.9", reviews: "2.1k",
        image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Chicken breast", "Yogurt", "Garlic sauce", "Pita bread", "Pickles and fries"],
        instructions: ["Marinate chicken in spices", "Sauté until golden brown", "Spread garlic sauce on pita", "Add chicken and pickles", "Roll and toast the wrap"],
        nutrition: { cal: "520", pro: "32g", fat: "18g", carb: "45g" },
        tips: ["Marinate overnight for best flavor", "Use chicken thighs for juiciness"]
    },
    {
        title: "Garden Fresh Salad",
        description: "A light and healthy mix of seasonal greens, berries, and nuts.",
        level: "Easy", category: "Healthy",
        prep: "15 min", cook: "0 min", servings: "1 person",
        rating: "4.5", reviews: "180",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Mixed greens", "Blueberries", "Walnuts", "Feta cheese", "Balsamic glaze"],
        instructions: ["Wash and dry all greens", "Chop veggies into bite sizes", "Toss everything in a bowl", "Add feta and nuts", "Drizzle with glaze before serving"],
        nutrition: { cal: "280", pro: "8g", fat: "14g", carb: "22g" },
        tips: ["Add grilled chicken for protein", "Keep dressing on the side"]
    },
    {
        title: "Steak and Fries",
        description: "Premium ribeye steak seared in garlic butter with crispy fries.",
        level: "Intermediate", category: "French",
        prep: "10 min", cook: "20 min", servings: "1 person",
        rating: "4.9", reviews: "3.4k",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Ribeye steak", "Potatoes", "Garlic and rosemary", "Butter", "Sea salt"],
        instructions: ["Sear steak in a hot pan", "Baste with garlic butter", "Deep fry potatoes until crisp", "Let steak rest for 5 mins", "Season and serve hot"],
        nutrition: { cal: "850", pro: "45g", fat: "55g", carb: "40g" },
        tips: ["Resting the steak is mandatory!", "Salt heavily before searing"]
    },
    {
        title: "Shrimp Linguine",
        description: "Garlicky shrimp tossed in a light lemon butter sauce over pasta.",
        level: "Intermediate", category: "Seafood",
        prep: "10 min", cook: "10 min", servings: "2 people",
        rating: "4.6", reviews: "410",
        image: "https://images.unsplash.com/photo-1633504584100-b525bcacc16a?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Linguine pasta", "Large shrimp", "Lemon and garlic", "Parsley", "White broth"],
        instructions: ["Boil pasta until al dente", "Sauté shrimp until pink", "Add garlic and broth", "Toss pasta in the sauce", "Garnish with parsley"],
        nutrition: { cal: "490", pro: "28g", fat: "15g", carb: "52g" },
        tips: ["Don't overcook the shrimp", "Save some pasta water for the sauce"]
    },
    {
        title: "Blueberry Pancakes",
        description: "Fluffy American-style pancakes bursting with fresh blueberries.",
        level: "Easy", category: "Breakfast",
        prep: "10 min", cook: "15 min", servings: "3 people",
        rating: "4.8", reviews: "670",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Flour", "Milk and Eggs", "Blueberries", "Baking powder", "Maple syrup"],
        instructions: ["Whisk batter until smooth", "Fold in the blueberries", "Cook on a griddle until bubbly", "Flip and cook 1 min", "Serve stacked with syrup"],
        nutrition: { cal: "450", pro: "12g", fat: "10g", carb: "68g" },
        tips: ["Don't overmix the batter", "Medium-low heat is best"]
    },
    {
        title: "Mushroom Risotto",
        description: "Creamy Italian rice slow-cooked with earthy wild mushrooms.",
        level: "Hard", category: "Italian",
        prep: "15 min", cook: "35 min", servings: "4 people",
        rating: "4.7", reviews: "290",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80",
        ingredients: ["Arborio rice", "Wild mushrooms", "Vegetable stock", "Parmesan cheese", "Onion and garlic"],
        instructions: ["Sauté onions and mushrooms", "Add rice and toast slightly", "Add stock one ladle at a time", "Stir constantly until creamy", "Finish with butter and cheese"],
        nutrition: { cal: "380", pro: "10g", fat: "12g", carb: "58g" },
        tips: ["Keep your stock hot", "Constant stirring creates the creaminess"]
    }
];

// 2. Logic: Random Meal Generator
function generateRandomMeal() {
    // Select a random index
    const randomIndex = Math.floor(Math.random() * mealDatabase.length);
    const meal = mealDatabase[randomIndex];

    // Update DOM Text and Images
    document.getElementById('meal-title').innerText = meal.title;
    document.getElementById('meal-desc').innerText = meal.description;
    document.getElementById('meal-level').innerText = meal.level;
    document.getElementById('meal-category').innerText = meal.category;
    document.getElementById('prep-time').innerText = meal.prep;
    document.getElementById('cook-time').innerText = meal.cook;
    document.getElementById('servings').innerText = meal.servings;
    document.getElementById('rating-val').innerText = meal.rating;
    document.getElementById('reviews-count').innerText = meal.reviews;
    document.getElementById('meal-img').src = meal.image;

    // Fill Tab Content: Ingredients
    const ingDiv = document.getElementById('ingredients');
    ingDiv.innerHTML = meal.ingredients.map((item, i) => `
        <div class="list-row"><span class="num-circle">${i+1}</span><span>${item}</span></div>
    `).join('');

    // Fill Tab Content: Instructions
    const instDiv = document.getElementById('instructions');
    instDiv.innerHTML = meal.instructions.map((step, i) => `
        <div class="list-row"><span class="num-circle">${i+1}</span><span>${step}</span></div>
    `).join('');

    // Fill Tab Content: Nutrition
    const nutriDiv = document.getElementById('nutrition');
    nutriDiv.innerHTML = `
        <div class="nutrition-grid">
            <div class="nutri-card"><span>Calories</span> <strong>${meal.nutrition.cal} kcal</strong></div>
            <div class="nutri-card"><span>Protein</span> <strong>${meal.nutrition.pro}</strong></div>
            <div class="nutri-card"><span>Fat</span> <strong>${meal.nutrition.fat}</strong></div>
            <div class="nutri-card"><span>Carbs</span> <strong>${meal.nutrition.carb}</strong></div>
        </div>
    `;

    // Fill Tab Content: Tips
    const tipsDiv = document.getElementById('tips');
    tipsDiv.innerHTML = meal.tips.map(tip => `
        <div class="list-row"><i class="fas fa-check-circle" style="color:#2ecc71"></i><span>${tip}</span></div>
    `).join('');

    // Reset to first tab
    document.querySelector('.tab-link').click();
}

// 3. Logic: Tab Switcher
function openTab(evt, tabName) {
    const contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    const links = document.getElementsByClassName("tab-link");
    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }

    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Start with a random meal on load
window.onload = generateRandomMeal;