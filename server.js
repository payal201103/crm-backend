const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./app/db/config/config");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CRM Backend Server is Running!",
  });
});

// Database Test API
app.get("/api/db-test", (req, res) => {
  db.query("SELECT 1 AS result", (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Database is working!",
      data: results,
    });
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
