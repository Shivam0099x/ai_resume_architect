import { useNavigate } from 'react-router';

const LandingPage = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: "📄",
            title: "AI-Powered Analysis",
            description: "Our advanced AI analyzes your resume against job descriptions to identify gaps and opportunities."
        },
        {
            icon: "🎯",
            title: "Personalized Interview Plan",
            description: "Get a tailored interview preparation strategy based on your unique profile and target role."
        },
        {
            icon: "💡",
            title: "Smart Recommendations",
            description: "Receive actionable insights and suggestions to improve your chances of success."
        },
        {
            icon: "📊",
            title: "Match Score Analysis",
            description: "See exactly how well your profile matches the job requirements with detailed scoring."
        }
    ];

    const stats = [
        { value: "95%", label: "Success Rate" },
        { value: "10K+", label: "Active Users" },
        { value: "500+", label: "Companies" },
        { value: "4.9", label: "User Rating" }
    ];

    const handleGetStarted = () => {
        const element = document.getElementById('main-content');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center justify-center mb-6">
                        <div className="bg-linear-to-r from-pink-500 to-purple-500 p-0.5 rounded-full">
                            <div className="bg-slate-900 rounded-full p-3">
                                <svg className="w-10 h-10 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        Master Your Next{' '}
                        <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                            Interview
                        </span>
                    </h1>
                    <p className="text-xl text-purple-200 mb-8 max-w-3xl mx-auto">
                        Transform your interview preparation with AI-powered insights. 
                        Get personalized strategies, practice questions, and real-time feedback to land your dream job.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleGetStarted}
                            className="px-8 py-3 bg-linear-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
                        >
                            Get Started Free
                        </button>
                        <button
                            onClick={() => navigate('/pricing')}
                            className="px-8 py-3 border-2 border-pink-500/50 rounded-xl text-white font-semibold hover:bg-pink-500/10 transition-all duration-300"
                        >
                            View Pricing
                        </button>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-transparent bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-purple-200 text-sm md:text-base">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Why Choose CareerForge?
                        </h2>
                        <p className="text-lg text-purple-200 max-w-2xl mx-auto">
                            Everything you need to ace your interviews and advance your career
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 transform hover:scale-105"
                            >
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-pink-400 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 px-4 bg-slate-800/30">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                About{' '}
                                <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                                    CareerForge
                                </span>
                            </h2>
                            <p className="text-purple-200 text-lg mb-4">
                                CareerForge is revolutionizing interview preparation with cutting-edge AI technology. 
                                We understand that every interview is unique, and so is every candidate.
                            </p>
                            <p className="text-slate-300 mb-6">
                                Our platform combines advanced natural language processing with industry expertise 
                                to provide you with personalized insights, practice questions, and actionable feedback. 
                                Whether you're a fresh graduate or an experienced professional, CareerForge helps 
                                you present your best self to potential employers.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span className="text-sm text-slate-300">AI-Powered Insights</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span className="text-sm text-slate-300">Real-time Feedback</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                                    <span className="text-sm text-slate-300">Personalized Plans</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-linear-to-r from-pink-500 to-purple-500 p-0.5 rounded-2xl">
                                <div className="bg-slate-900 rounded-2xl p-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
                                                <svg className="w-6 h-6 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 className="text-white font-semibold">Smart Analysis</h4>
                                                <p className="text-slate-400 text-sm">Match score & gap analysis</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                                                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 className="text-white font-semibold">Custom Questions</h4>
                                                <p className="text-slate-400 text-sm">Role-specific practice</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center">
                                                <svg className="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h4 className="text-white font-semibold">Instant Feedback</h4>
                                                <p className="text-slate-400 text-sm">Improve your responses</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-linear-to-r from-pink-500/10 to-purple-500/10 rounded-2xl p-8 md:p-12 border border-pink-500/20">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Ace Your Next Interview?
                        </h2>
                        <p className="text-lg text-purple-200 mb-8">
                            Join thousands of successful candidates who landed their dream jobs with CareerForge.
                        </p>
                        <button
                            onClick={handleGetStarted}
                            className="px-8 py-3 bg-linear-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 transform hover:scale-105"
                        >
                            Start Your Journey Today
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;