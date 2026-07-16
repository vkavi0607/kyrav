import React from 'react';
import { FiChevronUp, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function DataTable({
  columns,
  data,
  loading,
  sortField,
  sortOrder,
  onSort,
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  onRowClick,
  pageSize = 15,
}) {
  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? (
      <FiChevronUp className="text-brand-accent text-xs" />
    ) : (
      <FiChevronDown className="text-brand-accent text-xs" />
    );
  };

  // Skeleton rows
  if (loading) {
    return (
      <div className="overflow-x-auto rounded-[16px] border border-brand-border bg-brand-card">
        <table className="admin-table w-full">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key}>
                    <div className="admin-skeleton h-4 w-full max-w-[120px] rounded"></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className="overflow-x-auto rounded-[16px] border border-brand-border bg-brand-card">
        <table className="admin-table w-full">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
        </table>
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-16 h-16 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center mb-4">
            <span className="text-2xl">📭</span>
          </div>
          <p className="text-brand-heading text-sm font-semibold mb-1">No records found</p>
          <p className="text-brand-muted text-xs">Try adjusting your filters or search query.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Table */}
      <div className="overflow-x-auto rounded-[16px] border border-brand-border bg-brand-card">
        <table className="admin-table w-full">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && onSort?.(col.key)}
                  className={col.sortable !== false ? 'cursor-pointer hover:text-brand-heading select-none' : ''}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.sortable !== false && renderSortIcon(col.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? 'cursor-pointer' : ''}
              >
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-3">
          <p className="text-xs text-brand-muted">
            Showing{' '}
            <span className="text-brand-heading font-num font-semibold">
              {(currentPage - 1) * pageSize + 1}
            </span>{' '}
            to{' '}
            <span className="text-brand-heading font-num font-semibold">
              {Math.min(currentPage * pageSize, totalCount)}
            </span>{' '}
            of{' '}
            <span className="text-brand-heading font-num font-semibold">{totalCount}</span>{' '}
            results
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="w-8 h-8 rounded-[8px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <FiChevronLeft className="text-sm" />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let page;
              if (totalPages <= 5) {
                page = i + 1;
              } else if (currentPage <= 3) {
                page = i + 1;
              } else if (currentPage >= totalPages - 2) {
                page = totalPages - 4 + i;
              } else {
                page = currentPage - 2 + i;
              }
              return (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-xs font-num font-semibold transition ${
                    currentPage === page
                      ? 'bg-brand-accent/10 text-brand-accent border border-brand-accent/20'
                      : 'text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04]'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="w-8 h-8 rounded-[8px] flex items-center justify-center text-brand-secondary hover:text-brand-heading hover:bg-white/[0.04] transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <FiChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
