"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./FiltersSidebar.module.css";

export function FiltersSidebar({ categories }: { categories: any[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (key: string, value: string | boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "false" && value !== "") {
      params.set(key, value.toString());
    } else {
      params.delete(key);
    }
    params.set("page", "1"); // Always reset to page 1 on new filter
    router.push(`/directory?${params.toString()}`);
  };

  const resetFilters = () => {
    router.push("/directory");
  };

  const industry = searchParams.get("industry") || "";
  const publicPrivate = searchParams.get("publicPrivate") || "";
  const status = searchParams.get("status") || "";
  
  const verifiedOnly = searchParams.get("verifiedOnly") === "true";
  const hasProducts = searchParams.get("hasProducts") === "true";
  const hasTrials = searchParams.get("hasTrials") === "true";
  const hasFinancials = searchParams.get("hasFinancials") === "true";
  const hasPatents = searchParams.get("hasPatents") === "true";
  const hasPublications = searchParams.get("hasPublications") === "true";
  const hasFacilities = searchParams.get("hasFacilities") === "true";

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h3 className={styles.title}>Refine Search</h3>
        <button className={styles.clearBtn} onClick={resetFilters}>CLEAR ALL</button>
      </div>

      <div className={styles.filterSection}>
        <label className={styles.label}>Category</label>
        <select 
          className={styles.select} 
          value={industry}
          onChange={(e) => updateFilter("industry", e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c, i) => {
            const name = typeof c === "string" ? c : (c.name || "Unknown");
            return <option key={name || i} value={name}>{name}</option>;
          })}
        </select>
      </div>
      
      <div className={styles.filterSection}>
        <label className={styles.label}>Company Type</label>
        <select 
          className={styles.select} 
          value={publicPrivate}
          onChange={(e) => updateFilter("publicPrivate", e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Public">Public</option>
          <option value="Private">Private</option>
        </select>
      </div>

      <div className={styles.filterSection}>
        <label className={styles.label}>Status</label>
        <select 
          className={styles.select} 
          value={status}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="ACQUIRED">Acquired</option>
        </select>
      </div>

      <div className={styles.filterSection}>
        <label className={styles.label} style={{ marginBottom: '12px' }}>Intelligence Filters</label>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={verifiedOnly} onChange={(e) => updateFilter("verifiedOnly", e.target.checked)} />
          Strictly Verified Data Only
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasProducts} onChange={(e) => updateFilter("hasProducts", e.target.checked)} />
          Has Approved Products
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasTrials} onChange={(e) => updateFilter("hasTrials", e.target.checked)} />
          Has Active Clinical Trials
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasFinancials} onChange={(e) => updateFilter("hasFinancials", e.target.checked)} />
          Has Public Financials
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasPatents} onChange={(e) => updateFilter("hasPatents", e.target.checked)} />
          Has Granted Patents
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasPublications} onChange={(e) => updateFilter("hasPublications", e.target.checked)} />
          Has Scientific Publications
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasFacilities} onChange={(e) => updateFilter("hasFacilities", e.target.checked)} />
          Has Registered Facilities
        </label>
      </div>

    </div>
  );
}
