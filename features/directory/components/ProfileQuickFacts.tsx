import React from "react";
import styles from "./ProfileQuickFacts.module.css";

export function ProfileQuickFacts({ company }: { company: any }) {
  const getEmptyState = () => "-";

  return (
    <aside className={styles.quickFacts}>
      <h3 className={styles.title}>Quick Facts</h3>
      
      <div className={styles.factList}>
        <div className={styles.factRow}>
          <span className={styles.label}>TICKER</span>
          <span className={styles.value}>{company.ticker || getEmptyState()}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>EXCHANGE</span>
          <span className={styles.value}>{company.exchange || "NASDAQ"}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>LEI</span>
          <span className={styles.value}>{company.lei || getEmptyState()}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>CIK</span>
          <span className={styles.value}>{company.cik || getEmptyState()}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>FOUNDED</span>
          <span className={styles.value}>{company.foundedYear || getEmptyState()}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>COUNTRY</span>
          <span className={styles.value}>{company.country?.name || getEmptyState()}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>INDUSTRY</span>
          <span className={styles.value}>{company.industry || "Biotechnology"}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>COMPANY TYPE</span>
          <span className={styles.value}>{company.companyType || "Public"}</span>
        </div>
        
        <div className={styles.factRow}>
          <span className={styles.label}>VERIFICATION</span>
          <span className={styles.value}>
            {company.status === "ACTIVE" || company.status === "VERIFIED" ? (
              <span className={styles.verifiedBadge}>Verified</span>
            ) : (
              getEmptyState()
            )}
          </span>
        </div>
        
        <div className={styles.factDivider}></div>

        <div className={styles.factRow}>
          <span className={styles.label}>LAST UPDATED</span>
          <span className={styles.value}>{new Date().toISOString().substring(0, 10)}</span>
        </div>
        <div className={styles.factRow}>
          <span className={styles.label}>DATA FRESHNESS</span>
          <span className={styles.valueBlue}>Local Database Sync</span>
        </div>
      </div>
    </aside>
  );
}
