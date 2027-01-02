const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Health API is running",
    status: "success"
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    message: "Health API is running",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Sample API endpoint
app.get("/api/users", (req, res) => {
  res.json({
    success: true,
    users: [
      { id: 1, name: "John" },
      { id: 2, name: "Sarah" }
    ]
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Health API running on port ${PORT}`);
});
