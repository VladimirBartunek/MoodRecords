
const express = require("express");
const router = express.Router();

const dashboardService = require("../services/dashboardService");

// GET /dashboard
router.get("/", (req, res) => {
    try {
        const dashboard = dashboardService.getDashboard();

        res.json(dashboard);
    } catch (error) {
        res.status(500).json({
            error: "Unable to load dashboard."
        });
    }
});

module.exports = router;
