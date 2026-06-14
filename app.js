const searchBtn = document.getElementById('search-btn');
const ingredientInput = document.getElementById('ingredient-input');
const recipesGrid = document.getElementById('recipes-grid');

// PASTE YOUR ACTUAL COPIED API KEY STRING INSIDE THESE QUOTES
const API_KEY = '71df2e3c821f4262b0d8e4d81429755d'; 

searchBtn.addEventListener('click', () => {
    const ingredients = ingredientInput.value.trim();
    if (ingredients) {
        fetchRecipes(ingredients);
    } else {
        alert("Please enter at least one ingredient!");
    }
});

async function fetchRecipes(ingredients) {
    // encodeURIComponent makes strings URL-safe (converts spaces and commas cleanly)
    const query = encodeURIComponent(ingredients);
    
    // The Spoonacular endpoint configuration
    const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${query}&number=6&apiKey=${API_KEY}`;

    try {
        recipesGrid.innerHTML = "<p class='status-msg'>Searching the pantry...</p>";
        
        const response = await fetch(url);
        const data = await response.json();
        
        displayRecipes(data);
    } catch (error) {
        console.error("Error fetching data:", error);
        recipesGrid.innerHTML = "<p class='status-msg error'>Oops! Something went wrong trying to fetch recipes.</p>";
    }
}

function displayRecipes(recipes) {
    // Clear out the previous search items
    recipesGrid.innerHTML = "";

    if (recipes.length === 0) {
        recipesGrid.innerHTML = "<p class='status-msg'>No recipes found matching those ingredients. Try adding basic items like eggs or onions!</p>";
        return;
    }

    // Loop over the list of recipe objects returned by the server
    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');

        // Dynamically writing HTML for each recipe card
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
            <p style="padding: 0 15px 15px 15px; font-size: 14px; color: #777;">
                Uses ${recipe.usedIngredientCount} of your items
            </p>
        `;

        recipesGrid.appendChild(card);
    });
}