import React from 'react';
import { motion } from 'framer-motion';

export default function KPICard({ icon: Icon, label, value, trend, trendUp, color = 'accent', index = 0 }) {
  const colorMap = {
    accent: 'bg-brand-accent/10 text-brand-accent border-brand-accent/20',
    success: 'bg-brand-success/10 text-brand-success border-brand-success/20',
    warning: 'bg-brand-warning/10 text-brand-warning border-brand-warning/20',
    danger: 'bg-brand-danger/10 text-brand-danger border-brand-danger/20',
    muted: 'bg-brand-muted/10 text-brand-muted border-brand-muted/20',
  };

  const iconColors = colorMap[color] || colorMap.accent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-brand-card border border-brand-border rounded-[16px] p-5 admin-kpi-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 rounded-[10px] border flex items-center justify-center ${iconColors}`}>
          {Icon && <Icon className="text-base" />}
        </div>
        {trend !== undefined && (
          <span className={`text-[11px] font-bold font-num ${trendUp ? 'text-brand-success' : 'text-brand-danger'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-brand-heading font-num tracking-tight leading-none mb-1">
        {value}
      </p>
      <p className="text-xs text-brand-muted font-medium uppercase tracking-wider">
        {label}
      </p>
    </motion.div>
  );
}
