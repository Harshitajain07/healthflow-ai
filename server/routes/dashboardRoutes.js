
const express = require("express");

const {
  getDashboardStats,
  getDoctorDashboardStats,
} = require("../controllers/dashboardController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Patient Dashboard — Authenticated Patients
router.get(
  "/:patientId",
  protect,
  authorizeRoles("patient"),
  getDashboardStats
);

// Doctor Dashboard — Authenticated Doctors
router.get(
  "/stats",
  protect,
  authorizeRoles("doctor"),
  getDoctorDashboardStats
);

module.exports = router;
