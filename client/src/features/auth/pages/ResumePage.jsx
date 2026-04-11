import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { useInterview } from "../../interview/hooks/useInterview"
import ResumeTemplate from "../components/ResumeTemplate"
import ModernTemplate from "../components/ModernTemplate"

const ResumePage = () => {
  const { interviewId } = useParams()
  const { report, getReportById, loading } = useInterview()

  const [selectedTemplate, setSelectedTemplate] = useState(null)

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId)
    }
  }, [interviewId])

  if (loading || !report) {
    return <p className="text-white text-center mt-10">Loading Resume...</p>
  }

  // 👉 SHOW TEMPLATE PICKER FIRST
  if (!selectedTemplate) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl font-bold mb-6">Choose Your Template</h1>

        <div className="flex gap-6">

          {/* CLASSIC TEMPLATE PREVIEW */}
          <div
            onClick={() => setSelectedTemplate("classic")}
            className="cursor-pointer bg-white text-black p-4 rounded-lg shadow-lg w-60 hover:scale-105 transition"
          >
            <h2 className="font-bold text-center mb-2">Classic</h2>

            {/* Mini Preview */}
            <div className="text-xs">
              <p className="font-semibold">John Doe</p>
              <p>Email | Phone</p>
              <hr className="my-1" />
              <p className="font-semibold">Summary</p>
              <p>Short summary...</p>
            </div>
          </div>

          {/* MODERN TEMPLATE PREVIEW */}
          <div
            onClick={() => setSelectedTemplate("modern")}
            className="cursor-pointer bg-white text-black rounded-lg shadow-lg w-60 overflow-hidden hover:scale-105 transition"
          >
            <h2 className="font-bold text-center mt-2">Modern</h2>

            {/* Mini Preview */}
            <div className="flex text-xs mt-2">
              <div className="bg-indigo-500 text-white p-2 w-1/3">
                <p className="font-semibold">John</p>
                <p>Skills</p>
              </div>
              <div className="p-2 w-2/3">
                <p className="font-semibold">Experience</p>
                <p>Details...</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    )
  }

  // 👉 AFTER SELECTING TEMPLATE → RENDER IT
  return selectedTemplate === "modern" ? (
    <ModernTemplate data={report?.structuredData}  />
  ) : (
    <ResumeTemplate data={report?.structuredData}  />
  )
}

export default ResumePage