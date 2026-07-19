"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./ProfileSidebar.module.css";
import { Download } from "lucide-react";
import { buildCompanyStats } from "@/src/lib/companyStats";

const MODULES = [
  { id: "overview", label: "Overview", icon: "📊" },
  { id: "business-intelligence", label: "Business Intelligence", icon: "📈" },
  { id: "products", label: "Commercial Products", icon: "💊", badge: "drugs" },
  { id: "pipeline", label: "Pipeline", icon: "🧪" },
  { id: "clinical-trials", label: "Clinical Trials", icon: "🔬", badge: "clinicalTrials" },
  { id: "financials", label: "Financial Intelligence", icon: "💰" },
  { id: "leadership", label: "Executive Leadership", icon: "👥", badge: "executives" },
  { id: "manufacturing", label: "Global Facilities", icon: "🏭", badge: "facilities" },
  { id: "publications", label: "Scientific Publications", icon: "📄", badge: "publications" },
  { id: "patents", label: "Patents", icon: "📜", badge: "patents" },
  { id: "regulatory", label: "Regulatory", icon: "🏛️", badge: "regulatoryActions" },
  { id: "documents", label: "Documents", icon: "📑", badge: "documents" },
  { id: "news", label: "News", icon: "📰", badge: "news" },
  { id: "company-network", label: "Relationships", icon: "🕸️", badge: "relationships" },
  { id: "contacts", label: "Contacts", icon: "📞" },
];

export function ProfileSidebar({ company }: { company: any }) {
  const pathname = usePathname();
  const stats = buildCompanyStats(company);

  const getBadgeCount = (key: string) => {
    // stats keys match the required metric names
    return (stats as any)[key] ?? 0;
  };

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.navMenu}>
        {MODULES.map((mod) => {
          const badgeCount = mod.badge ? getBadgeCount(mod.badge) : null;
          const displayLabel = badgeCount ? `${mod.label} (${badgeCount})` : mod.label;
          
          // Determine if active based on URL
          const isActive = pathname.includes(`/directory/${company.slug}/${mod.id}`);
          
          return (
            <Link 
              key={mod.id} 
              href={`/directory/${company.slug}/${mod.id}`}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              <div className={styles.navLeft}>
                <span className={styles.navIcon}>{mod.icon}</span>
                <span className={styles.navLabel}>{displayLabel}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className={styles.divider}></div>

      <button className={styles.downloadButton}>
        <div className={styles.downloadText}>
          <span className={styles.downloadTitle}>Download Profile</span>
          <span className={styles.downloadSub}>Full company report (PDF)</span>
        </div>
        <Download size={18} className={styles.downloadIcon} />
      </button>
    </aside>
  );
}
