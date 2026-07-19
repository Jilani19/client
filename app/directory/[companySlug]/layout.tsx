import React from "react";
import { CompanyHero } from "../../../features/directory/components/CompanyHero";
import { ProfileSidebar } from "../../../features/directory/components/ProfileSidebar";
import { intelligenceApi } from "../../../features/directory/services/intelligence.service";
import { notFound } from "next/navigation";
import styles from "./layout.module.css";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { buildCompanyStats } from "@/src/lib/companyStats";

export default async function CompanyProfileLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;

  let res;
  try {
    res = await intelligenceApi.getCompany(companySlug);
  } catch (error: any) {
    console.error("Layout Fetch Error:", error.message, error.response?.data);
    notFound();
  }

  const company = res?.data;
  const stats = buildCompanyStats(company);
  if (!company) notFound();

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.topNavigation}>
        <Link href="/directory" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to Directory
        </Link>
      </div>

      <div className={styles.heroSection}>
        <CompanyHero company={company} />
      </div>

      <div className={styles.metricsSection}>
        {/* We will build the exact metric cards here to match the design */}
        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}><span className={styles.iconRevenue}>💰</span></div>
            <div className={styles.metricData}>
                <div className={styles.metricValue}>{stats.revenue ?? "—"}</div>
                <div className={styles.metricLabel}>Revenue (2023)</div>
            </div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}><span className={styles.iconEmployees}>👥</span></div>
            <div className={styles.metricData}>
                <div className={styles.metricValue}>{stats.employees != null ? stats.employees.toLocaleString() : "—"}</div>
                <div className={styles.metricLabel}>Employees</div>
            </div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}><span className={styles.iconCountries}>🌍</span></div>
            <div className={styles.metricData}>
                <div className={styles.metricValue}>{stats.countries ?? "—"}</div>
                <div className={styles.metricLabel}>Countries</div>
            </div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}><span className={styles.iconTrials}>🔬</span></div>
            <div className={styles.metricData}>
                <div className={styles.metricValue}>{stats.clinicalTrials ?? "—"}</div>
                <div className={styles.metricLabel}>Clinical Trials</div>
            </div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricIconBox}><span className={styles.iconProducts}>💊</span></div>
            <div className={styles.metricData}>
                <div className={styles.metricValue}>{stats.products ?? "—"}</div>
                <div className={styles.metricLabel}>Products</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.lowerLayout}>
        <div className={styles.sidebarWrapper}>
          <ProfileSidebar company={company} />
        </div>
        
        <main className={styles.tabContentArea}>
          {children}
        </main>
      </div>
    </div>
  );
}
