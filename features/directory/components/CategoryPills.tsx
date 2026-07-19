"use client";

import React from "react";
import styles from "./CategoryPills.module.css";

import { intelligenceApi } from "../services/intelligence.service";

interface Props {
  activeCategory: string | null;
  onSelect: (category: string | null) => void;
}

export function CategoryPills({ activeCategory, onSelect }: Props) {
  const [categories, setCategories] = React.useState<any[]>([]);

  React.useEffect(() => {
    intelligenceApi.getCategories().then(res => {
      setCategories(res.data || []);
    }).catch(console.error);
  }, []);

  const totalCount = categories.reduce((sum, cat) => sum + cat.count, 0);

  const displayCategories = [
    { id: "all", name: "All Categories", count: totalCount, icon: "🔠" },
    ...categories.map(c => ({
      id: c.name.toLowerCase().replace(/\s+/g, '-'),
      name: c.name,
      count: c.count,
      icon: "🏢" // Generic icon since we don't know the specific industry icons mapping yet
    }))
  ];

  return (
    <div className={styles.pillsContainer}>
      {displayCategories.map((cat) => {
        const isActive = activeCategory === cat.name || (cat.id === "all" && !activeCategory);
        
        return (
          <button
            key={cat.id}
            className={`${styles.pill} ${isActive ? styles.activePill : ""}`}
            onClick={() => onSelect(cat.id === "all" ? null : cat.name)}
          >
            <div className={styles.pillIcon}>{cat.icon}</div>
            <div className={styles.pillText}>
              <div className={styles.pillName}>{cat.name}</div>
              <div className={styles.pillCount}>{cat.count} companies</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
