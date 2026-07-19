"use client";

import React from "react";
import styles from "./CompanyGrid.module.css";
import Image from "next/image";

export function CompanyGrid({ companies }: { companies: any[] }) {
  if (!companies || companies.length === 0) {
    return null;
  }

  const navigateToProfile = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    window.open(`/directory/${slug}`, '_blank', 'noopener,noreferrer');
  };

  const formatCurrency = (val: string | number | undefined | null) => {
    if (!val || val === "N/A" || val === "0") return null;
    const num = Number(val);
    if (isNaN(num)) return val;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`;
    return `$${num.toLocaleString()}`;
  };

  return (
    <div className={styles.grid}>
      {companies.map((company) => {
        const firstLetter = company.name ? company.name.charAt(0).toUpperCase() : 'U';
        
        let headquartersStr = company.hqAddress;
        if (!headquartersStr && company.country?.name) {
          headquartersStr = company.country.name;
        } else if (!headquartersStr && company.facilities?.length > 0) {
          headquartersStr = `${company.facilities[0].city}, ${company.facilities[0].country}`;
        } else if (headquartersStr && company.country?.name && !headquartersStr.includes(company.country.name)) {
          headquartersStr += `, ${company.country.name}`;
        }
        
        const hasLogo = !!company.logoUrl; 

        // Custom relative time formatter
        let lastUpdated = "Last Verified: Recently";
        if (company.updatedAt) {
          const updatedDate = new Date(company.updatedAt);
          const diffInSeconds = Math.floor((new Date().getTime() - updatedDate.getTime()) / 1000);
          
          if (diffInSeconds < 60) {
            lastUpdated = `Last Verified: just now`;
          } else if (diffInSeconds < 3600) {
            const minutes = Math.floor(diffInSeconds / 60);
            lastUpdated = `Last Verified: ${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
          } else if (diffInSeconds < 86400) {
            const hours = Math.floor(diffInSeconds / 3600);
            lastUpdated = `Last Verified: ${hours} hour${hours !== 1 ? 's' : ''} ago`;
          } else if (diffInSeconds < 2592000) {
            const days = Math.floor(diffInSeconds / 86400);
            lastUpdated = `Last Verified: ${days} day${days !== 1 ? 's' : ''} ago`;
          } else {
            const months = Math.floor(diffInSeconds / 2592000);
            lastUpdated = `Last Verified: ${months} month${months !== 1 ? 's' : ''} ago`;
          }
        }
        
        let lastSyncStr = "Never";
        if (company.lastSyncSuccess) {
          lastSyncStr = new Date(company.lastSyncSuccess).toLocaleDateString();
        }

        const industry = company.categories?.[0]?.name;
        const subIndustry = company.categories?.[1]?.name;

        return (
          <div key={company.id} className={styles.card}>
            
            <div className={styles.banner}>
              <div className={styles.abstractShape1}></div>
              <div className={styles.abstractShape2}></div>
              
              <div className={styles.cardTopActions}>
                {company.status === "VERIFIED" || company.status === "ACTIVE" ? (
                  <div className={styles.verifiedBadge}>
                    <svg viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" strokeWidth="3" fill="none" style={{marginRight: 4}}>
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    VERIFIED
                  </div>
                ) : (
                  <div className={styles.unverifiedBadge}>
                    {company.status}
                  </div>
                )}
                
                <div style={{flex: 1}}></div>
                <div className={styles.completenessBadge}>
                  {company.completenessScore ? `${Math.round(company.completenessScore)}% Data` : 'No Data'}
                </div>
              </div>
            </div>
            
            <div className={styles.logoCircle}>
              {hasLogo ? (
                <Image src={company.logoUrl} alt={`${company.name} logo`} width={60} height={60} className={styles.logoImage} />
              ) : (
                <span className={styles.logoLetter}>{firstLetter}</span>
              )}
            </div>
            
            <div className={styles.content}>
              
              <div className={styles.titleRow}>
                <h3 className={styles.companyName}>{company.name}</h3>
              </div>
              
              {headquartersStr && (
                <div className={styles.locationRow}>
                  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" style={{marginRight: 4}}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span className={styles.truncateText} title={headquartersStr}>{headquartersStr}</span>
                </div>
              )}
              
              <div className={styles.tagsRow}>
                <div className={styles.categoryPill}>{company.isPublic ? "Public" : "Private"}</div>
                {industry && <div className={styles.categoryPill}>{industry}</div>}
                {subIndustry && <div className={styles.categoryPill}>{subIndustry}</div>}
              </div>
              
              <div className={styles.infoGrid}>
                {company.stockExchange && company.ticker && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Stock</span>
                    <span className={styles.infoValue}>{company.stockExchange}: {company.ticker}</span>
                  </div>
                )}
                {company.employees && company.employees !== "N/A" && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Employees</span>
                    <span className={styles.infoValue}>{company.employees}</span>
                  </div>
                )}
                {formatCurrency(company.revenue) && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Revenue</span>
                    <span className={styles.infoValue}>{formatCurrency(company.revenue)}</span>
                  </div>
                )}
                {formatCurrency(company.marketCap) && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Market Cap</span>
                    <span className={styles.infoValue}>{formatCurrency(company.marketCap)}</span>
                  </div>
                )}
                
                {/* Counts */}
                {(company._count?.drugRelations || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Products</span>
                    <span className={styles.infoValue}>{company._count?.drugRelations}</span>
                  </div>
                )}
                {(company._count?.trialRelations || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Trials</span>
                    <span className={styles.infoValue}>{company._count?.trialRelations}</span>
                  </div>
                )}
                {(company._count?.publications || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Publications</span>
                    <span className={styles.infoValue}>{company._count?.publications}</span>
                  </div>
                )}
                {(company._count?.patents || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Patents</span>
                    <span className={styles.infoValue}>{company._count?.patents}</span>
                  </div>
                )}
                {(company._count?.facilities || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Facilities</span>
                    <span className={styles.infoValue}>{company._count?.facilities}</span>
                  </div>
                )}
                {(company._count?.news || 0) > 0 && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>News</span>
                    <span className={styles.infoValue}>{company._count?.news}</span>
                  </div>
                )}
              </div>
              
              <div className={styles.cardFooter}>
                <div className={styles.footerInfoRow}>
                  <div className={styles.lastUpdated}>{lastUpdated} • Sync: {lastSyncStr}</div>
                </div>
                <div className={styles.actionRow}>
                  <div className={styles.secondaryActions}>
                    {company.website && (
                      <button className={styles.secondaryBtn} onClick={() => window.open(company.website, '_blank')} title="Website">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="2" y1="12" x2="22" y2="12"></line>
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                      </button>
                    )}
                    <button className={styles.secondaryBtn} title="Share">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </button>
                  </div>
                  <button 
                    className={styles.profileBtn}
                    onClick={(e) => navigateToProfile(e, company.slug)}
                  >
                    View Profile
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
              
            </div>
          </div>
        );
      })}
    </div>
  );
}
