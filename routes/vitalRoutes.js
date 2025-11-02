import express from "express";
import { addVital, getVitals } from "../controller/vitalController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected routes
router.post("/", protect, addVital);
router.get("/", protect, getVitals);

export default router;
