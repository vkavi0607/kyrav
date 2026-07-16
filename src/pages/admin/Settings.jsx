import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLock, FiSave, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabaseClient';

export default function Settings() {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!newPassword.trim()) {
      setMessage({ type: 'error', text: 'New password is required.' });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      setMessage({ type: 'success', text: 'Password updated successfully.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update password.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-heading tracking-tight">Settings</h1>
        <p className="text-brand-muted text-sm mt-1">Manage your admin preferences and security.</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Admin Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-brand-card border border-brand-border rounded-[16px] p-6"
        >
          <h2 className="text-sm font-bold text-brand-heading mb-4 uppercase tracking-wider">Account Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 border-b border-brand-border/40">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Email</span>
              <span className="text-sm text-brand-secondary">{user?.email || '—'}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-brand-border/40">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Role</span>
              <span className="text-sm text-brand-accent font-semibold">Administrator</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Last Login</span>
              <span className="text-sm text-brand-secondary">
                {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : '—'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Change Password */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-brand-card border border-brand-border rounded-[16px] p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <FiLock className="text-brand-accent text-sm" />
            <h2 className="text-sm font-bold text-brand-heading uppercase tracking-wider">Change Password</h2>
          </div>

          {message.text && (
            <div className={`flex items-center gap-2 rounded-[12px] px-4 py-3 mb-4 ${
              message.type === 'success'
                ? 'bg-brand-success/10 border border-brand-success/20'
                : 'bg-brand-danger/10 border border-brand-danger/20'
            }`}>
              {message.type === 'success' ? (
                <FiCheckCircle className="text-brand-success text-sm flex-shrink-0" />
              ) : (
                <FiAlertCircle className="text-brand-danger text-sm flex-shrink-0" />
              )}
              <p className={`text-xs font-medium ${
                message.type === 'success' ? 'text-brand-success' : 'text-brand-danger'
              }`}>
                {message.text}
              </p>
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-muted">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="px-4 py-3 rounded-[14px] bg-brand-bg border border-brand-border text-sm text-brand-heading placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-accent transition w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-muted">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="px-4 py-3 rounded-[14px] bg-brand-bg border border-brand-border text-sm text-brand-heading placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-accent transition w-full"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 rounded-[14px] bg-brand-heading text-brand-bg text-sm font-bold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-brand-bg border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <FiSave className="text-sm" />
                  Update Password
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Website Settings */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-brand-card border border-brand-border rounded-[16px] p-6"
        >
          <h2 className="text-sm font-bold text-brand-heading mb-4 uppercase tracking-wider">Website Settings</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 border-b border-brand-border/40">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Site Name</span>
              <span className="text-sm text-brand-heading font-semibold">KYRAV</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-brand-border/40">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Domain</span>
              <span className="text-sm text-brand-secondary">kyrav.com</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Theme</span>
              <span className="text-sm text-brand-secondary">Dark Mode</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
