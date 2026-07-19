"use client";

import React from "react";
import styles from "./CompanyGrid.module.css"; // Reuse grid styles for skeleton

export function CompanySkeleton({ count = 12, viewMode = "grid" }: { count?: number, viewMode?: string }) {
  if (viewMode === "table") {
    return (
      <div style={{ width: '100%', overflowX: 'auto', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ padding: '16px', borderBottom: '1px solid #e2e8f0' }}>Company</th>
              <th style={{ padding: '16px', borderBottom: '1px solid #e2e8f0' }}>Type</th>
              <th style={{ padding: '16px', borderBottom: '1px solid #e2e8f0' }}>Category</th>
              <th style={{ padding: '16px', borderBottom: '1px solid #e2e8f0' }}>Score</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: count }).map((_, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '16px' }}><div style={{ width: '120px', height: '20px', background: '#f1f5f9', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} /></td>
                <td style={{ padding: '16px' }}><div style={{ width: '80px', height: '20px', background: '#f1f5f9', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} /></td>
                <td style={{ padding: '16px' }}><div style={{ width: '90px', height: '20px', background: '#f1f5f9', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} /></td>
                <td style={{ padding: '16px' }}><div style={{ width: '40px', height: '24px', background: '#f1f5f9', borderRadius: '6px', animation: 'pulse 1.5s infinite' }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.3; }
            100% { opacity: 0.6; }
          }
        `}} />
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={styles.card} style={{ animation: 'pulse 1.5s infinite' }}>
          <div className={styles.banner} style={{ background: '#f1f5f9' }}></div>
          <div className={styles.logoCircle} style={{ background: '#e2e8f0', border: '4px solid white' }}></div>
          <div className={styles.content}>
            <div style={{ width: '60%', height: '20px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '12px' }}></div>
            <div style={{ width: '40%', height: '14px', background: '#f1f5f9', borderRadius: '4px', marginBottom: '16px' }}></div>
            <div className={styles.tagsRow}>
              <div style={{ width: '80px', height: '24px', background: '#f1f5f9', borderRadius: '12px' }}></div>
              <div style={{ width: '60px', height: '24px', background: '#f1f5f9', borderRadius: '12px' }}></div>
            </div>
            <div style={{ width: '100%', height: '36px', background: '#f1f5f9', borderRadius: '8px', marginTop: '16px' }}></div>
          </div>
        </div>
      ))}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { opacity: 0.7; }
          50% { opacity: 0.4; }
          100% { opacity: 0.7; }
        }
      `}} />
    </div>
  );
}
