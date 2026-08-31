import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import FreelancerSidebar from '../components/sidebar/FreelancerSidebar.jsx';
import ClientSidebar from '../components/sidebar/ClientSidebar.jsx';
import AdminSidebar from '../components/sidebar/AdminSidebar.jsx';

export default function DashboardLayout() {
  const { role } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-dark-100 font-sans">
      <Navbar />
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Role-Specific Isolated Sidebars */}
        <aside className="w-full lg:w-64 shrink-0">
          {role === 'ROLE_ADMIN' && <AdminSidebar />}
          {role === 'ROLE_CLIENT' && <ClientSidebar />}
          {role === 'ROLE_FREELANCER' && <FreelancerSidebar />}
        </aside>

        {/* Main Workspace Area */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
