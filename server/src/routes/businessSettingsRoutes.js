
import express from "express";

import {
  getBusinessSettings,
  updateBusinessSettings,
} from "../controllers/businessSettingsController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route - Website can fetch settings
router.get("/", getBusinessSettings);

// Protected route - Only admin can update settings
router.put("/", protect, updateBusinessSettings);

export default router;
