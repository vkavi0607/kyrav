import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { startOfDay, startOfMonth, startOfWeek, subMonths, format } from 'date-fns';

export default function useAdminStats() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contacted: 0,
    completed: 0,
    pending: 0,
    rejected: 0,
    todaysLeads: 0,
    monthlyLeads: 0,
    weeklyLeads: 0,
    contactMessages: 0,
    projectInquiries: 0,
  });

  const [monthlyData, setMonthlyData] = useState([]);
  const [serviceDistribution, setServiceDistribution] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const now = new Date();
      const todayStart = startOfDay(now).toISOString();
      const monthStart = startOfMonth(now).toISOString();
      const weekStart = startOfWeek(now, { weekStartsOn: 1 }).toISOString();

      // Fetch contact messages
      const { data: contacts, error: contactErr } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (contactErr) throw contactErr;

      // Fetch project inquiries
      const { data: projects, error: projectErr } = await supabase
        .from('project_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (projectErr) throw projectErr;

      // Combine all leads
      const allLeads = [
        ...(contacts || []).map((c) => ({ ...c, source: 'contact' })),
        ...(projects || []).map((p) => ({ ...p, source: 'project' })),
      ];

      // Count by status
      const statusCounts = {
        new: 0,
        contacted: 0,
        'in discussion': 0,
        'proposal sent': 0,
        won: 0,
        lost: 0,
        completed: 0,
      };

      allLeads.forEach((lead) => {
        const status = (lead.status || 'new').toLowerCase();
        if (statusCounts[status] !== undefined) {
          statusCounts[status]++;
        } else {
          statusCounts['new']++;
        }
      });

      // Time-based counts
      const todaysLeads = allLeads.filter(
        (l) => l.created_at && new Date(l.created_at) >= new Date(todayStart)
      ).length;

      const monthlyLeads = allLeads.filter(
        (l) => l.created_at && new Date(l.created_at) >= new Date(monthStart)
      ).length;

      const weeklyLeads = allLeads.filter(
        (l) => l.created_at && new Date(l.created_at) >= new Date(weekStart)
      ).length;

      setStats({
        totalLeads: allLeads.length,
        newLeads: statusCounts['new'],
        contacted: statusCounts['contacted'],
        completed: statusCounts['completed'],
        pending: statusCounts['in discussion'] + statusCounts['proposal sent'],
        rejected: statusCounts['lost'],
        todaysLeads: todaysLeads,
        monthlyLeads: monthlyLeads,
        weeklyLeads: weeklyLeads,
        contactMessages: (contacts || []).length,
        projectInquiries: (projects || []).length,
      });

      // Build monthly chart data (last 6 months)
      const monthly = [];
      for (let i = 5; i >= 0; i--) {
        const monthDate = subMonths(now, i);
        const monthLabel = format(monthDate, 'MMM');
        const mStart = startOfMonth(monthDate);
        const mEnd = i === 0 ? now : startOfMonth(subMonths(now, i - 1));

        const count = allLeads.filter((l) => {
          const d = new Date(l.created_at);
          return d >= mStart && d < mEnd;
        }).length;

        monthly.push({ month: monthLabel, leads: count });
      }
      setMonthlyData(monthly);

      // Service/project type distribution
      const serviceMap = {};
      (projects || []).forEach((p) => {
        const type = p.project_type || 'Other';
        serviceMap[type] = (serviceMap[type] || 0) + 1;
      });

      const colors = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];
      setServiceDistribution(
        Object.entries(serviceMap).map(([name, value], i) => ({
          name,
          value,
          fill: colors[i % colors.length],
        }))
      );
    } catch (err) {
      console.error('Error fetching admin stats:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, monthlyData, serviceDistribution, loading, error, refetch: fetchStats };
}
