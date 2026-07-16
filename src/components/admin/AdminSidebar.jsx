import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid, FiMail, FiBriefcase, FiBarChart2,
  FiSettings, FiUser, FiLogOut, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const menuItems = [
  { label: 'Dashboard', icon: FiGrid, path: '/admin' },
  { label: 'Contact Enquiries', icon: FiMail, path: '/admin/contacts' },
  { label: 'Project Requests', icon: FiBriefcase, path: '/admin/projects' },
  { label: 'Analytics', icon: FiBarChart2, path: '/admin/analytics' },
  { label: 'Settings', icon: FiSettings, path: '/admin/settings' },
  { label: 'Profile', icon: FiUser, path: '/admin/profile' },
];

export default function AdminSidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
  };

  const sidebarWidth = collapsed ? 'w-[72px]' : 'w-[260px]';

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className={`flex items-center h-16 px-5 border-b border-brand-border/50 flex-shrink-0 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center">
              <span className="text-brand-accent text-xs font-bold">K</span>
            </div>
            <div>
              <h2 className="text-sm font-bold text-brand-heading tracking-tight leading-none">KYRAV</h2>
              <p className="text-[10px] text-brand-muted tracking-wider">ADMIN</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-[10px] bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center">
            <span className="text-brand-accent text-xs font-bold">K</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto admin-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium transition-all duration-200 group ${
                active
                  ? 'bg-brand-accent/10 text-brand-accent'
                  : 'text-brand-secondary hover:text-brand-heading hover:bg-white/[0.03]'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className={`text-base flex-shrink-0 ${active ? 'text-brand-accent' : 'text-brand-muted group-hover:text-brand-heading'}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer: Logout */}
      <div className="px-3 pb-4 border-t border-brand-border/50 pt-4 flex-shrink-0">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium text-brand-secondary hover:text-brand-danger hover:bg-brand-danger/5 transition-all duration-200 w-full ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <FiLogOut className="text-base flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col ${sidebarWidth} bg-brand-surface border-r border-brand-border/50 h-screen fixed top-0 left-0 z-40 admin-sidebar`}
      >
        <SidebarContent />
        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-brand-card border border-brand-border flex items-center justify-center text-brand-muted hover:text-brand-heading hover:border-brand-accent/30 transition z-50"
        >
          {collapsed ? <FiChevronRight className="text-xs" /> : <FiChevronLeft className="text-xs" />}
        </button>
      </aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 admin-overlay lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 z-50 w-[260px] h-screen bg-brand-surface border-r border-brand-border/50 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
