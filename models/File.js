import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  filename: String,
  storageUrl: String,
  fileType: { type: String, enum: ["pdf", "image", "scan"], default: "pdf" },
  dateOfReport: Date,
  metadata: {
    labName: String,
    patientName: String,
    testType: String,
  },
}, { timestamps: true });

export default mongoose.model("File", fileSchema);
