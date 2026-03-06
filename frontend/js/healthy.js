async function loadHealthyRecipes() {

const container = document.getElementById("recipes-container");

try {

const response = await fetch("/api/recipes/healthy");
const data = await response.json();

const recipes = data.meals;

if (!recipes) {
container.innerHTML = "<p>No recipes found</p>";
return;
}

recipes.forEach(recipe => {

const card = document.createElement("div");
card.className = "recipe-card";

card.innerHTML = `
<img src="${recipe.strMealThumb}">
<h3>${recipe.strMeal}</h3>
`;

card.onclick = () => {
window.location.href = `recipe.html?id=${recipe.idMeal}`;
};

container.appendChild(card);

});

} catch (error) {

console.error(error);
container.innerHTML = "<p>Failed to load recipes</p>";

}

}

loadHealthyRecipes();