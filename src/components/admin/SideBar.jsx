import React from 'react';
import { FaHome, FaQuestionCircle, FaTasks, FaUsers } from 'react-icons/fa';

export default function SideBar({ setActivePage, activePage, collapsed, onToggle }) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: <FaHome /> },
    { id: 'addquestion', label: 'Questions', icon: <FaQuestionCircle /> },
    { id: 'addquiz', label: 'Quizzes', icon: <FaTasks /> },
    { id: 'addusers', label: 'Users', icon: <FaUsers /> },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={`hidden md:flex flex-col bg-gray-800 text-white transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        } h-full`}
      >
        <div className="p-3 flex justify-start">
          <button
            onClick={onToggle}
            className="p-2 rounded-md hover:bg-gray-700 focus:outline-none"
          >
            {collapsed ? '☰' : '×'}
          </button>
        </div>

        {!collapsed && (
          <div className="px-4 py-3 text-lg font-semibold text-gray-200 border-b border-gray-700">
            Admin Dashboard
          </div>
        )}

        <nav className="flex-1 overflow-y-auto pt-3">
          <ul className="space-y-1 px-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                    activePage === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <span
                    className={`text-xl ${collapsed ? 'mx-auto' : 'mr-3'}`}
                  >
                    {item.icon}
                  </span>
                  {!collapsed && <span>{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile Bottom Navbar */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-around bg-gray-800 text-white md:hidden border-t border-gray-700">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex flex-col items-center justify-center p-2 ${
              activePage === item.id ? 'text-blue-500' : 'text-gray-300'
            }`}
          >
            {item.icon}
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
