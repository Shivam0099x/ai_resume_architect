import React from "react";
import { useNavigate } from "react-router-dom";

const Features = () => {
  const navigate=useNavigate()
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Powerful Features
          </h2>
          <p className="text-gray-600 mt-4">
            Everything you need to create an ATS-optimized resume.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition" onClick={()=>navigate('/jdanalyzer')}>
            <h3 className="text-xl font-semibold mb-2">
              JD Analysis
            </h3>
            <p className="text-gray-600">
              Automatically analyze job descriptions and extract important keywords.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              AI Resume Rewrite
            </h3>
            <p className="text-gray-600">
              AI rewrites your experience to match job requirements.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              ATS Optimization
            </h3>
            <p className="text-gray-600">
              Improve your ATS score by matching keywords from the job description.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              PDF Export
            </h3>
            <p className="text-gray-600">
              Download a professional non-editable PDF resume instantly.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Features;