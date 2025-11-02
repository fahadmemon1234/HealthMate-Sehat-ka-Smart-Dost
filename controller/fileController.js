import multer from "multer";
import File from "../models/File.js";
import path from "path";
import fs from "fs";

// Ensure uploads folder exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

// File filter (optional)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only PDF and image files are allowed"));
};

// Multer upload instance
export const upload = multer({ storage, fileFilter });

// Upload controller
export const uploadFile = async (req, res) => {
  try {
    const { labName, patientName, testType, dateOfReport } = req.body;

    console.log(req.body.labName);

    if (!req.file)
      return res.status(400).json({ message: "No file uploaded." });
    if (!labName || !patientName || !testType || !dateOfReport) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Parse date
    const reportDate = new Date(dateOfReport);
    if (isNaN(reportDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format." });
    }

    // Create file document
    const file = await File.create({
      userId: req.user.id, // make sure `protect` middleware sets req.user
      filename: req.file.originalname,
      storageUrl: `/uploads/${req.file.filename}`,
      fileType: req.file.mimetype.startsWith("image") ? "image" : "pdf",
      dateOfReport: reportDate,
      metadata: { labName, patientName, testType },
    });

    res.status(201).json({ message: "File uploaded successfully", file });
  } catch (error) {
    console.error("Upload Error:", error);
    res
      .status(500)
      .json({ message: "File upload failed", error: error.message });
  }
};

export const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: "Get files failed", error: error.message });
  }
};

export const getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: "Get files failed", error: error.message });
  }
};
