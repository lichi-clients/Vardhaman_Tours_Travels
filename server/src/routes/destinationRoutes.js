
import express from "express";

import {
  getDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
} from "../controllers/destinationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getDestinations);
router.get("/:id", getDestinationById);

// Admin protected routes
router.post("/", protect, createDestination);
router.put("/:id", protect, updateDestination);
router.delete("/:id", protect, deleteDestination);

export default router;
