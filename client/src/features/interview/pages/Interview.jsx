import { useState, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useParams } from 'react-router'

const NAV_ITEMS = [
    { 
        id: 'technical', 
        label: 'Technical Questions', 
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="16 18 22 12 16 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="8 6 2 12 8 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ) 
    },
    { 
        id: 'behavioral', 
        label: 'Behavioral Questions', 
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ) 
    },
    { 
        id: 'roadmap', 
        label: 'Road Map', 
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polygon points="3 11 22 2 13 21 11 13 3 11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ) 
    },
]

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    
    return (
        <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-pink-500/50 transition-all duration-300">
            <div 
                className="flex items-start gap-3 p-4 cursor-pointer"
                onClick={() => setOpen(o => !o)}
            >
                <span className="shrink-0 px-2 py-0.5 text-xs font-bold text-pink-400 bg-pink-500/10 border border-pink-500/20 rounded">
                    Q{index + 1}
                </span>
                <p className="flex-1 text-sm font-medium text-white leading-relaxed">
                    {item.question}
                </p>
                <span className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180 text-pink-400' : ''}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <polyline points="6 9 12 15 18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
            
            {open && (
                <div className="border-t border-slate-700 p-4 space-y-3">
                    <div className="space-y-2">
                        <span className="inline-block px-2 py-1 text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded">
                            Intention
                        </span>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            {item.intention}
                        </p>
                    </div>
                    <div className="space-y-2">
                        <span className="inline-block px-2 py-1 text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 rounded">
                            Model Answer
                        </span>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            {item.answer}
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="relative pl-8 pb-6 last:pb-0 group">
        {/* Timeline line */}
        <div className="absolute left-2 top-0 bottom-0 w-px bg-linear-to-b from-pink-500 via-pink-500/50 to-transparent"></div>
        
        {/* Timeline dot */}
        <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-pink-500 group-hover:scale-125 transition-transform"></div>
        
        <div className="space-y-2">
            <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-bold text-pink-400 bg-pink-500/10 border border-pink-500/20 rounded">
                    Day {day.day}
                </span>
                <h3 className="text-base font-semibold text-white">
                    {day.focus}
                </h3>
            </div>
            <ul className="space-y-2">
                {day.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-2">
                        <span className="shrink-0 w-1 h-1 rounded-full bg-slate-400 mt-2"></span>
                        <span className="text-sm text-slate-300 leading-relaxed">
                            {task}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [interviewId])

    if (loading || !report) {
        return (
            <main className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-pink-500 mx-auto mb-6"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-pink-500 rounded-full animate-ping"></div>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Loading Interview Plan</h1>
                    <p className="text-purple-200">Preparing your personalized strategy...</p>
                </div>
            </main>
        )
    }

    const scoreColor = 
        report.matchScore >= 80 ? 'border-green-500 text-green-400' :
        report.matchScore >= 60 ? 'border-yellow-500 text-yellow-400' : 
        'border-red-500 text-red-400'

    const scoreRingColor = 
        report.matchScore >= 80 ? 'border-green-500' :
        report.matchScore >= 60 ? 'border-yellow-500' : 
        'border-red-500'

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto p-4 sm:p-6">
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
                    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-3rem)]">
                        {/* ── Left Nav ── */}
                        <nav className="lg:w-64 shrink-0 p-6 border-b lg:border-b-0 lg:border-r border-slate-700">
                            <div className="flex flex-col h-full">
                                <div className="space-y-1 mb-8">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                                        Sections
                                    </p>
                                    {NAV_ITEMS.map(item => (
                                        <button
                                            key={item.id}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                activeNav === item.id 
                                                    ? 'bg-pink-500/10 text-pink-400 border border-pink-500/20' 
                                                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                                            }`}
                                            onClick={() => setActiveNav(item.id)}
                                        >
                                            <span className="shrink-0">{item.icon}</span>
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                                
                                <div className="mt-auto flex flex-col gap-2">
                                    <button
                                        onClick={() => { getResumePdf(interviewId) }}
                                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-linear-to-r from-pink-500 to-purple-500 rounded-lg text-white text-sm font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
                                    >
                                        <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z" />
                                        </svg>
                                        Download Resume
                                    </button>
                                    <button
                                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-linear-to-r from-blue-500 to-cyan-500 rounded-lg text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
                                    >
                                        <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20 6.5L20 17.5C20 18.6 19.1 19.5 18 19.5L6 19.5C4.9 19.5 4 18.6 4 17.5L4 6.5C4 5.4 4.9 4.5 6 4.5L18 4.5C19.1 4.5 20 5.4 20 6.5ZM12 13.5L17 8.5L15.6 7.1L12 10.7L8.4 7.1L7 8.5L12 13.5Z" />
                                        </svg>
                                        Download CoverLetter
                                    </button>
                                </div>
                            </div>
                        </nav>

                        {/* ── Center Content ── */}
                        <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-h-[calc(100vh-3rem)] custom-scrollbar">
                            {activeNav === 'technical' && (
                                <section>
                                    <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-slate-700">
                                        <h2 className="text-xl font-bold text-white">Technical Questions</h2>
                                        <span className="px-2 py-1 text-xs font-semibold text-pink-400 bg-pink-500/10 rounded-full border border-pink-500/20">
                                            {report.technicalQuestions.length} questions
                                        </span>
                                    </div>
                                    <div className="space-y-3">
                                        {report.technicalQuestions.map((q, i) => (
                                            <QuestionCard key={i} item={q} index={i} />
                                        ))}
                                    </div>
                                </section>
                            )}

                            {activeNav === 'behavioral' && (
                                <section>
                                    <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-slate-700">
                                        <h2 className="text-xl font-bold text-white">Behavioral Questions</h2>
                                        <span className="px-2 py-1 text-xs font-semibold text-pink-400 bg-pink-500/10 rounded-full border border-pink-500/20">
                                            {report.behavioralQuestions.length} questions
                                        </span>
                                    </div>
                                    <div className="space-y-3">
                                        {report.behavioralQuestions.map((q, i) => (
                                            <QuestionCard key={i} item={q} index={i} />
                                        ))}
                                    </div>
                                </section>
                            )}

                            {activeNav === 'roadmap' && (
                                <section>
                                    <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-slate-700">
                                        <h2 className="text-xl font-bold text-white">Preparation Road Map</h2>
                                        <span className="px-2 py-1 text-xs font-semibold text-pink-400 bg-pink-500/10 rounded-full border border-pink-500/20">
                                            {report.preparationPlan.length}-day plan
                                        </span>
                                    </div>
                                    <div className="relative">
                                        {report.preparationPlan.map((day, idx) => (
                                            <RoadMapDay key={day.day} day={day} />
                                        ))}
                                    </div>
                                </section>
                            )}
                        </main>

                        {/* ── Right Sidebar ── */}
                        <aside className="lg:w-72 shrink-0 p-6 border-t lg:border-t-0 lg:border-l border-slate-700">
                            <div className="space-y-6">
                                {/* Match Score */}
                                <div className="text-center">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                                        ATS Score
                                    </p>
                                    <div className={`relative inline-flex items-center justify-center w-32 h-32 rounded-full border-4 ${scoreRingColor} bg-slate-800/50 backdrop-blur-sm mb-3`}>
                                        <div className="text-center">
                                            <span className="text-3xl font-bold text-white">{report.matchScore}</span>
                                            <span className="text-sm text-slate-400">%</span>
                                        </div>
                                    </div>
                                    <p className={`text-sm font-medium ${report.matchScore >= 80 ? 'text-green-400' : report.matchScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                                        {report.matchScore >= 80 ? 'Excellent Match! 🎯' : 
                                         report.matchScore >= 60 ? 'Good Potential 💪' : 
                                         'Needs Preparation 📚'}
                                    </p>
                                </div>

                                <div className="h-px bg-linear-to-r from-transparent via-slate-600 to-transparent"></div>

                                {/* Skill Gaps */}
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                                        Skill Gaps
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {report.skillGaps.map((gap, i) => (
                                            <span 
                                                key={i} 
                                                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                                                    gap.severity === 'high' 
                                                        ? 'text-red-400 bg-red-500/10 border-red-500/20'
                                                        : gap.severity === 'medium'
                                                        ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
                                                        : 'text-green-400 bg-green-500/10 border-green-500/20'
                                                }`}
                                            >
                                                {gap.skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="pt-4">
                                    <div className="bg-slate-900/50 rounded-lg p-4 space-y-3">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Technical Questions</span>
                                            <span className="text-white font-semibold">{report.technicalQuestions.length}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Behavioral Questions</span>
                                            <span className="text-white font-semibold">{report.behavioralQuestions.length}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Preparation Days</span>
                                            <span className="text-white font-semibold">{report.preparationPlan.length}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Skill Gaps</span>
                                            <span className="text-white font-semibold">{report.skillGaps.length}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Interview