import React from 'react';
import { motion } from 'framer-motion';
import {
  FiUsers, FiUserPlus, FiPhone, FiCheckCircle,
  FiClock, FiXCircle, FiSun, FiCalendar, FiRefreshCw
} from 'react-icons/fi';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import KPICard from '../../components/admin/KPICard';
import useAdminStats from '../../hooks/useAdminStats';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-brand-card border border-brand-border rounded-[12px] px-4 py-3 shadow-xl">
      <p className="text-xs text-brand-muted font-medium mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-bold text-brand-heading">
          {entry.value} <span className="text-brand-muted font-normal">leads</span>
        </p>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const { stats, monthlyData, serviceDistribution, loading, error, refetch } = useAdminStats();

  const kpiCards = [
    { icon: FiUsers, label: 'Total Leads', value: stats.totalLeads, color: 'accent' },
    { icon: FiUserPlus, label: 'New Leads', value: stats.newLeads, color: 'accent' },
    { icon: FiPhone, label: 'Contacted', value: stats.contacted, color: 'warning' },
    { icon: FiCheckCircle, label: 'Completed', value: stats.completed, color: 'success' },
    { icon: FiClock, label: 'Pending', value: stats.pending, color: 'warning' },
    { icon: FiXCircle, label: 'Rejected', value: stats.rejected, color: 'danger' },
    { icon: FiSun, label: "Today's Leads", value: stats.todaysLeads, color: 'accent' },
    { icon: FiCalendar, label: 'Monthly Leads', value: stats.monthlyLeads, color: 'success' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-heading tracking-tight">Dashboard</h1>
          <p className="text-brand-muted text-sm mt-1">Welcome back. Here's your overview.</p>
        </div>
        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-brand-card border border-brand-border text-brand-secondary text-xs font-semibold hover:border-brand-accent/30 hover:text-brand-heading transition disabled:opacity-50"
        >
          <FiRefreshCw className={`text-sm ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 bg-brand-danger/10 border border-brand-danger/20 rounded-[14px] px-5 py-4">
          <p className="text-brand-danger text-sm font-medium">{error}</p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-brand-card border border-brand-border rounded-[16px] p-5">
                <div className="admin-skeleton w-9 h-9 rounded-[10px] mb-4"></div>
                <div className="admin-skeleton h-7 w-16 mb-2"></div>
                <div className="admin-skeleton h-3 w-24"></div>
              </div>
            ))
          : kpiCards.map((card, i) => (
              <KPICard key={card.label} {...card} index={i} />
            ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {/* Lead Growth — Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 admin-chart-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-brand-heading">Lead Growth</h3>
              <p className="text-xs text-brand-muted mt-0.5">Last 6 months</p>
            </div>
          </div>
          {loading ? (
            <div className="admin-skeleton h-[220px] rounded-[12px]"></div>
          ) : monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,31,35,0.5)" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#808080', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(31,31,35,0.5)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#808080', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  fill="url(#leadGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center">
              <p className="text-brand-muted text-sm">No data yet</p>
            </div>
          )}
        </motion.div>

        {/* Service Distribution — Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="admin-chart-card"
        >
          <div className="mb-6">
            <h3 className="text-sm font-bold text-brand-heading">Service Distribution</h3>
            <p className="text-xs text-brand-muted mt-0.5">By project type</p>
          </div>
          {loading ? (
            <div className="admin-skeleton h-[220px] rounded-[12px]"></div>
          ) : serviceDistribution.length > 0 ? (
            <div>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={serviceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {serviceDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      return (
                        <div className="bg-brand-card border border-brand-border rounded-[10px] px-3 py-2 shadow-xl">
                          <p className="text-xs font-semibold text-brand-heading">{payload[0].name}</p>
                          <p className="text-xs text-brand-muted">{payload[0].value} projects</p>
                        </div>
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-1.5">
                {serviceDistribution.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.fill }}></span>
                      <span className="text-brand-secondary">{item.name}</span>
                    </div>
                    <span className="text-brand-heading font-num font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center">
              <p className="text-brand-muted text-sm">No data yet</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Monthly Enquiries — Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="admin-chart-card"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-bold text-brand-heading">Monthly Enquiries</h3>
            <p className="text-xs text-brand-muted mt-0.5">Breakdown by month</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-muted">
            <span className="w-2.5 h-2.5 rounded-sm bg-brand-accent"></span>
            Leads
          </div>
        </div>
        {loading ? (
          <div className="admin-skeleton h-[200px] rounded-[12px]"></div>
        ) : monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,31,35,0.5)" />
              <XAxis
                dataKey="month"
                tick={{ fill: '#808080', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(31,31,35,0.5)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#808080', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="leads" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[200px] flex items-center justify-center">
            <p className="text-brand-muted text-sm">No data yet</p>
          </div>
        )}
      </motion.div>

      {/* Quick Stats Footer */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-[14px] p-5 text-center">
          <p className="text-3xl font-bold text-brand-heading font-num">{stats.contactMessages}</p>
          <p className="text-xs text-brand-muted mt-1 uppercase tracking-wider font-medium">Contact Messages</p>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-[14px] p-5 text-center">
          <p className="text-3xl font-bold text-brand-heading font-num">{stats.projectInquiries}</p>
          <p className="text-xs text-brand-muted mt-1 uppercase tracking-wider font-medium">Project Inquiries</p>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-[14px] p-5 text-center">
          <p className="text-3xl font-bold text-brand-heading font-num">{stats.weeklyLeads}</p>
          <p className="text-xs text-brand-muted mt-1 uppercase tracking-wider font-medium">This Week</p>
        </div>
      </div>
    </div>
  );
}
