import express from "express";
import cors from "cors";
import { login } from "./auth.js";

// Create an Express application
const app = express();
// Add CORS middleware
app.use(cors());
// Middleware to parse JSON bodies
app.use(express.json());

//  Middleware logger
app.use((req, res, next) => {
  console.log(`This is Method: ${req.method}, from URL: ${req.url}`);
  next();
});

// GET route
app.get("", (req, res) => {
  res.send("Welcome to server Express Filbert 🚀");
});

//  GET profile with dynamic username
app.get("/profile/:username", (req, res) => {
  const { username } = req.params;
  res.json({ message: `Hello ${username}, this is your profile page 👋` });
});

// POST login
app.post("/login", (req, res, next) => {
  const { username, password } = req.body;
  const result = login(username, password);

  if (result.success) {
    // Send success response
    return res.json({
      status: "success",
      message: result.message,
      user: result.user,
    });
  } else {
    // Create a 401 error and pass to error handler
    const err = new Error(result.message);
    err.status = 401;
    return next(err);
  }
});

// Create a 404 error and pass to error handler
app.use((req, res, next) => {
  const err = new Error("Route is not found ❌");
  err.status = 404;
  next(err);
});

// Error handling middleware
app.use((err, req, res, next) => {
  // Handle the error
  console.error(err.stack);
  res.status(err.status).json({
    error: err.message,
  });
});

// Run the server
app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
