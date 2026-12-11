const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import routes
const releaseRoutes = require("./routes/releaseRoutes");
const incidentRoutes = require("./routes/incidentRoutes");
const deploymentRoutes = require("./routes/deploymentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to DeployPulse API",
    status: "Server is running",
    database: "Connected"
  });
});

// API Routes
app.use("/api/releases", releaseRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/deployments", deploymentRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// Connect MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(
        `DeployPulse server running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();
