
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Prescription = require("../models/Prescription");
const User = require("../models/User");
const mongoose = require("mongoose");

// ======================================
// Patient Dashboard Statistics
// ======================================
const getDashboardStats = async (req, res) => {
  try {
    const { patientId } = req.params;

    if (!patientId) {
      return res.status(400).json({
        success: false,
        message: "Patient ID is required.",
      });
    }

    const appointments = await Appointment.countDocuments({
      patient: patientId,
    });

    const doctors = await Doctor.countDocuments();

    const reports = await Prescription.countDocuments({
      patient: patientId,
    });

    return res.status(200).json({
      success: true,
      appointments,
      doctors,
      reports,
    });
  } catch (error) {
    console.error("Patient Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load patient dashboard statistics.",
    });
  }
};

// ======================================
// Doctor Dashboard Statistics
// ======================================
const getDoctorDashboardStats = async (req, res) => {
  try {
    // Get authenticated user ID from JWT
    const doctorId =
      req.user.id ||
      req.user._id ||
      req.user.userId;

    if (!doctorId || !mongoose.Types.ObjectId.isValid(doctorId)) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication. Please log in again.",
      });
    }

    // Verify the account and role directly in MongoDB
    const doctor = await User.findById(doctorId);

    if (!doctor || doctor.role !== "doctor") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Doctor account required.",
      });
    }

    // Count only this doctor's appointments
    const [total, pending, approved, rejected, cancelled] =
      await Promise.all([
        Appointment.countDocuments({
          doctor: doctorId,
        }),
        Appointment.countDocuments({
          doctor: doctorId,
          status: "Pending",
        }),
        Appointment.countDocuments({
          doctor: doctorId,
          status: "Approved",
        }),
        Appointment.countDocuments({
          doctor: doctorId,
          status: "Rejected",
        }),
        Appointment.countDocuments({
          doctor: doctorId,
          status: "Cancelled",
        }),
      ]);

    return res.status(200).json({
      success: true,
      total,
      pending,
      approved,
      rejected,
      cancelled,
    });
  } catch (error) {
    console.error("Doctor Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load doctor dashboard statistics.",
    });
  }
};

module.exports = {
  getDashboardStats,
  getDoctorDashboardStats,
};

