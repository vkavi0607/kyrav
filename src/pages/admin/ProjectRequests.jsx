import React, { useState, useCallback } from 'react';
import { FiSearch, FiFilter, FiDownload, FiTrash2, FiEye, FiRefreshCw, FiX } from 'react-icons/fi';
import { format } from 'date-fns';
import { utils, writeFile } from 'xlsx';
import { saveAs } from 'file-saver';
import useTableData from '../../hooks/useTableData';
import DataTable from '../../components/admin/DataTable';
import StatusBadge, { ALL_STATUSES } from '../../components/admin/StatusBadge';
import DetailModal from '../../components/admin/DetailModal';

export default function ProjectRequests() {
  const {
    data, loading, error, totalCount, totalPages, currentPage, setCurrentPage,
    sortField, sortOrder, handleSort, searchQuery, setSearchQuery,
    statusFilter, setStatusFilter, dateFilter, setDateFilter,
    updateStatus, addNote, deleteRow, refetch,
  } = useTableData('project_inquiries');

  const [selectedItem, setSelectedItem] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (val) => (
        <span className="font-mono text-[11px] text-brand-muted">{val?.slice(0, 8)}…</span>
      ),
    },
    { key: 'name', label: 'Name', render: (val) => <span className="text-brand-heading font-medium">{val || '—'}</span> },
    { key: 'email', label: 'Email' },
    { key: 'company', label: 'Company' },
    { key: 'phone', label: 'Phone' },
    { key: 'project_type', label: 'Project Type', render: (val) => (
      <span className="px-2 py-0.5 rounded-full bg-brand-accent/10 text-brand-accent text-[11px] font-semibold">{val || '—'}</span>
    )},
    { key: 'budget', label: 'Budget', render: (val) => <span className="font-num font-semibold text-brand-heading">{val || '—'}</span> },
    { key: 'timeline', label: 'Timeline' },
    {
      key: 'description',
      label: 'Requirements',
      render: (val) => (
        <span className="block max-w-[160px] truncate" title={val}>{val || '—'}</span>
      ),
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (val) => {
        if (!val) return '—';
        try {
          return <span className="font-num text-[12px]">{format(new Date(val), 'MMM d, yyyy')}</span>;
        } catch {
          return '—';
        }
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (val) => <StatusBadge status={val || 'New'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setSelectedItem(row)}
            className="w-7 h-7 rounded-[8px] flex items-center justify-center text-brand-secondary hover:text-brand-accent hover:bg-brand-accent/10 transition"
            title="View details"
          >
            <FiEye className="text-sm" />
          </button>
          <button
            onClick={() => setDeleteConfirm(row.id)}
            className="w-7 h-7 rounded-[8px] flex items-center justify-center text-brand-secondary hover:text-brand-danger hover:bg-brand-danger/10 transition"
            title="Delete"
          >
            <FiTrash2 className="text-sm" />
          </button>
        </div>
      ),
    },
  ];

  const handleExportCSV = useCallback(() => {
    if (!data.length) return;
    const headers = ['ID', 'Name', 'Email', 'Company', 'Phone', 'Project Type', 'Budget', 'Timeline', 'Description', 'Status', 'Created At'];
    const rows = data.map((row) => [
      row.id, row.name, row.email, row.company, row.phone, row.project_type,
      row.budget, row.timeline, row.description, row.status || 'New',
      row.created_at ? format(new Date(row.created_at), 'yyyy-MM-dd HH:mm') : '',
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${(v || '').toString().replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `project_requests_${format(new Date(), 'yyyy-MM-dd')}.csv`);
  }, [data]);

  const handleExportExcel = useCallback(() => {
    if (!data.length) return;
    const ws = utils.json_to_sheet(
      data.map((row) => ({
        ID: row.id,
        Name: row.name,
        Email: row.email,
        Company: row.company,
        Phone: row.phone,
        'Project Type': row.project_type,
        Budget: row.budget,
        Timeline: row.timeline,
        Description: row.description,
        References: row.references,
        Status: row.status || 'New',
        'Created At': row.created_at ? format(new Date(row.created_at), 'yyyy-MM-dd HH:mm') : '',
      }))
    );
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'Project Requests');
    writeFile(wb, `project_requests_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
  }, [data]);

  const handleDelete = async (id) => {
    await deleteRow(id);
    setDeleteConfirm(null);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    const success = await updateStatus(id, newStatus);
    if (success && selectedItem?.id === id) {
      setSelectedItem((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const handleAddNote = async (id, note) => {
    const success = await addNote(id, note);
    if (success && selectedItem?.id === id) {
      const updatedRow = data.find((r) => r.id === id);
      if (updatedRow) setSelectedItem({ ...updatedRow });
    }
    return success;
  };

  const dateOptions = [
    { value: '', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-heading tracking-tight">Project Requests</h1>
          <p className="text-brand-muted text-sm mt-1">
            {totalCount} total request{totalCount !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refetch} disabled={loading} className="flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-brand-card border border-brand-border text-brand-secondary text-xs font-semibold hover:border-brand-accent/30 transition disabled:opacity-50">
            <FiRefreshCw className={`text-xs ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button onClick={handleExportCSV} className="flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-brand-card border border-brand-border text-brand-secondary text-xs font-semibold hover:border-brand-accent/30 transition">
            <FiDownload className="text-xs" />
            CSV
          </button>
          <button onClick={handleExportExcel} className="flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-brand-card border border-brand-border text-brand-secondary text-xs font-semibold hover:border-brand-accent/30 transition">
            <FiDownload className="text-xs" />
            Excel
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted text-sm" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email…"
            className="w-full pl-10 pr-4 py-2.5 rounded-[12px] bg-brand-card border border-brand-border text-sm text-brand-heading placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-accent transition"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-heading transition">
              <FiX className="text-sm" />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] border text-xs font-semibold transition ${
            showFilters || statusFilter || dateFilter
              ? 'bg-brand-accent/10 border-brand-accent/20 text-brand-accent'
              : 'bg-brand-card border-brand-border text-brand-secondary hover:border-brand-accent/30'
          }`}
        >
          <FiFilter className="text-xs" />
          Filters
          {(statusFilter || dateFilter) && (
            <span className="w-4 h-4 rounded-full bg-brand-accent text-brand-bg text-[10px] font-bold flex items-center justify-center ml-1">
              {(statusFilter ? 1 : 0) + (dateFilter ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-6 p-4 bg-brand-card border border-brand-border rounded-[14px]">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-select px-3 py-2 rounded-[10px] bg-brand-bg border border-brand-border text-xs text-brand-heading focus:outline-none focus:border-brand-accent transition"
            >
              <option value="">All Statuses</option>
              {ALL_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">Date Range</label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="admin-select px-3 py-2 rounded-[10px] bg-brand-bg border border-brand-border text-xs text-brand-heading focus:outline-none focus:border-brand-accent transition"
            >
              {dateOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
          {(statusFilter || dateFilter) && (
            <button onClick={() => { setStatusFilter(''); setDateFilter(''); }} className="self-end px-3 py-2 rounded-[10px] text-xs font-semibold text-brand-danger hover:bg-brand-danger/10 transition">
              Clear All
            </button>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 bg-brand-danger/10 border border-brand-danger/20 rounded-[12px] px-4 py-3">
          <p className="text-brand-danger text-xs font-medium">{error}</p>
        </div>
      )}

      {/* Table */}
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        onPageChange={setCurrentPage}
        onRowClick={(row) => setSelectedItem(row)}
      />

      {/* Detail Modal */}
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          columns={columns}
          onClose={() => setSelectedItem(null)}
          onStatusChange={handleStatusUpdate}
          onAddNote={handleAddNote}
        />
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 admin-overlay flex items-center justify-center px-4" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-brand-card border border-brand-border rounded-[20px] p-6 max-w-sm w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-brand-heading mb-2">Confirm Delete</h3>
            <p className="text-sm text-brand-muted mb-6">This action cannot be undone. Are you sure?</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 rounded-[10px] text-xs font-semibold text-brand-secondary hover:bg-white/[0.04] transition">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="px-4 py-2 rounded-[10px] bg-brand-danger text-white text-xs font-semibold hover:opacity-90 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
