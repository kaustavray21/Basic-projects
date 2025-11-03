const express = require("express");
const app = express();

// Home route
app.get("/", (req, res) => {
  res.send("Hello KV");
});

// About
app.get("/about", (req, res) => {
  res.send("It is a holiday for the most");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
