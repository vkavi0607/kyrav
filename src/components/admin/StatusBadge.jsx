import React from 'react';

const STATUS_STYLES = {
  new: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  contacted: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'in discussion': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'proposal sent': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  won: 'bg-green-500/10 text-green-400 border-green-500/20',
  lost: 'bg-red-500/10 text-red-400 border-red-500/20',
  completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

const STATUS_DOTS = {
  new: 'bg-blue-400',
  contacted: 'bg-yellow-400',
  'in discussion': 'bg-purple-400',
  'proposal sent': 'bg-cyan-400',
  won: 'bg-green-400',
  lost: 'bg-red-400',
  completed: 'bg-emerald-400',
};

export default function StatusBadge({ status, onClick }) {
  const normalized = (status || 'new').toLowerCase();
  const style = STATUS_STYLES[normalized] || STATUS_STYLES.new;
  const dotColor = STATUS_DOTS[normalized] || STATUS_DOTS.new;
  const label = status
    ? status.charAt(0).toUpperCase() + status.slice(1)
    : 'New';

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold tracking-wide ${style} ${
        onClick ? 'cursor-pointer hover:opacity-80 transition' : ''
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} admin-status-pulse`}></span>
      {label}
    </Component>
  );
}

export const ALL_STATUSES = [
  'New',
  'Contacted',
  'In Discussion',
  'Proposal Sent',
  'Won',
  'Lost',
  'Completed',
];
