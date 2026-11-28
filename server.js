require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// Parse incoming JSON payloads
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    project: "NotesTaskAPI",
    student: "Aman Raj",
    enrollment: "24012011220",
    message: "Notes Task API is Running!"
  });
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API is healthy"
  });
});

// Task Routes
app.use("/api/tasks", taskRoutes);

// 404 Handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl
  });
});

// Error Middleware (keep at the end)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Test URLs: http://localhost:${PORT}/ | http://localhost:${PORT}/health | http://localhost:${PORT}/api/tasks`);
    });
  })
  .catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  });