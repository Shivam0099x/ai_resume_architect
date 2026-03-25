import { extractKeywords } from "../services/ai.service.js";

export const analyzeJD = async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ message: "Job description is required" });
    }

    const keywords = await extractKeywords(jobDescription);

    res.status(200).json({message: "JD analyzed successfully", keywords });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};