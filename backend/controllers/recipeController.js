const axios = require("axios");

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// 1️⃣ Get Random Recipe
exports.getRandomRecipe = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/random.php`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch random recipe" });
  }
};

// 2️⃣ Get Healthy Recipes (Vegetarian)
exports.getHealthyRecipes = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/filter.php?c=Vegetarian`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch healthy recipes" });
  }
};

// 3️⃣ Get Recipe By ID
exports.getRecipeById = async (req, res) => {
  try {
    const id = req.params.id;

    const response = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipe details" });
  }
};

// 4️⃣ Match Ingredients
exports.matchIngredients = async (req, res) => {
  try {
    const ingredients = req.query.ingredients;

    const response = await axios.get(
      `${BASE_URL}/filter.php?i=${ingredients}`
    );

    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to match ingredients" });
  }
};