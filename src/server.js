
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
const categoryRoutes = require("./routes/categoryRoutes");
const moodRecordRoutes = require("./routes/moodRecordRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

// API endpoints
app.use("/categories", categoryRoutes);
app.use("/mood-records", moodRecordRoutes);
app.use("/dashboard", dashboardRoutes);

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to MoodRecords API!"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "MoodRecords backend is running."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`MoodRecords API is running on port ${PORT}`);
});
