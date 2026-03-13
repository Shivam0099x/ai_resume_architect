import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {

  const navigate = useNavigate();

  return (
    <section className="px-10 py-20 bg-gray-50">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Build an <span className="text-purple-600">ATS-Proof Resume</span> in Minutes
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Upload your resume and paste a job description.
            Our AI rewrites your experience, optimizes keywords,
            and generates a professional PDF ready for recruiters.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-medium
                        transform transition-all duration-300 ease-in-out
                        hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/60"
                        >
              Get Started Free
            </button>

            <button 
            className="border px-6 py-3 rounded-lg font-medium
            transform transition-all duration-300 ease-in-out
            hover:-translate-y-1 hover:shadow-xl hover:shadow-grey
            " 
            onClick={()=>navigate('/template')}>
              View Templates
            </button>
          </div>
        </div>

        <div>
          <img src="/ats_home_Image.webp" alt="" />
        </div>

      </div>

    </section>
  );
};

export default Hero;