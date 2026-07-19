"use client";

import React from "react";
import dynamic from "next/dynamic";
import styles from "./OverviewTab.module.css";
import { EmptyStateCard } from "./EmptyStateCard";



export function OverviewTab({ company }: { company: any }) {
  const corporate = company.corporate || {};
  const financials = company.financials?.[0] || {};

  return (
    <div className={styles.overviewGrid}>
      {company.description && (
        <div className={styles.execSummaryCard}>
          <div className={styles.cardHeader}>
            <div className={styles.headerTitle}>
              <span className={styles.icon}>✨</span> Executive Summary
            </div>
            <div className={styles.verifiedTag}>VERIFIED DATA ONLY</div>
          </div>
          <p className={styles.execText}>{company.description}</p>
        </div>
      )}

      {/* 3-Column Real Data Row */}
      <div className={styles.metricsRow}>
        {company.drugs && company.drugs.length > 0 && (
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerTitle}>
                <span className={styles.icon}>🔬</span> Products ({company.drugs.length})
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <ul style={{ paddingLeft: 20, margin: 0, color: '#334155', fontSize: '0.85rem' }}>
                {company.drugs.slice(0, 5).map((p: any) => (
                  <li key={p.id}>{p.tradeName || p.genericName || p.name}</li>
                ))}
              </ul>
            </div>
            <button className={styles.linkBtn}>Browse Portfolio →</button>
          </div>
        )}
        
        {company.trials && company.trials.length > 0 && (
          <div className={styles.innovationCard}>
            <div className={styles.innoHeader}>
              <span className={styles.innoIcon}>🏥</span> Clinical Trials ({company.trials.length})
            </div>
            <div style={{ marginTop: 12 }}>
              <ul style={{ paddingLeft: 20, margin: 0, color: '#e2e8f0', fontSize: '0.85rem' }}>
                {company.trials.slice(0, 3).map((ct: any) => (
                  <li key={ct.id}>{ct.nctId} - {ct.phase || "Unknown Phase"}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {company.facilities && company.facilities.length > 0 && (
          <div className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerTitle}>
                <span className={styles.icon}>🏭</span> Facilities ({company.facilities.length})
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <ul style={{ paddingLeft: 20, margin: 0, color: '#334155', fontSize: '0.85rem' }}>
                {company.facilities.slice(0, 5).map((f: any) => (
                  <li key={f.id}>{f.name} ({f.country?.name || f.city || "HQ"})</li>
                ))}
              </ul>
            </div>
            <button className={styles.linkBtn}>View Locations →</button>
          </div>
        )}

        {financials && financials.marketCap && (
          <div className={styles.financialsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerTitle} style={{color: 'white'}}>Financials</div>
              <div className={styles.moneyIcon}>💰</div>
            </div>
            <div className={styles.finRow}>
              <span>MARKET CAP</span>
              <div className={styles.finDivider}></div>
              <strong>{financials.marketCap}</strong>
            </div>
            <div className={styles.finRow}>
              <span>REVENUE (TTM)</span>
              <div className={styles.finDivider}></div>
              <strong>{financials.revenue}</strong>
            </div>
            <button className={styles.finLinkBtn}>FULL LEDGER →</button>
          </div>
        )}
      </div>

      {/* 2-Column Bottom Row */}
      <div className={styles.bottomRow}>
        {company.facilities && company.facilities.length > 0 && (
          <div className={styles.mapCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerTitle}>
                <span className={styles.icon}>🌍</span> Global Footprint
              </div>
            </div>
            <div style={{ marginTop: '16px' }}>
              <ul style={{ paddingLeft: 20, margin: 0, color: '#334155', fontSize: '0.85rem' }}>
                {company.facilities.slice(0, 3).map((f: any) => (
                  <li key={f.id}>{f.name} ({f.country?.name || "HQ"})</li>
                ))}
              </ul>
            </div>
            <button className={styles.linkBtn} style={{marginTop: 16}}>EXPLORE INTERACTIVE MAP →</button>
          </div>
        )}

        {company.publications && company.publications.length > 0 && (
          <div className={styles.highlightsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerTitle}>
                <span className={styles.icon}>📰</span> Latest News
              </div>
              <button className={styles.linkBtn}>VIEW ALL</button>
            </div>
            <div className={styles.timeline}>
              {company.publications.slice(0, 3).map((n: any) => (
                <div key={n.id} className={styles.timelineItem}>
                  <div className={styles.timeDate}>{String(n.publishDate || "").substring(0, 10)}</div>
                  <div className={styles.timeTitle}>{n.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
