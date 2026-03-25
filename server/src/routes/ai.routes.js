import express from "express";
import { analyzeJD } from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/analyze-jd", analyzeJD);

export default router;