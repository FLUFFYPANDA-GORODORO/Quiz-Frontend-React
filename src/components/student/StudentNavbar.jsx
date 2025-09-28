import React, { useState, useEffect } from "react";
import { Menu, Bell, User, LogOut, Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../../api/api";

const StudentNavbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    navigate("/");
  };

  // Fetch notifications when dropdown is opened
  const fetchNotifications = async () => {
    try {
      const res = await authFetch.get("/notifications/all");
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
      setNotifications([]);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white shadow p-4 flex items-center justify-between z-50">
      {/* Left Section */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md text-gray-700 hover:bg-gray-100 md:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center ml-3">
          <Brain className="w-7 h-7 text-blue-600 mr-2" />
          <h1 className="text-xl font-bold text-gray-800">BrainQuest</h1>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4 relative">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) fetchNotifications();
            }}
            className="p-2 rounded-full hover:bg-gray-100 relative"
          >
            <Bell className="w-5 h-5 text-gray-700" />
          </button>
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">
              {notifications.length === 0 ? (
                <p className="p-3 text-sm text-gray-500">No notifications</p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 text-sm border-b border-gray-100 hover:bg-gray-50"
                  >
                    <p>{n.message}</p>
                    <span className="text-xs text-gray-400">
                      {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Profile */}
        <button
          onClick={() => navigate("/profile")}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <User className="w-5 h-5 text-gray-700" />
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 flex items-center rounded-md bg-red-500 text-white hover:bg-red-600 transition"
        >
          <LogOut className="w-4 h-4 mr-1" /> Logout
        </button>
      </div>
    </div>
  );
};

export default StudentNavbar;
