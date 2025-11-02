import express from "express";
import { uploadFile, getUserFiles, getAllFiles } from "../controller/fileController.js";
import { protect } from "../middleware/authMiddleware.js";
import multer from "multer";

const router = express.Router();

// Protected routes
// router.post("/", protect, upload.single("file"), uploadFile);

const upload = multer({ dest: "uploads/" });

router.post("/", protect, upload.single("file"), uploadFile);
router.get("/", protect, getUserFiles);

// Public routes (no auth needed)
router.get("/all", protect, getAllFiles);
   

export default router;
