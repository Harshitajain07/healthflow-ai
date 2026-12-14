
const express = require("express");

const {
  getDashboardStats,
  getDoctorDashboardStats,
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// IMPORTANT: Keep this route first
router.get("/stats", protect, getDoctorDashboardStats);

// Patient dashboard route must come after /stats
router.get("/:patientId", protect, getDashboardStats);

module.exports = router;


