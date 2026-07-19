"use client";

import React, { useEffect, useState } from "react";
import styles from "./DirectoryHero.module.css";
import Image from "next/image";
import { intelligenceApi } from "../../../features/directory/services/intelligence.service";

export function DirectoryHero() {
  const [stats, setStats] = useState({
    companies: 0,
    countries: 0,
    segments: 0,
    accuracy: "0.0"
  });

  useEffect(() => {
    intelligenceApi.getStats().then((res) => {
      if (res.data) {
        setStats({
          companies: res.data.totalVerified || 0,
          countries: res.data.countriesCovered || 0,
          segments: res.data.totalCategories || 0,
          accuracy: res.data.avgAccuracy || "0.0"
        });
      }
    }).catch(console.error);
  }, []);

  return (
    <div className={styles.heroWrapper}>
      <div className={styles.heroBackground}>
        <div className={styles.bgMolecule}></div>
        <div className={styles.bgMap}></div>
        <div className={styles.bgGradient}></div>
      </div>
      <div className={styles.leftContent}>
        
        <div className={styles.trustBadge}>
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <polyline points="9 12 11 14 15 10"></polyline>
          </svg>
          THE WORLD'S MOST TRUSTED PHARMA DIRECTORY
        </div>

        <h1 className={styles.heroTitle}>
          Explore Verified<br />
          <span className={styles.highlight}>Pharma & Biotech</span><br />
          Companies
        </h1>
        
        <p className={styles.heroSubtitle}>
          Discover {stats.companies || "verified"} pharmaceutical, biotech and healthcare<br/>
          companies worldwide. Connect, collaborate and grow together.
        </p>
        
        <div className={styles.statsContainer}>
          <div className={styles.statBox}>
            <div className={styles.iconCircle} style={{color: '#4f46e5', backgroundColor: '#eef2ff'}}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </div>
            <div className={styles.statData}>
              <strong>{stats.companies}</strong>
              <span>Companies</span>
            </div>
          </div>
          
          <div className={styles.divider}></div>
          
          <div className={styles.statBox}>
            <div className={styles.iconCircle} style={{color: '#16a34a', backgroundColor: '#dcfce7'}}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <div className={styles.statData}>
              <strong>{stats.countries}</strong>
              <span>Countries</span>
            </div>
          </div>
          
          <div className={styles.divider}></div>
          
          <div className={styles.statBox}>
            <div className={styles.iconCircle} style={{color: '#2563eb', backgroundColor: '#dbeafe'}}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
            </div>
            <div className={styles.statData}>
              <strong>{stats.segments}</strong>
              <span>Segments</span>
            </div>
          </div>
          
          <div className={styles.divider}></div>
          
          <div className={styles.statBox}>
            <div className={styles.iconCircle} style={{color: '#c026d3', backgroundColor: '#fae8ff'}}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <div className={styles.statData}>
              <strong>{stats.accuracy}%</strong>
              <span>Accuracy</span>
            </div>
          </div>
        </div>
        
      </div>
      
      <div className={styles.rightContent}>
        <div className={styles.illustrationWrapper}>
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" 
            alt="Modern Corporate Research Campus" 
            className={styles.illustrationImg} 
          />
        </div>
      </div>
    </div>
  );
}
