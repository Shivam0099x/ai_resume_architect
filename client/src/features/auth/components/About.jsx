const About = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-white text-center mb-8">About CareerForge</h1>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                    <p className="text-purple-200 text-lg mb-4">
                        CareerForge is revolutionizing interview preparation with cutting-edge AI technology.
                    </p>
                    <p className="text-slate-300">
                        Our mission is to help professionals ace their interviews and land their dream jobs.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;