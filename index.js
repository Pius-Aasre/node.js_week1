const express = require("express");
const path = require("path");

const PORT = 5000;
const app = express();

// Middleware for JSON parsing
app.use(express.json());

// Route 1: Home
app.get("/", (req, res) => {
  res.send("Welcome to my Express server!");
});

// Route 2: About
app.get("/about", (req, res) => {
  res.send("This is the about page of our server.");
});

// Route 3: Contact
app.get("/contact", (req, res) => {
  res.send("Contact us at: support@example.com");
});

// Route 4: Login (POST)
app.post("/login", (req, res) => {
  const { username, password } = req.body;
});

// Route 5: Products
app.get("/products", (req, res) => {
  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 },
    { id: 3, name: "Tablet", price: 600 }
  ];
  res.json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
