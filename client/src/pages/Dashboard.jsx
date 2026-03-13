import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Resume Analyzer
        </h1>

        <div className="mb-6">
          <label className="block font-medium mb-2">
            Upload Resume
          </label>

          <input
            type="file"
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-6">
          <label className="block font-medium mb-2">
            Paste Job Description
          </label>

          <textarea
            rows="6"
            className="w-full border p-2 rounded"
            placeholder="Paste job description here..."
          ></textarea>
        </div>

        <div className="flex gap-4">

          <button className="bg-purple-600 text-white px-6 py-2 rounded-lg">
            Analyze ATS Score
          </button>

          <button className="border px-6 py-2 rounded-lg">
            AI Rewrite Resume
          </button>

        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded">

          <h2 className="font-bold text-lg mb-2">
            ATS Score
          </h2>

          <p className="text-gray-600">
            Upload a resume and job description to calculate the ATS score.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;