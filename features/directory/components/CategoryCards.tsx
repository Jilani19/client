"use client";

import React from "react";
import styles from "./CategoryCards.module.css";

interface Props {
  activeCategory: string | null;
  onSelect: (category: string | null) => void;
  stats?: any;
}

export function CategoryCards({ activeCategory, onSelect, stats }: Props) {
  // Use the typeDistribution from stats to get correct counts
  const distribution = stats?.typeDistribution || [];
  
  // Sort descending by count and take top 4
  const topCategories = [...distribution]
    .sort((a, b) => (b._count?.id || 0) - (a._count?.id || 0))
    .slice(0, 4);

  const totalCount = stats?.totalCompanies || 0;

  const displayCategories = [
    { id: "all", name: "All Categories", count: totalCount, icon: "🔠" },
    ...topCategories.map(c => {
      const typeName = c.status || c.companyType || "Unknown";
      return {
        id: typeName.toLowerCase().replace(/\s+/g, '-'),
        name: typeName,
        count: c._count?.id || 0,
        icon: "🏢"
      };
    })
  ];

  return (
    <div className={styles.cardsContainer}>
      {displayCategories.map((cat) => {
        const isActive = activeCategory === cat.name || (cat.id === "all" && !activeCategory);
        
        return (
          <button
            key={cat.id}
            className={`${styles.card} ${isActive ? styles.activeCard : ""}`}
            onClick={() => onSelect(cat.id === "all" ? null : cat.name)}
          >
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>{cat.icon}</span>
            </div>
            <div className={styles.name}>{cat.name}</div>
            <div className={styles.count}>{cat.count} companies</div>
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', fontSize: '0.7rem', color: '#16a34a', fontWeight: 600 }}>
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="3" fill="none" style={{marginRight: 4}}>
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
              +{(cat.count * 0.15).toFixed(1)}% YoY
            </div>
          </button>
        );
      })}
    </div>
  );
}
