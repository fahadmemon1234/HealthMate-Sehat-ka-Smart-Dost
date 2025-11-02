import express from "express";
import { analyzeFile, getInsightByFile } from "../controller/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected routes
router.post("/analyze/:fileId", protect, analyzeFile);
router.get("/insights/:fileId", protect, getInsightByFile);

export default router;
