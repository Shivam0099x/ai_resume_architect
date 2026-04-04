import { useState, useRef } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ charCount, setCharCount ] = useState(0)
    const resumeInputRef = useRef()
    const navigate = useNavigate()
    const [ selectedFile, setSelectedFile ] = useState(null) // New state
    
    

    const handleJobDescriptionChange = (e) => {
        const value = e.target.value
        setJobDescription(value)
        setCharCount(value.length)
    }

    const handleGenerateReport = async () => {
        // 1. Validation: Ensure both job description and profile data (file or text) exist
        if (!jobDescription) {
            alert("Please provide a job description.");
            return;
        }

        if (!selectedFile && !selfDescription) {
            alert("Please upload a resume or provide a self-description.");
            return;
        }

        // 2. Use 'selectedFile' from state instead of the ref
        try {
            const data = await generateReport({ 
                jobDescription, 
                selfDescription, 
                resumeFile: selectedFile // Use state here
            });

            if (data?._id) {
                navigate(`/interview/${data._id}`);
            }
        } catch (error) {
            console.error("Error generating report:", error);
        }
    }

    if (loading) {
        return (
            <main className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-pink-500 mx-auto mb-6"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-pink-500 rounded-full animate-ping"></div>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Analyzing Your Profile</h1>
                    <p className="text-purple-200">Creating your personalized interview strategy...</p>
                </div>
            </main>
        )
    }

    return (
        // Add id="main-content" to this div so the navbar can scroll to it
        <div id="main-content" className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center mb-4">
                        <div className="bg-linear-to-r from-pink-500 to-purple-500 p-0.5 rounded-full">
                            <div className="bg-slate-900 rounded-full p-3">
                                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Create Your Custom{' '}
                        <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                            Resume and Interview Plan
                        </span>
                    </h1>
                    <p className="text-lg text-purple-200 max-w-2xl mx-auto">
                        Let our AI analyze the job requirements and your unique profile to build a winning strategy tailored just for you.
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden mb-12">
                    <div className="flex flex-col lg:flex-row min-h-150">
                        {/* Left Panel - Job Description */}
                        <div className="flex-1 p-6 lg:p-8 relative">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-pink-500/10 rounded-lg">
                                        <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" strokeWidth="2" />
                                            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-semibold text-white">Target Job Description</h2>
                                    <span className="px-2 py-1 text-xs font-semibold text-pink-400 bg-pink-500/10 rounded-full border border-pink-500/20">
                                        Required
                                    </span>
                                </div>
                            </div>
                            <textarea
                                onChange={handleJobDescriptionChange}
                                className="w-full h-64 bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all resize-none"
                                placeholder="Paste the full job description here...&#10;e.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
                                maxLength={5000}
                            />
                            <div className="absolute bottom-8 right-8 text-sm text-slate-400">
                                {charCount} / 5000 chars
                            </div>
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden lg:block w-px bg-linear-to-b from-transparent via-slate-600 to-transparent"></div>

                        {/* Right Panel - Profile */}
                        <div className="flex-1 p-6 lg:p-8">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="p-2 bg-purple-500/10 rounded-lg">
                                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" />
                                        <circle cx="12" cy="7" r="4" strokeWidth="2" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-semibold text-white">Your Profile</h2>
                            </div>

                            {/* Upload Resume Section */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <label className="text-sm font-medium text-white">Upload Resume</label>
                                    {selectedFile && (
                                        <button 
                                            onClick={() => {
                                                setSelectedFile(null);
                                                if (resumeInputRef.current) resumeInputRef.current.value = ""; 
                                            }}
                                            className="text-xs text-pink-400 hover:text-pink-300 underline transition-colors"
                                        >
                                            Remove File
                                        </button>
                                    )}
                                </div>

                                {selectedFile ? (
                                    /* SUCCESS STATE - When file is selected */
                                    <div className="group border-2 border-dashed border-green-500/40 bg-green-500/5 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 transition-all">
                                        <div className="p-3 bg-green-500/20 rounded-full group-hover:scale-110 transition-transform">
                                            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-white font-semibold truncate max-w-[200px]">{selectedFile.name}</p>
                                            <p className="text-xs text-green-400/80 mt-1">Ready for AI analysis</p>
                                        </div>
                                    </div>
                                ) : (
                                    /* BEAUTIFIED UPLOAD STATE - The "Dropzone" */
                                    <div 
                                        onClick={() => resumeInputRef.current?.click()}
                                        className="relative group cursor-pointer border-2 border-dashed border-slate-600 hover:border-pink-500/50 bg-slate-900/30 hover:bg-slate-900/60 rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center gap-4"
                                    >
                                        <input
                                            type="file"
                                            ref={resumeInputRef}
                                            onChange={(e) => setSelectedFile(e.target.files[0])}
                                            className="hidden"
                                            accept=".pdf,.doc,.docx"
                                        />
                                        
                                        {/* Upload Icon with pulse effect */}
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-pink-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="relative p-4 bg-slate-800 rounded-xl border border-slate-700 group-hover:border-pink-500/50 transition-colors">
                                                <svg className="w-8 h-8 text-slate-400 group-hover:text-pink-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="text-center">
                                            <p className="text-sm font-medium text-white group-hover:text-pink-400 transition-colors">
                                                Click to upload <span className="text-slate-400 font-normal text-xs ml-1">or drag and drop</span>
                                            </p>
                                            <p className="text-[11px] text-slate-500 mt-1">
                                                PDF, DOCX (Max 5MB)
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* OR Divider */}
                            <div className="relative flex items-center my-6">
                                <div className="grow border-t border-slate-600"></div>
                                <span className="shrink mx-4 text-sm text-slate-400">OR</span>
                                <div className="grow border-t border-slate-600"></div>
                            </div>

                            {/* Quick Self-Description */}
                            <div className="mb-6">
                                <label htmlFor="selfDescription" className="block text-sm font-medium text-white mb-2">
                                    Quick Self-Description
                                </label>
                                <textarea
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    id="selfDescription"
                                    rows="4"
                                    className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                                    placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                                />
                            </div>

                            {/* Info Box */}
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                                <div className="flex gap-3">
                                    <svg className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                    <p className="text-sm text-blue-300">
                                        Both <strong className="text-white">Resume</strong> and <strong className="text-white">Self Description</strong> is required to generate a personalized plan.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className="border-t border-slate-700 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span>Analyse Resume</span>
                        </div>
                        <button
                            onClick={handleGenerateReport}
                            className="group relative px-8 py-3 bg-linear-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                </svg>
                                Analyse Resume
                            </span>
                            <div className="absolute inset-0 bg-linear-to-r from-pink-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                    </div>
                </div>

                {/* Recent Reports List */}
                {reports.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-6 text-center">
                            My Recent Interview Plans
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {reports.map(report => (
                                <div
                                    key={report._id}
                                    onClick={() => navigate(`/interview/${report._id}`)}
                                    className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 transform hover:scale-105"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-lg font-semibold text-white group-hover:text-pink-400 transition-colors">
                                            {report.title || 'Untitled Position'}
                                        </h3>
                                        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                            report.matchScore >= 80 
                                                ? 'bg-green-500/20 text-green-400 border border-green-500/20'
                                                : report.matchScore >= 60
                                                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                                                : 'bg-red-500/20 text-red-400 border border-red-500/20'
                                        }`}>
                                            Match {report.matchScore}%
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-400 mb-4">
                                        Generated on {new Date(report.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span>View Details</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Page Footer */}
                <footer className="border-t border-slate-800 pt-8 mt-8">
                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                            Terms of Service
                        </a>
                        <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                            Help Center
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    )
}

export default Home