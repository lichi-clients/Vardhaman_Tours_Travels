
import express from "express";

import {
  createInquiry,
  getAllInquiries,
   updateInquiryStatus,
} from "../controllers/inquiryController.js";

const router = express.Router();

// Submit inquiry
router.post("/", createInquiry);

// Get all inquiries
router.get("/", getAllInquiries);
router.put("/:id", updateInquiryStatus);

export default router;
