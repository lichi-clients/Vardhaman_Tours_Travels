
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Package from "../models/Package.js";

// ============================================
// CREATE BOOKING (Public)
// POST /api/bookings
// ============================================

export const createBooking = async (req, res) => {
  try {
    const {
      packageId,
      customerName,
      phone,
      email,
      travelDate,
      travelers,
      message,
    } = req.body;

    // Required field validation
    if (
      !packageId ||
      !customerName?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !travelDate ||
      travelers === undefined ||
      travelers === null ||
      travelers === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Validate package ID
    if (!mongoose.Types.ObjectId.isValid(packageId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid package ID.",
      });
    }

    // Validate travelers
    const travelerCount = Number(travelers);

    if (!Number.isInteger(travelerCount) || travelerCount < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of travelers must be at least 1.",
      });
    }

    // Validate phone number
    if (!/^\d{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    // Validate email
    const emailValue = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate travel date
    const selectedDate = new Date(travelDate);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate <= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid future travel date.",
      });
    }

    // Find selected package
    const selectedPackage = await Package.findOne({
      _id: packageId,
      isActive: { $ne: false },
    });

    if (!selectedPackage) {
      return res.status(404).json({
        success: false,
        message: "Selected package not found or unavailable.",
      });
    }

    // Generate unique booking code
    const bookingCode = `VT${Date.now()}${Math.floor(
      100 + Math.random() * 900
    )}`;

    // Save booking
    const booking = await Booking.create({
      bookingCode,
      packageId: selectedPackage._id,
      packageName: selectedPackage.title,
      packagePrice: Number(selectedPackage.price),
      packageDuration: selectedPackage.duration,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: emailValue,
      travelDate: selectedDate,
      travelers: travelerCount,
      message: message?.trim() || "",
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Booking request submitted successfully.",
      data: booking,
    });
  } catch (error) {
    console.error("Create Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit booking request.",
    });
  }
};


// ============================================
// GET ALL BOOKINGS (Admin)
// GET /api/bookings/admin/all
// ============================================

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("packageId", "title destination image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error("Get Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
    });
  }
};


// ============================================
// GET SINGLE BOOKING (Admin)
// GET /api/bookings/admin/:id
// ============================================

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await Booking.findById(id)
      .populate("packageId", "title destination image");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error("Get Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch booking details.",
    });
  }
};


// ============================================
// UPDATE BOOKING STATUS (Admin)
// PUT /api/bookings/admin/:id/status
// ============================================

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body;

    const allowedStatuses = ["Confirmed", "Rejected", "Cancelled"];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (booking.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending bookings can be updated.",
      });
    }

    booking.status = status;
    booking.adminNote = adminNote?.trim() || "";

    await booking.save();

    return res.status(200).json({
      success: true,
      message: `Booking ${status.toLowerCase()} successfully.`,
      data: booking,
    });
  } catch (error) {
    console.error("Update Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update booking status.",
    });
  }
};

// ============================================
// CHECK BOOKING STATUS (Public)
// GET /api/bookings/track/:bookingCode
// ============================================

export const getBookingStatus = async (req, res) => {
  try {
    const { bookingCode } = req.params;
    const { phone } = req.query;

    if (!bookingCode || !phone) {
      return res.status(400).json({
        success: false,
        message: "Booking ID and registered phone number are required.",
      });
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    const booking = await Booking.findOne({
      bookingCode: bookingCode.trim(),
      phone: phone.trim(),
    }).select(
      "bookingCode packageName packagePrice packageDuration customerName travelDate travelers status adminNote createdAt"
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "No booking found. Please check your Booking ID and phone number.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking details fetched successfully.",
      data: booking,
    });
  } catch (error) {
    console.error("Check Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to check booking status.",
    });
  }
};

// @desc    Check booking status using booking ID and phone
// @route   POST /api/bookings/check-status
// @access  Public

export const checkBookingStatus = async (req, res) => {
  try {
    const { bookingCode, phone } = req.body;

    if (!bookingCode?.trim() || !phone?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Booking ID and phone number are required.",
      });
    }

    const cleanPhone = phone.trim();
    const cleanBookingCode = bookingCode.trim().toUpperCase();

    if (!/^\d{10}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    const booking = await Booking.findOne({
      bookingCode: cleanBookingCode,
      phone: cleanPhone,
    }).select(
      "bookingCode packageName packagePrice packageDuration travelDate travelers status adminNote createdAt"
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "No booking found. Please check your Booking ID and phone number.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking details fetched successfully.",
      data: booking,
    });
  } catch (error) {
    console.error("Check Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to check booking status.",
    });
  }
};


