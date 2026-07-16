import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSend, FiClock } from 'react-icons/fi';
import StatusBadge, { ALL_STATUSES } from './StatusBadge';
import { format } from 'date-fns';

export default function DetailModal({ item, onClose, onStatusChange, onAddNote, columns }) {
  const [noteText, setNoteText] = useState('');
  const [statusOpen, setStatusOpen] = useState(false);

  if (!item) return null;

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    const success = await onAddNote?.(item.id, noteText.trim());
    if (success) setNoteText('');
  };

  const handleStatusChange = async (newStatus) => {
    await onStatusChange?.(item.id, newStatus);
    setStatusOpen(false);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    try {
      return format(new Date(dateStr), 'MMM d, yyyy · h:mm a');
    } catch {
      return dateStr;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 admin-overlay flex justify-end"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="w-full max-w-lg h-full bg-brand-surface border-l border-brand-border overflow-y-auto admin-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-brand-surface/90 backdrop-blur-xl border-b border-brand-border px-6 py-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-brand-heading">Lead Details</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-[10px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition"
            >
              <FiX className="text-base" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Status */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Status</p>
              <div className="relative">
                <StatusBadge
                  status={item.status || 'New'}
                  onClick={() => setStatusOpen(!statusOpen)}
                />
                {statusOpen && (
                  <div className="absolute top-10 left-0 z-20 bg-brand-card border border-brand-border rounded-[14px] p-2 shadow-2xl min-w-[160px]">
                    {ALL_STATUSES.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(s)}
                        className="w-full text-left px-3 py-2 rounded-[10px] text-xs font-medium text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Fields */}
            <div className="space-y-4">
              {(columns || [])
                .filter((col) => col.key !== 'actions' && col.key !== 'status')
                .map((col) => {
                  const value = item[col.key];
                  if (!value && value !== 0) return null;
                  return (
                    <div key={col.key}>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">{col.label}</p>
                      <p className="text-sm text-brand-heading leading-relaxed break-words">
                        {col.key === 'created_at' || col.key === 'updated_at'
                          ? formatDate(value)
                          : String(value)}
                      </p>
                    </div>
                  );
                })}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border/50">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">Created</p>
                <p className="text-xs text-brand-secondary">{formatDate(item.created_at)}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">Updated</p>
                <p className="text-xs text-brand-secondary">{formatDate(item.updated_at)}</p>
              </div>
            </div>

            {/* Notes */}
            <div className="pt-4 border-t border-brand-border/50">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-3">Notes</p>

              {/* Existing notes */}
              {(item.notes || []).length > 0 ? (
                <div className="space-y-2 mb-4">
                  {item.notes.map((note, i) => (
                    <div key={i} className="bg-brand-bg rounded-[12px] border border-brand-border/50 px-4 py-3">
                      <p className="text-sm text-brand-heading leading-relaxed">{note.text || note}</p>
                      {note.timestamp && (
                        <p className="text-[10px] text-brand-muted mt-1.5 flex items-center gap-1">
                          <FiClock className="text-[10px]" />
                          {formatDate(note.timestamp)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-brand-muted mb-4">No notes yet.</p>
              )}

              {/* Add note */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                  placeholder="Add a note…"
                  className="flex-1 px-4 py-2.5 rounded-[12px] bg-brand-bg border border-brand-border text-sm text-brand-heading placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-accent transition"
                />
                <button
                  onClick={handleAddNote}
                  disabled={!noteText.trim()}
                  className="w-10 h-10 rounded-[12px] bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent hover:bg-brand-accent/20 transition disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FiSend className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
