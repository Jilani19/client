"use client";

import React from "react";
import styles from "./CompanyTable.module.css";
import Image from "next/image";

export function CompanyTable({ companies }: { companies: any[] }) {
  if (!companies || companies.length === 0) {
    return null; // Handled by empty state in page
  }

  const navigateToProfile = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    window.open(`/directory/${slug}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Industry</th>
            <th>Employees</th>
            <th>Products</th>
            <th>Trials</th>
            <th>Facilities</th>
            <th>Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => {
            const firstLetter = company.name ? company.name.charAt(0).toUpperCase() : 'U';
            return (
              <tr key={company.id} onClick={(e) => navigateToProfile(e, company.slug)} className={styles.row}>
                <td className={styles.nameCell}>
                  <div className={styles.logoCircle}>
                    <span className={styles.logoLetter}>{firstLetter}</span>
                  </div>
                  <div>
                    <div className={styles.companyName}>{company.name}</div>
                    {company.ticker && <div className={styles.ticker}>{company.ticker}</div>}
                  </div>
                </td>
                <td>{company.status || "-"}</td>
                <td>{company.employees || "-"}</td>
                <td>{company._count?.drugRelations || 0}</td>
                <td>{company._count?.trialRelations || 0}</td>
                <td>{company._count?.facilities || 0}</td>
                <td>
                  <div className={styles.scoreBadge}>
                    {company.completenessScore}
                  </div>
                </td>
                <td>
                  {company.status === "ACTIVE" ? (
                    <span className={styles.statusActive}>Verified</span>
                  ) : (
                    <span className={styles.statusInactive}>Unverified</span>
                  )}
                </td>
                <td>
                  <button className={styles.viewBtn}>View</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
