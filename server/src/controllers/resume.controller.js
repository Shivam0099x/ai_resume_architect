import Resume from "../models/resume.model.js";
import { extractKeywords } from "../services/ai.service.js";
import { calculateATSScore } from "../utils/atsScore.js";
import pdf from "pdf-parse"; 
import fs from "fs";

export const uploadAndAnalyze = async (req, res) => {
    try {
        const { jdKeywords } = req.body; 
        
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No resume file uploaded" });
        }

        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdf(dataBuffer);
        const resumeText = pdfData.text; 

        const resumeKeywords = await extractKeywords(resumeText);

        const parsedJdKeywords = typeof jdKeywords === 'string' 
            ? JSON.parse(jdKeywords || "[]") 
            : jdKeywords;
            
        const analysis = calculateATSScore(resumeKeywords, parsedJdKeywords);

        const resume = await Resume.create({
            user: req.user?._id, 
            title: req.file.originalname,
            keywords: resumeKeywords,
            atsScore: analysis.score
        });

        fs.unlinkSync(req.file.path);

        res.status(200).json({
            success: true,
            resumeId: resume._id,
            atsScore: analysis.score,
            matchedKeywords: analysis.matched,
            missingKeywords: analysis.missing,
            extractedResumeKeywords: resumeKeywords
        });

    } catch (error) {
        console.error("ATS Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};