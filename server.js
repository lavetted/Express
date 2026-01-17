// Imports
import express from "express";

// Setups (Express initialization)
const PORT = 3000;
const app = express();

// Middleware

// Routes

// Basic Routes
app.get("/", (req, res) => {
  res.send("<h1>Hello, World!! Welcome to Express</h1>");
});

app.post("/", (req, res) => {
  res.send("You are creating data");
});

app.put("/", (req, res) => {
  res.send("You are updating data");
});

app.delete("/", (req, res) => {
  res.send("You are deleting data");
});

// Parameter Routes
app.get("/user/:firstName/:lastName", (req, res) => {
  // desctructure the object of req.params
  let { firstName, lastName } = req.params;

  res.json(req.params);
});
// Global Err Handling Middleware

// Listener <- keeps the server open
app.listen(PORT, () => {
  console.log(`Server is Running on PORT: ${PORT}`);
});
