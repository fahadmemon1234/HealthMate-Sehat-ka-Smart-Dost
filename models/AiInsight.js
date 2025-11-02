import mongoose from "mongoose";

const aiInsightSchema = new mongoose.Schema({
  fileId: { type: mongoose.Schema.Types.ObjectId, ref: "File", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  summary_en: String,
  summary_roman_ur: String,
  highlights: [
    { name: String, value: String, normalRange: String, status: String }
  ],
  questionsForDoctor: [String],
  recommendations: {
    foodsToAvoid: [String],
    foodsToEat: [String],
    homeRemedies: [String],
  },
  geminiResponseRaw: Object,
}, { timestamps: true });

export default mongoose.model("AiInsight", aiInsightSchema);
