import React, { useState } from "react";
import { Brain, LogOut } from "lucide-react";
import { FaBell, FaUserCircle, FaBars } from "react-icons/fa";
import { toast, Toaster } from "react-hot-toast";

export default function AdminNavbar({ className }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    window.location.href = "/";
  };

  const notifyComingSoon = () => {
    toast("Coming Soon!", {
      style: {
        background: "#facc15",
        color: "#000",
        fontWeight: "bold",
      },
      duration: 3000,
      position: "top-center",
    });
  };

  return (
    <div className={`relative ${className}`}>
      <Toaster position="top-center" />
      <div className="flex items-center justify-between bg-white shadow-md px-4 py-3 border-b border-gray-200 h-[64px]">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2">
          <Brain className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-800">BrainQuest</span>
        </div>

        {/* Middle: Search (hidden on mobile) */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Right: Icons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars className="w-5 h-5 text-gray-600" />
          </button>

          {/* Desktop icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className="p-2 rounded-full hover:bg-gray-100"
              onClick={notifyComingSoon}
            >
              <FaBell className="w-5 h-5 text-gray-600" />
            </button>
            <button
              className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100"
              onClick={notifyComingSoon}
            >
              <FaUserCircle className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 space-x-1"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md p-4 space-y-2">
          <button
            onClick={notifyComingSoon}
            className="flex items-center space-x-2 p-2 w-full hover:bg-gray-100 rounded-md"
          >
            <FaBell className="w-5 h-5 text-gray-600" />
            <span>Notifications</span>
          </button>
          <button
            onClick={notifyComingSoon}
            className="flex items-center space-x-2 p-2 w-full hover:bg-gray-100 rounded-md"
          >
            <FaUserCircle className="w-5 h-5 text-gray-600" />
            <span>Profile</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 p-2 w-full bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}
