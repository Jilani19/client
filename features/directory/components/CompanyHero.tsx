"use client";

import React from "react";
import styles from "./CompanyHero.module.css";
import Image from "next/image";
import { Bookmark, MoreHorizontal, Building2, Calendar, MapPin, Globe, Target } from "lucide-react";

export function CompanyHero({ company }: { company: any }) {
  const hq = company.facilities?.find((f: any) => f.type === "HQ" || f.type === "Headquarters") || company.facilities?.[0];
  const locationName = hq ? `${hq.city || ""}${hq.city && hq.country ? ", " : ""}${hq.country || ""}` : "New York, USA";
  
  const displayName = company.name || company.legalName || company.brandName || "Unknown Company";
  const firstLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className={styles.heroContainer}>
      <div className={styles.heroOverlay}></div>
      
      <div className={styles.heroContent}>
        
        <div className={styles.logoBox}>
          {company.logoUrl ? (
            <Image src={company.logoUrl} alt={`${displayName} logo`} width={120} height={120} className={styles.logoImg} />
          ) : (
            <span className={styles.logoText}>{firstLetter}</span>
          )}
        </div>
        
        <div className={styles.mainInfo}>
          <div className={styles.badgeRow}>
            <span className={styles.companyTypeBadge}>{company.companyType || "Public Company"}</span>
          </div>
          
          <div className={styles.titleRow}>
            <h1 className={styles.companyName}>{displayName}</h1>
            {(company.status === "VERIFIED" || company.status === "ACTIVE") && (
              <div className={styles.verifiedIcon}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
            )}
          </div>
          
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <Building2 size={14} />
              <span>{company.industry || "Pharmaceuticals"}</span>
              <span>{company.industry || "Industry"}</span>
            </div>
            <div className={styles.metaItem}>
              <Calendar size={14} />
              <span>Founded {company.foundedYear || "N/A"}</span>
            </div>
            <div className={styles.metaItem}>
              {company.ticker && (
              <span>{company.exchange || "Ticker"}: {company.ticker}</span>
            )}</div>
          </div>
          
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <MapPin size={14} />
              <span>{locationName || "N/A"}</span>
            </div>
            <div className={styles.metaItem}>
              {company.website && (
              <a href={company.website} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                <Globe size={16} />
                {company.website.replace(/^https?:\/\//, '')}
              </a>
            )}</div>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialIcon}>
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className={styles.socialIcon}>
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className={styles.socialIcon}><Globe size={14} /></a>
            </div>
          </div>
        </div>

        <div className={styles.actionSection}>
          <button className={styles.btnBookmark}>
            <Bookmark size={16} /> Bookmark
          </button>
          <button className={styles.btnMore}>
            <MoreHorizontal size={16} />
          </button>
        </div>
        
      </div>
    </div>
  );
}
