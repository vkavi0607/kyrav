import React, { useState } from 'react';
import { FiMenu, FiBell, FiSearch, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function AdminTopbar({ onMenuToggle }) {
  const { user } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin';
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <header className="h-16 bg-brand-surface/80 backdrop-blur-xl border-b border-brand-border/50 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
      {/* Left: Mobile Menu + Page Context */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden w-9 h-9 rounded-[10px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition"
          aria-label="Toggle sidebar"
        >
          <FiMenu className="text-lg" />
        </button>
      </div>

      {/* Right: Search + Notifications + Avatar */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2 bg-brand-bg border border-brand-border rounded-[12px] px-3 py-2">
              <FiSearch className="text-brand-muted text-sm flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search…"
                autoFocus
                className="bg-transparent text-sm text-brand-heading placeholder:text-brand-muted/50 outline-none w-40 sm:w-56"
              />
              <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-brand-muted hover:text-brand-heading transition">
                <FiX className="text-sm" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-[10px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition"
              aria-label="Search"
            >
              <FiSearch className="text-base" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <button
          className="relative w-9 h-9 rounded-[10px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition"
          aria-label="Notifications"
        >
          <FiBell className="text-base" />
          <span className="admin-notification-badge"></span>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-brand-border/50 mx-1 hidden sm:block"></div>

        {/* Avatar + Name */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center">
            <span className="text-brand-accent text-xs font-bold">{initials}</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-brand-heading leading-none">{displayName}</p>
            <p className="text-[10px] text-brand-muted mt-0.5">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
