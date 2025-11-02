import Vital from "../models/Vital.js";

export const addVital = async (req, res) => {
  try {
    const { type, value, notes, dateRecorded } = req.body;
    const vital = await Vital.create({
      userId: req.user.id,
      type,
      value,
      notes,
      dateRecorded,
    });
    res.status(201).json(vital);
  } catch (error) {
    res.status(500).json({ message: "Add vital failed", error: error.message });
  }
};

export const getVitals = async (req, res) => {
  const vitals = await Vital.find({ userId: req.user.id }).sort({ dateRecorded: -1 });
  res.json(vitals);
};
