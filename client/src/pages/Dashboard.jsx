import React, { useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!file || !jobDescription) {
      alert("Please upload a resume and paste a job description.");
      return;
    }

    setLoading(true);
    setResult(null); 

    try {
      const aiRes = await api.post("/ai/analyze-jd", { jobDescription });
      const jdKeywords = aiRes.data.keywords;

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jdKeywords", JSON.stringify(jdKeywords));

      const response = await api.post("/resume/upload-analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(response.data);
    } catch (error) {
      console.error("Analysis Error:", error);
      alert(error.response?.data?.message || "Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Resume AI Analyzer</h1>
        <p className="text-gray-500 mb-8">Optimize your resume for Applicant Tracking Systems (ATS).</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                1. Upload Resume
              </label>
              <div className="border-2 border-dashed border-gray-300 p-6 rounded-xl text-center hover:border-purple-400 transition-colors">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer text-purple-600 font-medium">
                  {file ? file.name : "Click to upload PDF or Doc"}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                2. Paste Job Description
              </label>
              <textarea
                rows="8"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                placeholder="Paste the requirements here..."
              ></textarea>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
                loading ? "bg-gray-400" : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02]"
              }`}
            >
              {loading ? "Processing with AI..." : "Check ATS Match"}
            </button>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Analysis Result</h2>
            
            {result ? (
              <div className="animate-in fade-in duration-500">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-gray-600 font-medium">Match Score</span>
                  <div className={`text-4xl font-black ${result.atsScore > 70 ? 'text-green-500' : 'text-orange-500'}`}>
                    {result.atsScore}%
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-bold text-green-600 mb-2">Matched Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {result.matchedKeywords.map((k, i) => (
                        <span key={i} className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full border border-green-200">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider font-bold text-red-600 mb-2">Missing Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {result.missingKeywords.map((k, i) => (
                        <span key={i} className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full border border-red-200">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 py-3 border-2 border-purple-600 text-purple-600 font-bold rounded-xl hover:bg-purple-50 transition-colors">
                  AI Rewrite Resume
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
                  📊
                </div>
                <p>Enter details to see your score analysis</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;