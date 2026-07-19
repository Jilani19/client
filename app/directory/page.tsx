"use client";

import React, { useState, useEffect, Suspense, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "../../features/directory/components/DirectoryLayout.module.css";
import { FiltersSidebar } from "../../features/directory/components/FiltersSidebar";
import { DirectoryHero } from "../../features/directory/components/DirectoryHero";
import { CompanyGrid } from "../../features/directory/components/CompanyGrid";
import { CompanyTable } from "../../features/directory/components/CompanyTable";
import { CompanyMap } from "../../features/directory/components/CompanyMap";
import { CompanySkeleton } from "../../features/directory/components/CompanySkeleton";
import { intelligenceApi } from "../../features/directory/services/intelligence.service";

function DirectoryContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [companies, setCompanies] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const defaultLimit = 12;
  const [meta, setMeta] = useState<any>({ page: 1, totalPages: 1, total: 0, limit: defaultLimit });
  
  const [viewMode, setViewMode] = useState<"grid" | "table" | "map">("grid");
  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");

  const filters = Object.fromEntries(searchParams.entries());

  // Load persisted view mode
  useEffect(() => {
    const savedView = localStorage.getItem("directoryViewMode");
    if (savedView === "table" || savedView === "map") setViewMode(savedView as any);
  }, []);

  const handleViewModeChange = (mode: "grid" | "table" | "map") => {
    setViewMode(mode);
    localStorage.setItem("directoryViewMode", mode);
  };

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchInput !== (searchParams.get("search") || "")) {
        updateFilter("search", searchInput);
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [searchInput]);

  useEffect(() => {
    const fetchInitial = async () => {
      try {
        setLoading(true);
        const limit = Number(searchParams.get("limit")) || defaultLimit;
        const [compRes, statsRes, catRes] = await Promise.all([
          intelligenceApi.getCompanies({ page: 1, limit, ...filters }),
          intelligenceApi.getStats(),
          intelligenceApi.getCategories() // Keep just in case, but stats.typeDistribution is better
        ]);
        setCompanies(compRes.data || []);
        setMeta(compRes.meta || { page: 1, totalPages: 1, total: 0, limit });
        setStats(statsRes.data || {});
        setCategories(catRes.data?.categories || (Array.isArray(catRes.data) ? catRes.data : []));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInitial();
  }, [searchParams]);

  const updateFilter = (key: string, value: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (value) {
      current.set(key, value);
    } else {
      current.delete(key);
    }
    if (key !== 'page') current.set('page', '1');
    router.push(`${pathname}?${current.toString()}`);
  };

  const clearAllFilters = () => {
    router.push(pathname);
    setSearchInput("");
  };

  const removeFilter = (key: string) => {
    if (key === "search") setSearchInput("");
    updateFilter(key, "");
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= meta.totalPages) {
      updateFilter('page', newPage.toString());
    }
  };

  const activeChips = useMemo(() => {
    const chips = [];
    for (const [key, value] of Object.entries(filters)) {
      if (["page", "limit", "sort", "order"].includes(key)) continue;
      if (value === "true") chips.push({ key, label: key });
      else chips.push({ key, label: `${key}: ${value}` });
    }
    return chips;
  }, [filters]);

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.mainPanel}>
        <div className={styles.scrollArea}>
          
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px', paddingTop: '32px' }}>
            <DirectoryHero />
            
            <div className={styles.premiumSearchContainer}>
              <div className={styles.searchInner}>
                <div className={styles.searchInputGroup}>
                  <svg className={styles.searchIcon} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Search company by name, brand, ticker, CIK, LEI..." 
                    className={styles.premiumSearchInput}
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                  />
                </div>
                <div className={styles.searchActions}>
                  <button className={styles.exploreMapBtn} onClick={() => handleViewModeChange("map")}>
                    <span style={{ fontSize: '1.2rem', marginRight: '6px' }}>🌍</span> Explore Map
                  </button>
                </div>
              </div>
            </div>

          </div>

          <div className={styles.directoryContent}>
            
            <aside style={{ width: '280px', flexShrink: 0, position: 'sticky', top: '32px', height: 'fit-content' }}>
              <FiltersSidebar categories={categories} />
            </aside>

            <div className={styles.centerContent}>
              
              {activeChips.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Active Filters:</span>
                  {activeChips.map(chip => (
                    <span key={chip.key} style={{ background: '#e0e7ff', color: '#4f46e5', padding: '4px 10px', borderRadius: '16px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                      {chip.label}
                      <button onClick={() => removeFilter(chip.key)} style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}>&times;</button>
                    </span>
                  ))}
                  <button onClick={clearAllFilters} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}>Clear All</button>
                </div>
              )}

              <div className={styles.resultsHeader}>
                <span>Showing page {meta.page} of {meta.totalPages} ({meta.total.toLocaleString()} companies)</span>
                <div className={styles.resultsActions}>
                  <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: '8px', padding: '4px', gap: '4px' }}>
                    <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', background: viewMode === "grid" ? 'white' : 'transparent', color: viewMode === "grid" ? '#4f46e5' : '#64748b', fontWeight: 600, fontSize: '0.8rem', boxShadow: viewMode === "grid" ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleViewModeChange("grid")}>🗂 Cards</button>
                    <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', background: viewMode === "table" ? 'white' : 'transparent', color: viewMode === "table" ? '#4f46e5' : '#64748b', fontWeight: 600, fontSize: '0.8rem', boxShadow: viewMode === "table" ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleViewModeChange("table")}>📋 Table</button>
                    <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', background: viewMode === "map" ? 'white' : 'transparent', color: viewMode === "map" ? '#4f46e5' : '#64748b', fontWeight: 600, fontSize: '0.8rem', boxShadow: viewMode === "map" ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => handleViewModeChange("map")}>🗺 Map</button>
                  </div>
                  
                  <span className={styles.sort}>
                    Sort by 
                    <select 
                      className={styles.sortSelect}
                      value={filters.sort || ""}
                      onChange={(e) => updateFilter("sort", e.target.value)}
                    >
                      <option value="">Most Relevant</option>
                      <option value="A-Z">A → Z</option>
                      <option value="Z-A">Z → A</option>
                      <option value="Newest Added">Newest Added</option>
                      <option value="Oldest Added">Oldest Added</option>
                      <option value="Most Products">Most Products</option>
                      <option value="Most Clinical Trials">Most Clinical Trials</option>
                      <option value="Most Patents">Most Patents</option>
                      <option value="Most Publications">Most Publications</option>
                      <option value="Most Complete">Most Complete</option>
                      <option value="Most Verified">Most Verified</option>
                      <option value="Recently Updated">Recently Updated</option>
                    </select>
                  </span>
                </div>
              </div>

              {loading ? (
                <CompanySkeleton count={meta.limit || defaultLimit} viewMode={viewMode === "map" ? "grid" : viewMode} />
              ) : companies.length > 0 ? (
                viewMode === "map" ? <CompanyMap companies={companies} /> : viewMode === "grid" ? <CompanyGrid companies={companies} /> : <CompanyTable companies={companies} />
              ) : (
                <div style={{ padding: '60px', textAlign: 'center', background: 'white', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                  <h3 style={{ fontSize: '1.2rem', color: '#0f172a', marginBottom: '8px' }}>No Companies Found</h3>
                  <p style={{ color: '#64748b', marginBottom: '24px' }}>We couldn't find any companies matching your current filters.</p>
                  <button onClick={clearAllFilters} style={{ background: '#4f46e5', color: 'white', padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Clear All Filters</button>
                </div>
              )}
              
              {/* Pagination (Hidden in Map mode) */}
              {companies.length > 0 && !loading && viewMode !== "map" && (
                <div className={styles.paginationRow}>
                  <div className={styles.pageInfo}>
                    Showing <strong>{((meta.page - 1) * meta.limit) + 1} - {Math.min(meta.page * meta.limit, meta.total)}</strong> of <strong>{meta.total}</strong> companies.
                  </div>
                  <div className={styles.pageControls}>
                    <button className={styles.pageArrow} onClick={() => handlePageChange(1)} disabled={meta.page <= 1}>&laquo;</button>
                    <button className={styles.pageArrow} onClick={() => handlePageChange(meta.page - 1)} disabled={meta.page <= 1}>&lsaquo;</button>
                    <button className={styles.pageActive}>{meta.page}</button>
                    <button className={styles.pageArrow} onClick={() => handlePageChange(meta.page + 1)} disabled={meta.page >= meta.totalPages}>&rsaquo;</button>
                    <button className={styles.pageArrow} onClick={() => handlePageChange(meta.totalPages)} disabled={meta.page >= meta.totalPages}>&raquo;</button>
                  </div>
                  <div className={styles.perPageWrap}>
                    <span className={styles.showText}>Show</span>
                    <select 
                      className={styles.perPageSelectInput} 
                      value={meta.limit} 
                      onChange={(e) => updateFilter("limit", e.target.value)}
                    >
                      <option value="10">10</option>
                      <option value="12">12</option>
                      <option value="20">20</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                    <span className={styles.showText}>per page</span>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  return (
    <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading directory...</div>}>
      <DirectoryContent />
    </Suspense>
  );
}
