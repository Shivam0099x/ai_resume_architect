import React from "react";

const Template = () => {

  const templates = [
    {
      id: 1,
      name: "Modern Professional",
      image: ""
    },
    {
      id: 2,
      name: "Minimal Clean",
      image: ""
    },
    {
      id: 3,
      name: "Corporate Classic",
      image: ""
    },
    {
      id: 4,
      name: "Creative Designer",
      image: ""
    }
  ];

  return (
    <div id="templates" className="min-h-screen bg-gray-100 py-16 px-10">

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Choose Your Resume Template</h1>
        <p className="text-gray-600 mt-3">
          Select a template to generate your ATS-friendly resume.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >

            <img
              src={template.image}
              alt={template.name}
              className="rounded-lg mb-4"
            />

            <h3 className="text-lg font-semibold mb-3">
              {template.name}
            </h3>

            <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
              Use Template
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Template;