import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["bp", "sugar", "weight", "custom"], required: true },
  value: String,
  notes: String,
  dateRecorded: { type: Date, required: true },
}, { timestamps: true });

export default mongoose.model("Vital", vitalSchema);
