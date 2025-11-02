import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import vitalRoutes from "./routes/vitalRoutes.js";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/vitals", vitalRoutes);

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

mongoose.connect(dotenv.config().parsed.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("Connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
