import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import '../../styles/admin.css';

export default function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const mainMargin = sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]';

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans antialiased">
      {/* Sidebar */}
      <AdminSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className={`${mainMargin} transition-[margin] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col min-h-screen`}>
        {/* Top Navigation Bar */}
        <AdminTopbar onMenuToggle={() => setMobileOpen(!mobileOpen)} />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 admin-scrollbar overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
