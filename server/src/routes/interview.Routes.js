import {Router} from 'express'
import { authUser } from '../middlewares/auth.middleware.js'
import { upload } from '../middlewares/file.middleware.js'
import { generateInterViewReportController, getInterviewReportByIdController,getAllInterviewReportsController, generateResumePdfController } from '../controllers/interview.controllers.js'

const router = new Router()

router.post('/',authUser,upload.single("resume"),generateInterViewReportController)

router.get("/report/:interviewId", authUser, getInterviewReportByIdController)

router.get("/",authUser, getAllInterviewReportsController)

router.post("/resume/pdf/:interviewReportId",authUser, generateResumePdfController)



export default router