
const express = require("express");

const {
  getDashboardStats,
  getDoctorDashboardStats,
} = require("../controllers/dashboardController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Patient Dashboard — Authenticated Patients
router.get(
  "/:patientId",
  protect,
  getDashboardStats
);

// Doctor Dashboard — Validated Doctor Account
router.get(
  "/stats",
  protect,
  getDoctorDashboardStats
);

module.exports = router;

