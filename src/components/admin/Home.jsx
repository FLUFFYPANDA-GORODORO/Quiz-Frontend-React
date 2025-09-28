import React from 'react';

export default function Home() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {/* Info Note */}
      <div
        className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6"
        role="alert"
      >
        <p className="font-medium">Note:</p>
        <p>This application is currently in progress. The admin is actively working on it.</p>
      </div>

      <div className="flex items-center mb-6">
        <div className="bg-blue-100 p-3 rounded-full mr-4">
          <i className="fas fa-graduation-cap text-blue-600 text-2xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome to BrainQuest Admin!</h1>
          <p className="text-gray-600">Manage your educational content and users</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 transition-transform hover:scale-105">
          <div className="flex items-center">
            <div className="rounded-full bg-blue-100 p-3 mr-4">
              <i className="fas fa-tasks text-blue-600 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Quiz Management</h3>
              <p className="text-sm text-gray-600">Create and organize quizzes</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-100 transition-transform hover:scale-105">
          <div className="flex items-center">
            <div className="rounded-full bg-green-100 p-3 mr-4">
              <i className="fas fa-question-circle text-green-600 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Question Bank</h3>
              <p className="text-sm text-gray-600">Manage your question database</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 transition-transform hover:scale-105">
          <div className="flex items-center">
            <div className="rounded-full bg-purple-100 p-3 mr-4">
              <i className="fas fa-users text-purple-600 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">User Management</h3>
              <p className="text-sm text-gray-600">Manage students and admins</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-gray-600">Active Quizzes</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-green-600">156</div>
            <div className="text-sm text-gray-600">Total Questions</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-purple-600">342</div>
            <div className="text-sm text-gray-600">Registered Users</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-yellow-600">87%</div>
            <div className="text-sm text-gray-600">Avg. Completion</div>
          </div>
        </div>
      </div>
    </div>
  );
}
