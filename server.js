const express = require("express");
const path = require("path");

const app = express();

// Import middleware
const timeCheck = require("./middleware/timeCheck");

// Use middleware
app.use(timeCheck);

// Serve static files (CSS)
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});