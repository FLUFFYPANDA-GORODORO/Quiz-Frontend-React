import React from "react";
import { Menu, BookOpen, Lightbulb } from "lucide-react";

const StudentSidebar = ({ activeTab, setActiveTab, collapsed, onToggle }) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={`hidden md:flex bg-gray-800 text-white flex-col transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Top padding for navbar */}
        <div className="pt-20 flex flex-col flex-1">
          {/* Toggle Button */}
          <div className="flex items-center justify-start p-4 border-b border-gray-700">
            <button
              onClick={onToggle}
              className="p-2 rounded-md hover:bg-gray-700 focus:outline-none"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Title */}
          <div className="px-4 py-2 border-b border-gray-700">
            <h2 className={`${collapsed ? "hidden" : "text-lg font-bold"}`}>
              Student Dashboard
            </h2>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto mt-2">
            <ul className="space-y-1 px-2">
              <li>
                <button
                  onClick={() => setActiveTab("quizzes")}
                  className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                    activeTab === "quizzes"
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                  title={collapsed ? "Quizzes" : ""}
                >
                  <BookOpen
                    className={`w-5 h-5 ${collapsed ? "mx-auto" : "mr-3"}`}
                  />
                  {!collapsed && <span>Quizzes</span>}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("learning")}
                  className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                    activeTab === "learning"
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                  title={collapsed ? "Learning" : ""}
                >
                  <Lightbulb
                    className={`w-5 h-5 ${collapsed ? "mx-auto" : "mr-3"}`}
                  />
                  {!collapsed && <span>Learning</span>}
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile Bottom Navbar */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-gray-800 text-white flex justify-around items-center h-16 z-50">
        <button
          onClick={() => setActiveTab("quizzes")}
          className={`flex flex-col items-center justify-center ${
            activeTab === "quizzes" ? "text-blue-500" : "text-gray-300"
          }`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-xs">Quizzes</span>
        </button>
        <button
          onClick={() => setActiveTab("learning")}
          className={`flex flex-col items-center justify-center ${
            activeTab === "learning" ? "text-blue-500" : "text-gray-300"
          }`}
        >
          <Lightbulb className="w-6 h-6" />
          <span className="text-xs">Learning</span>
        </button>
      </div>
    </>
  );
};

export default StudentSidebar;
