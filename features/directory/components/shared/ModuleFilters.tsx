'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import styles from '../OverviewTab.module.css'; // Reuse existing styles or create new

export function ModuleFilters({ 
  filterOptions 
}: { 
  filterOptions: { key: string, label: string, type: 'text' | 'select', options?: string[] }[]
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    const currentFilters: Record<string, string> = {};
    filterOptions.forEach(opt => {
      const val = searchParams.get(opt.key);
      if (val) currentFilters[opt.key] = val;
    });
    const search = searchParams.get('search');
    if (search) currentFilters['search'] = search;
    setFilters(currentFilters);
  }, [searchParams, filterOptions]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set('page', '1'); // Reset to page 1 on filter change
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (filters.search) {
      params.set('search', filters.search);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center', background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
        <input 
          type="text" 
          placeholder="Search..." 
          value={filters.search || ''}
          onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
          style={{ padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px', minWidth: '200px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', background: '#0f172a', color: '#fff', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>
          Search
        </button>
      </form>
      
      {filterOptions.map(opt => (
        opt.type === 'select' ? (
          <select 
            key={opt.key}
            value={filters[opt.key] || ''}
            onChange={(e) => updateFilter(opt.key, e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px', background: '#f8fafc' }}
          >
            <option value="">{opt.label}</option>
            {opt.options?.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : null
      ))}
      
      {Object.keys(filters).length > 0 && (
        <button 
          onClick={() => {
            setFilters({});
            router.push(pathname);
          }}
          style={{ padding: '8px 12px', background: 'transparent', color: '#ef4444', border: 'none', cursor: 'pointer', fontSize: '14px' }}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
