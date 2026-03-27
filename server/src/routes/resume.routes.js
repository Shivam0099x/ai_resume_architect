import express from "express";
import multer from "multer";
import { uploadAndAnalyze } from "../controllers/resume.controller.js";
import { protectRoute } from "../middlewares/protectRoute.js";

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

router.post("/upload-analyze", protectRoute, upload.single("resume"), uploadAndAnalyze);

export default router;