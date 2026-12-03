const express = require("express");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Book Management API is running" });
});

// Book routes
app.use("/api/books", bookRoutes);

module.exports = app;