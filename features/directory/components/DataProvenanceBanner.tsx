import React from "react";
import styles from "./DataProvenanceBanner.module.css";

export function DataProvenanceBanner({ 
  sourceCount, 
  lastUpdated, 
  verificationStatus,
  dataSources = "Validated Database Sources",
  completenessScore = "Pending"
}: { 
  sourceCount: number, 
  lastUpdated: string, 
  verificationStatus: string,
  dataSources?: string,
  completenessScore?: string
}) {
  return (
    <div className={styles.banner}>
      <div className={styles.bannerRow}>
        <div className={styles.item}>
          <span className={styles.label}>PRIMARY DATA SOURCES</span>
          <span className={styles.valueBlue}>{dataSources}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>LAST SYNCED</span>
          <span className={styles.value}>{lastUpdated}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>COMPLETENESS</span>
          <span className={styles.badgeGood}>{completenessScore}</span>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>LAST VERIFIED</span>
          <span className={styles.badge}>{verificationStatus}</span>
        </div>
      </div>
    </div>
  );
}
