const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.resolve(__dirname, "../frontend")));

// API Routes
app.use("/api/recipes", recipeRoutes);

// Root Route - serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});