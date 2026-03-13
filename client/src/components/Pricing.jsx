import React from "react";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
    const navigate = useNavigate();
  return (
    <section id="pricing" className="py-20 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Pricing
          </h2>
          <p className="text-gray-600 mt-4">
            Choose the plan that fits your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4">Free</h3>

            <p className="text-3xl font-bold mb-6">
              ₹0<span className="text-sm text-gray-500">/month</span>
            </p>

            <ul className="space-y-3 text-gray-600 mb-6">
              <li>✔ 1 Resume</li>
              <li>✔ ATS Score Check</li>
              <li>✔ Basic Template</li>
            </ul>

            <button 
            className="w-full border py-2 rounded-lg font-medium
            transform transition-all duration-300 ease-in-out
            hover:-translate-y-1 hover:shadow-xl hover:shadow-grey" 
            onClick={() => navigate("/dashboard")}>
              Get Started
            </button>
          </div>

          <div className="bg-purple-600 text-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4">Pro</h3>

            <p className="text-3xl font-bold mb-6">
              ₹499<span className="text-sm">/month</span>
            </p>

            <ul className="space-y-3 mb-6">
              <li>✔ Unlimited Resumes</li>
              <li>✔ AI Resume Rewrite</li>
              <li>✔ Cover Letter Generator</li>
              <li>✔ Premium Templates</li>
              <li>✔ PDF Export</li>
            </ul>

            <button 
            className="w-full bg-white text-purple-600 py-2 rounded-lg font-medium
            transform transition-all duration-300 ease-in-out
            hover:-translate-y-1 hover:shadow-xl hover:drop-shadow-blue-200
            ">
              Upgrade to Pro
            </button>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Pricing;