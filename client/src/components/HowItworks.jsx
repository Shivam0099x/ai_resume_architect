import React from "react";

const HowItWorks = () => {
  return (
    <section id="howitworks" className="py-20 bg-white">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            How It Works
          </h2>
          <p className="text-gray-600 mt-4">
            Create an ATS-optimized resume in just a few steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="text-center">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-semibold mb-2">
              Upload Resume
            </h3>
            <p className="text-gray-600">
              Upload your existing resume to start the optimization process.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">
              Paste Job Description
            </h3>
            <p className="text-gray-600">
              Our AI analyzes the job description and extracts key skills.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">
              Optimize & Download
            </h3>
            <p className="text-gray-600">
              AI rewrites your resume and generates an ATS-ready PDF.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;