
import express from "express";

import {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  getBookingStatus,
   checkBookingStatus,
} from "../controllers/bookingController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ============================================
// PUBLIC ROUTES
// ============================================

// Create Booking
router.post("/", createBooking);

router.get("/track/:bookingCode", getBookingStatus);
router.post("/check-status", checkBookingStatus);
// ============================================
// ADMIN PROTECTED ROUTES
// ============================================

// Get All Bookings
router.get("/admin/all", protect, getAllBookings);

// Get Single Booking
router.get("/admin/:id", protect, getBookingById);

// Confirm / Reject / Cancel Booking
router.put("/admin/:id/status", protect, updateBookingStatus);

export default router;
