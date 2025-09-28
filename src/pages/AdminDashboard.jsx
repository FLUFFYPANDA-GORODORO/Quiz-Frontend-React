import React, { useState } from 'react';
import SideBar from '../components/admin/SideBar';
import AddQuestion from '../components/admin/AddQuestion';
import QuizPage from '../components/admin/QuizPage';
import Home from '../components/admin/Home';
import UserManagement from '../components/admin/UserManagement';
import AdminNavbar from '../components/admin/AdminNavbar';

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState('home');
  const [collapsed, setCollapsed] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home />;
      case 'addquestion': return <AddQuestion />;
      case 'addquiz': return <QuizPage />;
      case 'addusers': return <UserManagement />;
      default: return <Home />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Fixed Navbar */}
      <AdminNavbar className="fixed top-0 left-0 right-0 z-50" />

      {/* Main Layout */}
      <div className="flex flex-1">
        {/* Sidebar (touches navbar at top) */}
        <SideBar
          setActivePage={setActivePage}
          activePage={activePage}
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pt-[64px] p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
