import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import methodOverride from "method-override";

import connectDB from "./config/db.js";
import studentRoutes from "./routes/student.routes.js";
import viewRoutes from "./routes/student.view.routes.js";

// Load environment variables
dotenv.config();

// Create express app
const app = express();

// Connect MongoDB
connectDB();

// View engine setup
app.set("view engine", "ejs");
app.set("views", "./views");

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));


// API routes
app.use("/students", studentRoutes);

// View routes
app.use("/view", viewRoutes);

// Home route
app.get("/", (req, res) => {
  res.redirect("/view/students");
});

// 404 page
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

// Server port
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 http://localhost:${PORT}`);
  console.log("=================================");
});
