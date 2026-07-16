import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiUsers, FiTarget, FiActivity, FiRefreshCw } from 'react-icons/fi';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import useAdminStats from '../../hooks/useAdminStats';
import KPICard from '../../components/admin/KPICard';

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-brand-card border border-brand-border rounded-[12px] px-4 py-3 shadow-xl">
      <p className="text-xs text-brand-muted font-medium mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-bold text-brand-heading">{entry.value}</p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const { stats, monthlyData, serviceDistribution, loading, error, refetch } = useAdminStats();

  const conversionRate = stats.totalLeads > 0
    ? ((stats.completed / stats.totalLeads) * 100).toFixed(1)
    : '0.0';

  const winRate = stats.totalLeads > 0
    ? (((stats.completed + (stats.totalLeads - stats.rejected - stats.newLeads)) / stats.totalLeads) * 100).toFixed(1)
    : '0.0';

  const analyticsKPIs = [
    { icon: FiUsers, label: 'Total Leads', value: stats.totalLeads, color: 'accent' },
    { icon: FiTarget, label: 'Conversion Rate', value: `${conversionRate}%`, color: 'success' },
    { icon: FiTrendingUp, label: 'Weekly Growth', value: stats.weeklyLeads, color: 'warning' },
    { icon: FiActivity, label: 'Monthly Growth', value: stats.monthlyLeads, color: 'accent' },
  ];

  const sourceData = [
    { name: 'Contact Form', value: stats.contactMessages, fill: '#3B82F6' },
    { name: 'Project Inquiry', value: stats.projectInquiries, fill: '#22C55E' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-heading tracking-tight">Analytics</h1>
          <p className="text-brand-muted text-sm mt-1">Performance insights and growth metrics.</p>
        </div>
        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-brand-card border border-brand-border text-brand-secondary text-xs font-semibold hover:border-brand-accent/30 transition disabled:opacity-50"
        >
          <FiRefreshCw className={`text-sm ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-6 bg-brand-danger/10 border border-brand-danger/20 rounded-[14px] px-5 py-4">
          <p className="text-brand-danger text-sm">{error}</p>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-brand-card border border-brand-border rounded-[16px] p-5">
                <div className="admin-skeleton w-9 h-9 rounded-[10px] mb-4"></div>
                <div className="admin-skeleton h-7 w-16 mb-2"></div>
                <div className="admin-skeleton h-3 w-24"></div>
              </div>
            ))
          : analyticsKPIs.map((card, i) => <KPICard key={card.label} {...card} index={i} />)}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        {/* Monthly Growth Line Chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="admin-chart-card">
          <h3 className="text-sm font-bold text-brand-heading mb-1">Monthly Growth</h3>
          <p className="text-xs text-brand-muted mb-6">Lead acquisition trend</p>
          {loading ? (
            <div className="admin-skeleton h-[220px] rounded-[12px]"></div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,31,35,0.5)" />
                <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 11 }} axisLine={{ stroke: 'rgba(31,31,35,0.5)' }} tickLine={false} />
                <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                <Line type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2.5} dot={{ fill: '#3B82F6', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Weekly Comparison Bar Chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="admin-chart-card">
          <h3 className="text-sm font-bold text-brand-heading mb-1">Monthly Enquiries</h3>
          <p className="text-xs text-brand-muted mb-6">Volume breakdown</p>
          {loading ? (
            <div className="admin-skeleton h-[220px] rounded-[12px]"></div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,31,35,0.5)" />
                <XAxis dataKey="month" tick={{ fill: '#808080', fontSize: 11 }} axisLine={{ stroke: 'rgba(31,31,35,0.5)' }} tickLine={false} />
                <YAxis tick={{ fill: '#808080', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="leads" fill="#22C55E" radius={[6, 6, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Service Distribution */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="admin-chart-card">
          <h3 className="text-sm font-bold text-brand-heading mb-1">Popular Services</h3>
          <p className="text-xs text-brand-muted mb-6">By project type</p>
          {loading ? (
            <div className="admin-skeleton h-[200px] rounded-[12px]"></div>
          ) : serviceDistribution.length > 0 ? (
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="50%" height={180}>
                <PieChart>
                  <Pie data={serviceDistribution} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={3} dataKey="value" stroke="none">
                    {serviceDistribution.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {serviceDistribution.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.fill }}></span>
                      <span className="text-xs text-brand-secondary">{item.name}</span>
                    </div>
                    <span className="text-xs font-num font-semibold text-brand-heading">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[200px] flex items-center justify-center">
              <p className="text-brand-muted text-sm">No data yet</p>
            </div>
          )}
        </motion.div>

        {/* Lead Sources */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="admin-chart-card">
          <h3 className="text-sm font-bold text-brand-heading mb-1">Lead Sources</h3>
          <p className="text-xs text-brand-muted mb-6">Where leads come from</p>
          {loading ? (
            <div className="admin-skeleton h-[200px] rounded-[12px]"></div>
          ) : (
            <div className="space-y-4">
              {sourceData.map((source, i) => {
                const total = sourceData.reduce((sum, s) => sum + s.value, 0);
                const percentage = total > 0 ? ((source.value / total) * 100).toFixed(0) : 0;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-brand-heading font-medium">{source.name}</span>
                      <span className="text-sm font-num font-bold text-brand-heading">{source.value} <span className="text-brand-muted font-normal text-xs">({percentage}%)</span></span>
                    </div>
                    <div className="h-2 bg-brand-bg rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ background: source.fill }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
