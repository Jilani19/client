"use client";

import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  searchFields?: string[];
  exportable?: boolean;
  exportFilename?: string;
  onRowClick?: (row: T) => void;
  rowsPerPage?: number;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchable = true,
  searchFields = [],
  exportable = true,
  exportFilename = 'export',
  onRowClick,
  rowsPerPage = 10
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    let filtered = [...data];
    if (searchTerm && searchFields.length > 0) {
      filtered = filtered.filter((row) =>
        searchFields.some((field) => {
          const val = row[field];
          if (val == null) return false;
          return String(val).toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
    }

    if (sortConfig) {
      filtered.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchTerm, searchFields, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
  const currentData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleExport = () => {
    if (filteredData.length === 0) return;
    const header = columns.map(c => c.label).join(',');
    const csv = filteredData.map(row => 
      columns.map(c => {
        let val = row[c.key];
        if (val == null) val = '';
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      }).join(',')
    ).join('\n');

    const blob = new Blob([`${header}\n${csv}`], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportFilename}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
        <div style={{ flex: 1, display: 'flex', gap: '12px' }}>
          {searchable && (
            <div style={{ position: 'relative', width: '300px' }}>
              <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                style={{ width: '100%', padding: '8px 12px 8px 32px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '14px', outline: 'none' }}
              />
            </div>
          )}
        </div>
        <div>
          {exportable && (
            <button 
              onClick={handleExport}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '14px', color: '#475569', cursor: 'pointer' }}
            >
              <Download size={14} /> Export CSV
            </button>
          )}
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
              {columns.map(c => (
                <th key={c.key} style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '600', color: '#475569', textTransform: 'uppercase' }}>
                  <div 
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: c.sortable ? 'pointer' : 'default' }}
                    onClick={() => c.sortable && handleSort(c.key)}
                  >
                    {c.label}
                    {c.sortable && (
                      <span style={{ color: '#cbd5e1' }}>
                        {sortConfig?.key === c.key ? (sortConfig.direction === 'asc' ? <ArrowUp size={14} color="#475569" /> : <ArrowDown size={14} color="#475569" />) : <ArrowUpDown size={14} />}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? currentData.map((row, i) => (
              <tr 
                key={i} 
                onClick={() => onRowClick && onRowClick(row)}
                style={{ borderBottom: '1px solid #e2e8f0', cursor: onRowClick ? 'pointer' : 'default', transition: 'background 0.2s', background: '#fff' }}
                onMouseEnter={(e) => { if (onRowClick) e.currentTarget.style.background = '#f8fafc'; }}
                onMouseLeave={(e) => { if (onRowClick) e.currentTarget.style.background = '#fff'; }}
              >
                {columns.map(c => (
                  <td key={c.key} style={{ padding: '12px 16px', fontSize: '14px', color: '#1e293b' }}>
                    {c.render ? c.render(row) : row[c.key] || '-'}
                  </td>
                ))}
              </tr>
            )) : (
              <tr>
                <td colSpan={columns.length} style={{ padding: '32px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                  No records found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
          <div style={{ fontSize: '13px', color: '#64748b' }}>
            Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} records
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              style={{ padding: '6px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', color: currentPage === 1 ? '#94a3b8' : '#475569' }}
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              style={{ padding: '6px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', color: currentPage === totalPages ? '#94a3b8' : '#475569' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
