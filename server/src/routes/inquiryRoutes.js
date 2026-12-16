
import express from "express";

import {
  createInquiry,
  getAllInquiries,
   updateInquiryStatus,
} from "../controllers/inquiryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit inquiry
router.post("/", createInquiry);

// Get all inquiries
router.get("/", protect, getAllInquiries);
router.put("/:id", protect, updateInquiryStatus);

export default router;
