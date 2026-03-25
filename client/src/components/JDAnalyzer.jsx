import React, { useState } from "react";
import api from "../api/axios";

const JDAnalyzer = () => {
  const [jd, setJd] = useState("");
  const [keywords, setKeywords] = useState([]);

  const handleAnalyze = async () => {
    try {
      const res = await api.post("/api/ai/analyze-jd", {
        jobDescription: jd,
      });
      alert(res.data.message);
      setKeywords(res.data.keywords);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow">
      <textarea
        className="w-full border p-3 rounded mb-4"
        rows="6"
        placeholder="Paste job description..."
        value={jd}
        onChange={(e) => setJd(e.target.value)}
      />

      <button
        onClick={handleAnalyze}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Analyze
      </button>

      <div className="mt-4">
        {keywords.map((k, i) => (
          <span
            key={i}
            className="inline-block bg-gray-200 px-3 py-1 m-1 rounded"
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JDAnalyzer;