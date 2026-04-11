import { useRef, useState } from 'react'
import html2pdf from 'html2pdf.js'

const ModernTemplate = ({ data, interviewId }) => {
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
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        logging: false,
      },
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
    // Outer wrapper uses oklch (fine, not rendered in PDF)
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      
      {/* PDF CONTENT - Using Hex Colors to avoid oklch error */}
      <div 
        ref={resumeRef}
        className="w-full max-w-5xl bg-white shadow-2xl rounded-xl overflow-hidden grid grid-cols-3"
      >
        {/* Sidebar with solid hex fallback */}
        <div className="bg-[#4f46e5] text-white p-6" style={{ background: 'linear-gradient(to bottom, #4f46e5, #9333ea)' }}>
          <h1 className="text-2xl font-bold">
            {data?.personalInfo?.name}
          </h1>

          <p className="text-sm mt-2 opacity-90">
            {data?.personalInfo?.email}
          </p>
          <p className="text-sm opacity-90">
            {data?.personalInfo?.phone}
          </p>

          {/* Skills */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data?.skills?.map((skill, i) => (
                <span
                  key={i}
                  className="bg-white text-[#4f46e5] px-2 py-1 text-xs rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-2 p-6">

          {/* Summary */}
          <section>
            <h2 className="text-xl font-semibold border-b pb-2 text-[#4f46e5]">
              Profile
            </h2>
            <p className="mt-2 text-[#374151] text-sm leading-relaxed">
              {data?.summary}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-6">
            <h2 className="text-xl font-semibold border-b pb-2 text-[#4f46e5]">
              Experience
            </h2>

            {data?.experience?.map((exp, i) => (
              <div key={i} className="mt-4">
                <h3 className="font-semibold text-[#1f2937]">
                  {exp.role}
                </h3>
                <p className="text-sm text-[#6b7280]">
                  {exp.company} • {exp.duration}
                </p>

                <ul className="list-disc ml-5 mt-2 text-sm text-[#374151]">
                  {exp.points?.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

        </div>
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

export default ModernTemplate