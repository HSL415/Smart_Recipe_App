const input = document.getElementById("ingredients-input");
const button = document.getElementById("search-btn");
const container = document.getElementById("recipes-container");

button.addEventListener("click", searchRecipes);

async function searchRecipes() {

const ingredient = input.value.trim();

if (!ingredient) {
container.innerHTML = "<p>Please enter an ingredient.</p>";
return;
}

try {

const response = await fetch(`/api/recipes/ingredients?ingredients=${ingredient}`);
const data = await response.json();

container.innerHTML = "";

if (!data.meals) {
container.innerHTML = "<p>No recipes found for this ingredient.</p>";
return;
}

data.meals.forEach(recipe => {

container.innerHTML += `
<div class="recipe-card" onclick="openRecipe('${recipe.idMeal}')">
<img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
<h3>${recipe.strMeal}</h3>
</div>
`;

});

} catch (error) {

console.error(error);
container.innerHTML = "<p>Failed to load recipes.</p>";

}

}

function openRecipe(id) {
window.location.href = `recipe.html?id=${id}`;
}