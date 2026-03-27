const ResumeTemplate = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-white text-center mb-12">Resume Templates</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Add template cards here */}
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                        <h2 className="text-2xl font-bold text-white mb-4">Professional Template</h2>
                        <p className="text-purple-200">Coming soon...</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeTemplate;