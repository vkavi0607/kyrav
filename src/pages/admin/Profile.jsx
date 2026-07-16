import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-heading tracking-tight">Profile</h1>
        <p className="text-brand-muted text-sm mt-1">Your admin account details.</p>
      </div>
      <div className="bg-brand-card border border-brand-border rounded-[16px] p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center">
            <span className="text-brand-accent text-xl font-bold">
              {user?.email?.charAt(0).toUpperCase() || 'A'}
            </span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-heading">{user?.user_metadata?.full_name || 'Admin'}</h2>
            <p className="text-brand-muted text-sm">{user?.email || 'admin@kyrav.com'}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between py-3 border-b border-brand-border/50">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">User ID</span>
            <span className="text-sm text-brand-secondary font-mono">{user?.id?.slice(0, 12)}…</span>
          </div>
          <div className="flex justify-between py-3 border-b border-brand-border/50">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Last Sign In</span>
            <span className="text-sm text-brand-secondary">{user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : '—'}</span>
          </div>
          <div className="flex justify-between py-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Role</span>
            <span className="text-sm text-brand-accent font-semibold">Administrator</span>
          </div>
        </div>
      </div>
    </div>
  );
}
