import React from "react";
import { Users, FileText, Briefcase } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Users Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center">
          <Users className="w-10 h-10 mb-2 text-blue-500" />
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-gray-500">Manage all users</p>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            View Users
          </button>
        </div>

        {/* Resumes Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center">
          <FileText className="w-10 h-10 mb-2 text-green-500" />
          <h2 className="text-xl font-semibold">Resumes</h2>
          <p className="text-gray-500">View generated resumes</p>
          <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            View Resumes
          </button>
        </div>

        {/* Jobs Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center">
          <Briefcase className="w-10 h-10 mb-2 text-purple-500" />
          <h2 className="text-xl font-semibold">Jobs</h2>
          <p className="text-gray-500">Manage job listings</p>
          <button className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
            Manage Jobs
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10 bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4 flex-wrap">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Add New Job
          </button>
          <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
            Approve Resumes
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
            Delete User
          </button>
        </div>
      </div>
    </div>
  );
}