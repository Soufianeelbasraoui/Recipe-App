const recipeContainer = document.getElementById("recipeContainer");
const recipeDetailsOverlay = document.getElementById("recipeDetailsOverlay");
const recipeModalBody = document.getElementById("recipeModalBody");
const recipeCloseBtn = document.getElementById("recipeCloseBtn");
const loader = document.getElementById("loader");

const headerSearchForm = document.getElementById("headerSearchForm");
const menuSearchForm = document.getElementById("menuSearchForm");

const toggleLoader = (show) => {
    if (show) {
        loader.classList.remove("hidden");
        recipeContainer.innerHTML = "";
    } else {
        loader.classList.add("hidden");
    }
};

const fetchRecipes = async (query) => {
    toggleLoader(true);
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await response.json();
        
        toggleLoader(false);
        recipeContainer.innerHTML = "";
        
        if (!data.meals) {
            recipeContainer.innerHTML = `<div class="message-box">No recipes found for "${query}". Try another search!</div>`;
            return;
        }
        
        data.meals.forEach(meal => {
            const recipeDiv = document.createElement('div');
            recipeDiv.classList.add('recipe');
            recipeDiv.innerHTML = `
                <div class="recipe-img-container">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy"/>
                </div>
                <div class="recipe-info">
                    <h3>${meal.strMeal}</h3>
                    <div class="recipe-tags">
                        <span class="tag">${meal.strArea}</span>
                        <span class="tag">${meal.strCategory}</span>
                    </div>
                    <button class="btn recipe-view-btn">View Recipe</button>
                </div>
            `;
            
            const btn = recipeDiv.querySelector('.recipe-view-btn');
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openRecipeDetails(meal);
            });
            
            recipeContainer.appendChild(recipeDiv);
        });
    } catch (error) {
        toggleLoader(false);
        recipeContainer.innerHTML = `<div class="message-box">Error loading recipes. Please try again later.</div>`;
        console.error("Error fetching recipes:", error);
    }
};


const openRecipeDetails = (meal) => {

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients.push(
                `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
            );
        } else {
            break;
        }
    }
 
    const ingredientsHTML = ingredients.map(ing => `<li>${ing}</li>`).join('');

    const youtubeLinkHTML = meal.strYoutube 
        ? `<a href="${meal.strYoutube}" target="_blank" class="youtube-link">
             <i class="fa-brands fa-youtube"></i> Watch Tutorial
           </a>` 
        : '';

    recipeModalBody.innerHTML = `
        <div class="modal-header">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="modal-title-box">
                <h2>${meal.strMeal}</h2>
                <div class="recipe-tags">
                    <span class="tag">${meal.strArea}</span>
                    <span class="tag">${meal.strCategory}</span>
                </div>
            </div>
        </div>
        <div class="modal-details">
            <div class="ingredients-section">
                <h3>Ingredients</h3>
                <ul class="ingredients-list">
                    ${ingredientsHTML}
                </ul>
            </div>
            <div class="instructions-section">
                <h3>Instructions</h3>
                <p class="instructions-text">${meal.strInstructions}</p>
            </div>
            ${youtubeLinkHTML}
        </div>
    `;
    
    recipeDetailsOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
};

recipeCloseBtn.addEventListener('click', () => {
    recipeDetailsOverlay.classList.remove("active");
    document.body.style.overflow = "auto"; 
});

recipeDetailsOverlay.addEventListener('click', (e) => {
    if (e.target === recipeDetailsOverlay) {
        recipeDetailsOverlay.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});

const handleSearch = (e, form) => {
    e.preventDefault();
    const input = form.querySelector('.search-box');
    const query = input.value.trim();
    if (query) {
        fetchRecipes(query);

        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
};

headerSearchForm.addEventListener('submit', (e) => handleSearch(e, headerSearchForm));
menuSearchForm.addEventListener('submit', (e) => handleSearch(e, menuSearchForm));

document.addEventListener("DOMContentLoaded", () => {
    fetchRecipes('chicken'); 
});
