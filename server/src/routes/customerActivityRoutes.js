import express from "express";
import { getCustomerActivity } from "../controllers/customerActivityController.js";

const router = express.Router();

router.get("/", getCustomerActivity);

export default router;
