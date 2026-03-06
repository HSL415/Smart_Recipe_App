const express = require("express");
const router = express.Router();

const {
  getRandomRecipe,
  getHealthyRecipes,
  getRecipeById,
  matchIngredients
} = require("../controllers/recipeController");

router.get("/random", getRandomRecipe);

router.get("/healthy", getHealthyRecipes);

router.get("/ingredients", matchIngredients);

router.get("/:id", getRecipeById);

module.exports = router;