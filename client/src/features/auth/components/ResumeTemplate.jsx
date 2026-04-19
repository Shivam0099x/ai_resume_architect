import { useRef, useState } from 'react'
import html2pdf from 'html2pdf.js'

const ResumeTemplate = ({ data, interviewId }) => {
  const resumeRef = useRef(null)
  const [isDownloading, setIsDownloading] = useState(false)

  if (!data) return <p>No Data</p>

  const handleDownload = () => {
    if (!resumeRef.current || isDownloading) return

    setIsDownloading(true)
    const element = resumeRef.current
    
    const opt = {
      margin: 0.5,
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, logging: false },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    }

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => setIsDownloading(false))
      .catch((err) => {
        console.error("PDF generation failed", err)
        setIsDownloading(false)
      })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      
      {/* PDF CONTENT - Using Hex Colors */}
      <div 
        ref={resumeRef}
        className="bg-white text-black p-8 max-w-3xl w-full shadow-lg rounded-lg"
      >
        {/* Header */}
        <div className="border-b pb-4">
          <h1 className="text-3xl font-bold">
            {data?.personalInfo?.name}
          </h1>
          <p className="text-sm text-[#4b5563]">
            {data?.personalInfo?.email} | {data?.personalInfo?.phone}
          </p>
        </div>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="text-lg font-semibold border-b">Summary</h2>
          <p className="mt-2 text-sm">{data?.summary}</p>
        </section>

        {/* Skills */}
        <section className="mt-4">
          <h2 className="text-lg font-semibold border-b">Skills</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {data?.skills?.map((skill, i) => (
              <span key={i} className="bg-[#e5e7eb] px-2 py-1 text-xs rounded">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-4">
          <h2 className="text-lg font-semibold border-b">Experience</h2>

          {data?.experience?.map((exp, i) => (
            <div key={i} className="mt-3">
              <h3 className="font-semibold">
                {exp.role} @ {exp.company}
              </h3>
              <p className="text-xs text-[#6b7280]">{exp.duration}</p>

              <ul className="list-disc ml-5 mt-2 text-sm">
                {exp.points?.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className={`mt-8 mb-6 px-6 py-3 rounded-lg shadow-lg transition-all duration-200 font-semibold text-white ${
          isDownloading 
            ? 'bg-[#818cf8] cursor-not-allowed' 
            : 'bg-[#4f46e5] hover:bg-[#4338ca]'
        }`}
      >
        {isDownloading ? 'Generating PDF...' : 'Download PDF'}
      </button>
    </div>
  )
}

export default ResumeTemplate