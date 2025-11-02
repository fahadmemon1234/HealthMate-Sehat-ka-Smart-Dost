import fs from "fs";
import AiInsight from "../models/AiInsight.js";
import File from "../models/File.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ---- analyzeFile ----
export const analyzeFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const userId = req.user.id;

    // 1️⃣ Find the uploaded file
    const file = await File.findOne({ _id: fileId, userId });
    if (!file) return res.status(404).json({ message: "File not found" });

    // 2️⃣ Create Gemini model instance
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // 3️⃣ Prompt for Gemini
    const prompt = `
      You are a medical assistant AI.
      Read this lab report and produce a short structured summary:
      1. English summary (3–5 sentences)
      2. Roman Urdu translation
      3. List any abnormal test values with normal range and status
      4. Suggest 3 questions the patient should ask their doctor
      5. Recommend a few foods to eat, avoid, and 2–3 home remedies.
      Return JSON with keys:
      summary_en, summary_roman_ur, highlights[], questionsForDoctor[], recommendations{}
      Include disclaimer: "AI-generated, not medical advice."
    `;

    // 4️⃣ Send file to Gemini (PDF/Image via URL)
    const result = await model.generateContent([
      { text: prompt },
      { fileData: { mimeType: "application/pdf", fileUri: file.storageUrl } },
    ]);

    // 5️⃣ Parse the AI response
    const text = result.response.text();
    let parsed = {};
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      parsed = {
        summary_en: text,
        summary_roman_ur: "AI summary parsing failed",
      };
    }

    // 6️⃣ Save to MongoDB
    const ai = await AiInsight.create({
      fileId,
      userId,
      summary_en: parsed.summary_en || "AI summary not found",
      summary_roman_ur: parsed.summary_roman_ur || "",
      highlights: parsed.highlights || [],
      questionsForDoctor: parsed.questionsForDoctor || [],
      recommendations: parsed.recommendations || {},
      geminiResponseRaw: parsed,
    });

    res.status(201).json(ai);
  } catch (error) {
    console.error("AI analysis error:", error.message);
    res.status(500).json({
      message: "AI analysis failed",
      error: error.message,
    });
  }
};

// ---- getInsightByFile ----
export const getInsightByFile = async (req, res) => {
  try {
    const data = await AiInsight.findOne({
      fileId: req.params.fileId,
      userId: req.user.id,
    });

    if (!data)
      return res.status(404).json({ message: "AI summary not found yet" });

    res.json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch AI summary", error: error.message });
  }
};
