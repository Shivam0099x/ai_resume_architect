import React, { useState } from "react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-5">
        <h2 className="text-2xl font-bold mb-6">CareerForge Admin</h2>
        <ul className="space-y-3">
          <li onClick={() => setActiveTab("dashboard")} className="cursor-pointer hover:text-blue-500">Dashboard</li>
          <li onClick={() => setActiveTab("users")} className="cursor-pointer hover:text-blue-500">Users</li>
          <li onClick={() => setActiveTab("templates")} className="cursor-pointer hover:text-blue-500">Templates</li>
          <li onClick={() => setActiveTab("jobs")} className="cursor-pointer hover:text-blue-500">Jobs</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow">Total Users: 120</div>
              <div className="bg-white p-6 rounded-xl shadow">Resumes Created: 340</div>
              <div className="bg-white p-6 rounded-xl shadow">Active Jobs: 25</div>
            </div>
          </div>
        )}

        {/* Users */}
        {activeTab === "users" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">User List</h1>
            <table className="w-full bg-white rounded-xl shadow">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">John Doe</td>
                  <td className="p-3">john@example.com</td>
                  <td className="p-3 text-center">
                    <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Templates */}
        {activeTab === "templates" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Resume Templates</h1>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Template Name"
                className="border p-2 rounded mr-2"
              />
              <button className="bg-blue-500 text-white px-4 py-2 rounded">
                Add Template
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <p>Template 1</p>
              <button className="mt-2 bg-red-500 text-white px-3 py-1 rounded">
                Delete
              </button>
            </div>
          </div>
        )}

        {/* Jobs */}
        {activeTab === "jobs" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Manage Jobs</h1>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Job Title"
                className="border p-2 rounded mr-2"
              />
              <button className="bg-blue-500 text-white px-4 py-2 rounded">
                Add Job
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <p>Frontend Developer</p>
              <button className="mt-2 bg-red-500 text-white px-3 py-1 rounded">
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}