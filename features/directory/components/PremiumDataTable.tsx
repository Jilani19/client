"use client";
import React, { useState, useMemo } from "react";
import { Search, ArrowUpDown, Download, Filter, RefreshCw, FileSpreadsheet, Printer, Share2, Link, Maximize2, SlidersHorizontal, LayoutGrid, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface Column<T> {
  key: string;
  header: string;
  cell?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface PremiumDataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  title?: string;
  searchableKeys?: string[];
  exportable?: boolean;
  itemsPerPage?: number;
  onRowClick?: (item: T) => void;
}

export function PremiumDataTable<T extends Record<string, any>>({ 
  data, 
  columns, 
  title, 
  searchableKeys = [],
  exportable = true,
  itemsPerPage = 10,
  onRowClick
}: PremiumDataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter
  const filteredData = useMemo(() => {
    if (!search) return data;
    const lowerSearch = search.toLowerCase();
    return data.filter(item => {
      return searchableKeys.some(key => {
        const val = item[key];
        return val && String(val).toLowerCase().includes(lowerSearch);
      });
    });
  }, [data, search, searchableKeys]);

  // Sort
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];
      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Paginate
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleExport = () => {
    if (data.length === 0) return;
    const headers = columns.map(c => c.header).join(",");
    const rows = sortedData.map(item => {
      return columns.map(c => {
        let val = item[c.key];
        if (typeof val === 'string') val = val.replace(/,/g, '');
        return val || '';
      }).join(",");
    }).join("\\n");
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'export'}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="p-4 border-b border-slate-200 flex flex-col items-start gap-4">
        <div className="flex w-full items-center justify-between">
          {title && <h3 className="font-bold text-lg text-slate-900">{title}</h3>}
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Refresh">
              <RefreshCw size={16} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Density">
              <LayoutGrid size={16} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Column Chooser">
              <SlidersHorizontal size={16} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Print">
              <Printer size={16} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Copy Link">
              <Link size={16} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Fullscreen">
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full justify-between">
          <div className="flex items-center gap-2">
            {searchableKeys.length > 0 && (
              <div className="relative w-full sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  ref={searchInputRef}
                  type="text" 
                  placeholder="Quick search..." 
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 pr-14 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 bg-slate-100 border border-slate-200 rounded">
                    Ctrl K
                  </kbd>
                </div>
              </div>
            )}
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Filter size={16} /> Filters
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            {exportable && (
              <>
                <button 
                  onClick={handleExport}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Download size={16} /> CSV
                </button>
                <button 
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <FileSpreadsheet size={16} /> Excel
                </button>
              </>
            )}
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
              <Share2 size={16} /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 sticky top-0 border-b border-slate-200">
            <tr>
              {columns.map((col) => (
                <th 
                  key={col.key} 
                  className="px-4 py-3 font-medium tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {sortConfig?.key === col.key ? (
                      sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-indigo-500" /> : <ChevronDown size={14} className="text-indigo-500" />
                    ) : (
                      <ChevronDown size={14} className="text-slate-300 opacity-0 group-hover:opacity-100" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr 
                  key={index} 
                  onClick={() => onRowClick?.(item)}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 cursor-pointer transition-colors group"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3.5 text-slate-700">
                      {col.cell ? col.cell(item) : (item as any)[col.key] || "-"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <Search size={24} className="text-slate-300" />
                    <p>No results found for your search.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Client-Side Pagination (Hidden if we are server-paginating) */}
      {sortedData.length > itemsPerPage && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50/50 rounded-b-xl">
          <span className="text-sm text-slate-500">
            Showing <span className="font-medium text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-slate-900">{Math.min(currentPage * itemsPerPage, sortedData.length)}</span> of <span className="font-medium text-slate-900">{sortedData.length}</span> entries
          </span>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded text-slate-500 hover:bg-white border border-transparent hover:border-slate-200 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:border-transparent transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded text-slate-500 hover:bg-white border border-transparent hover:border-slate-200 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:border-transparent transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
