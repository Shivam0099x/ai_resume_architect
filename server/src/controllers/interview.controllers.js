import InterviewReport from "../models/interviewReport.model.js";
const pdfParse = await import('pdf-parse');
import { generateInterviewReport} from '../services/ai.service.js'
import { generateResumePdf } from "../services/ai.service.js";
import { parseResumeToJson } from "../services/ai.service.js";


export const generateInterViewReportController= async(req, res)=> {

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const structuredData = await parseResumeToJson({
    resumeText: resumeContent.text
    });

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await InterviewReport.create({
        user: req.user.id,
        resume: resumeContent.text,
        structuredData,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })


    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport,
        structuredData: structuredData
    })

}


export const getInterviewReportByIdController= async(req, res)=> {

    const { interviewId } = req.params

    const interviewReport = await InterviewReport.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


export const getAllInterviewReportsController= async(req, res)=> {
    const interviewReports = await InterviewReport.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

export const generateResumePdfController= async(req, res)=>  {
    const { interviewReportId } = req.params

    const interviewReport = await InterviewReport.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}







