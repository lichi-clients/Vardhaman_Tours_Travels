
import express from "express";

import {
  createPackage,
  getAllPackages,
  getSinglePackage,
  getAdminPackages,
  updatePackage,
  deletePackage,
} from "../controllers/packageController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllPackages);
router.get("/:id", getSinglePackage);

// Admin routes
router.get("/admin/all", protect, getAdminPackages);
router.post("/", protect, createPackage);
router.put("/:id", protect, updatePackage);
router.delete("/:id", protect, deletePackage);

export default router;
