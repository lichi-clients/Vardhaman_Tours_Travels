
import express from "express";

import {
  getAllServices,
  getAdminServices,
  getSingleService,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAllServices);
router.get("/admin/all", protect, getAdminServices);
router.get("/:id", getSingleService);

// Admin Protected Routes
router.post("/", protect, createService);
router.put("/:id", protect, updateService);
router.delete("/:id", protect, deleteService);

export default router;
