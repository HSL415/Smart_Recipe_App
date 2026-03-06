const container = document.getElementById("recipe-container");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

loadRecipe();

async function loadRecipe() {

  try {

    let url;

    if (id) {
      url = `/api/recipes/${id}`;
    } else {
      url = `/api/recipes/random`;
    }

    const response = await fetch(url);
    const data = await response.json();

    const recipe = data.meals[0];

    container.innerHTML = `
    <h2>${recipe.strMeal}</h2>

    <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">

    <div class="ingredients">
      <h3>Ingredients</h3>
      <ul>
        ${getIngredients(recipe)}
      </ul>
    </div>

    <div class="instructions">
      <h3>Instructions</h3>
      ${formatInstructions(recipe.strInstructions)}
    </div>
    `;

  } catch (error) {

    console.error(error);
    container.innerHTML = "<p>Failed to load recipe</p>";

  }

}

function getIngredients(recipe) {

  let ingredients = "";

  for (let i = 1; i <= 20; i++) {

    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {

      ingredients += `<li>${measure} ${ingredient}</li>`;

    }

  }

  return ingredients;

}

function formatInstructions(text) {

  let cleanText = text.replace(/STEP\s*\d+/gi, "");

  const steps = cleanText.split(". ");

  let formatted = "";

  steps.forEach(step => {

    if (step.trim() !== "") {

      formatted += `<li>${step.trim()}.</li>`;

    }

  });

  return `<ol>${formatted}</ol>`;

}