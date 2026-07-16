import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function useTableData(tableName, { pageSize = 15, defaultSort = 'created_at', defaultOrder = 'desc' } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Sorting
  const [sortField, setSortField] = useState(defaultSort);
  const [sortOrder, setSortOrder] = useState(defaultOrder); // 'asc' | 'desc'

  // Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState(''); // 'today' | 'yesterday' | 'week' | 'month' | ''

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let query = supabase.from(tableName).select('*', { count: 'exact' });

      // Apply status filter
      if (statusFilter) {
        query = query.ilike('status', statusFilter);
      }

      // Apply date filter
      if (dateFilter) {
        const now = new Date();
        let filterDate;

        switch (dateFilter) {
          case 'today':
            filterDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
          case 'yesterday':
            filterDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
            break;
          case 'week':
            filterDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
          case 'month':
            filterDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
          default:
            filterDate = null;
        }

        if (filterDate) {
          query = query.gte('created_at', filterDate.toISOString());
          if (dateFilter === 'yesterday') {
            const endOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            query = query.lt('created_at', endOfYesterday.toISOString());
          }
        }
      }

      // Apply search (across common text fields)
      if (searchQuery.trim()) {
        const search = searchQuery.trim();
        query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
      }

      // Apply sorting
      query = query.order(sortField, { ascending: sortOrder === 'asc' });

      // Apply pagination
      const from = (currentPage - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data: results, error: fetchErr, count } = await query;

      if (fetchErr) throw fetchErr;

      setData(results || []);
      setTotalCount(count || 0);
    } catch (err) {
      console.error(`Error fetching ${tableName}:`, err);
      setError(err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [tableName, currentPage, pageSize, sortField, sortOrder, searchQuery, statusFilter, dateFilter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, dateFilter]);

  const totalPages = Math.ceil(totalCount / pageSize);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Update a single row status
  const updateStatus = async (id, newStatus) => {
    try {
      const { error: updateErr } = await supabase
        .from(tableName)
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (updateErr) throw updateErr;

      setData((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status: newStatus, updated_at: new Date().toISOString() } : row
        )
      );
      return true;
    } catch (err) {
      console.error('Error updating status:', err);
      return false;
    }
  };

  // Add a note to a row
  const addNote = async (id, note) => {
    try {
      const currentRow = data.find((r) => r.id === id);
      const currentNotes = currentRow?.notes || [];
      const updatedNotes = [...currentNotes, { text: note, timestamp: new Date().toISOString() }];

      const { error: updateErr } = await supabase
        .from(tableName)
        .update({ notes: updatedNotes, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (updateErr) throw updateErr;

      setData((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, notes: updatedNotes, updated_at: new Date().toISOString() } : row
        )
      );
      return true;
    } catch (err) {
      console.error('Error adding note:', err);
      return false;
    }
  };

  // Delete a row
  const deleteRow = async (id) => {
    try {
      const { error: deleteErr } = await supabase.from(tableName).delete().eq('id', id);
      if (deleteErr) throw deleteErr;
      setData((prev) => prev.filter((row) => row.id !== id));
      setTotalCount((prev) => prev - 1);
      return true;
    } catch (err) {
      console.error('Error deleting row:', err);
      return false;
    }
  };

  return {
    data,
    loading,
    error,
    totalCount,
    totalPages,
    currentPage,
    setCurrentPage,
    sortField,
    sortOrder,
    handleSort,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    dateFilter,
    setDateFilter,
    updateStatus,
    addNote,
    deleteRow,
    refetch: fetchData,
  };
}
