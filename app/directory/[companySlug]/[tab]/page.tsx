import React from "react";
import { intelligenceApi } from "../../../../features/directory/services/intelligence.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "./Tab.module.css";

import { OverviewTab } from "../../../../features/directory/components/OverviewTab";

import { TrialsTab } from "../../../../features/directory/components/tabs/TrialsTab";
import { FacilitiesTab } from "../../../../features/directory/components/tabs/FacilitiesTab";
import { FinancialsTab } from "@/features/directory/components/tabs/FinancialsTab";
import { LeadershipTab } from "@/features/directory/components/tabs/LeadershipTab";
import { PatentsTab } from "../../../../features/directory/components/tabs/PatentsTab";
import { NewsTab } from "@/features/directory/components/tabs/NewsTab";
import { PublicationsTab } from "../../../../features/directory/components/tabs/PublicationsTab";
import { ContactsTab } from "../../../../features/directory/components/tabs/ContactsTab";
import { TimelineTab } from "../../../../features/directory/components/tabs/TimelineTab";
import { ProductsTab } from "../../../../features/directory/components/tabs/ProductsTab";
import { IntelTab } from "../../../../features/directory/components/IntelTab";
import { OverviewTabV2 } from "../../../../features/directory/components/OverviewTabV2";
import { GeographicTab, CompetitiveLandscapeTab, PartnershipsTab, CompanyNetworkTab, InnovationTab } from "../../../../features/directory/components/tabs/V2Tabs";
import { RegulatoryTab } from "../../../../features/directory/components/tabs/RegulatoryTab";
import { DocumentsTab } from "../../../../features/directory/components/tabs/DocumentsTab";
import { EmptyStateCard } from "../../../../features/directory/components/EmptyStateCard";
import { DataProvenanceBanner } from "../../../../features/directory/components/DataProvenanceBanner";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CompanyTabPage(props: {
  params: Promise<{ companySlug: string; tab: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { companySlug, tab } = await props.params;
  const searchParams = props.searchParams ? await props.searchParams : {};

  // 1. Fetch base company for overview/badges
  let res;
  try {
    res = await intelligenceApi.getCompany(companySlug);
  } catch (error: any) {
    console.error("Page Fetch Error:", error.message, error.response?.data);
    notFound();
  }

  const company = res?.data;
  
  if (!company) {
    return <div className={styles.tabContent}>Company data not found.</div>;
  }

  // 2. Fetch independent tab data
  let tabData: any = null;
  let tabMeta: any = null;

  try {
    const tabRes = await intelligenceApi.getTab(companySlug, tab, searchParams);
    // The API returns { data: [...], metadata: {...} }. Unwrap the inner data array.
    tabData = tabRes?.data?.data;
    tabMeta = tabRes?.metadata;
  } catch (e: any) {
    console.warn(`Could not fetch independent data for tab: ${tab}`, e.message);
  }
  
  // Calculate source count based on non-empty arrays
  const sourceCount = [
    company._count?.drugs, 
    company._count?.clinicalTrials,
    company._count?.facilities, 
    company._count?.financials, 
    company._count?.patents, 
    company._count?.publications, 
    company._count?.regulatoryActions,
    company._count?.contacts
  ].filter(val => val && val > 0).length + 3; // +3 for basic identity sources

  const renderTab = () => {
    switch(tab) {
      case "timeline":
        return <TimelineTab company={{...company, recentMilestones: tabData || []}} />;
      case "overview":
        return <OverviewTabV2 company={company} />;
      case "innovation":
        return <InnovationTab company={company} />;
      case "products":
        return <ProductsTab company={{...company, drugs: tabData?.drugs || tabData || []}} />;
      case "pipeline":
        // Pipeline: use tabData from /pipeline endpoint if available
        // tabData could be an array of companyPipelineAsset rows or drugs array
        const pipelineItems = Array.isArray(tabData) ? tabData :
          (Array.isArray(tabData?.drugs) ? tabData.drugs : []);
        // Map pipeline asset fields to drug fields if needed
        const pipelineDrugs = pipelineItems.map((d: any) => ({
          ...d,
          brandName: d.brandName || d.name || d.assetName || d.genericName,
          approvalStatus: d.approvalStatus || d.phase || d.clinicalStage || d.stage || 'Investigational',
          therapeuticArea: d.therapeuticArea || d.indication || null,
          genericName: d.genericName || d.molecule || null,
        })).filter((d: any) => d.brandName); // only items with a name
        return (
          <ProductsTab 
            company={{...company, drugs: pipelineDrugs}} 
            title="Investigational Pipeline"
            description={pipelineDrugs.length > 0 ? `${pipelineDrugs.length} pipeline assets` : "No pipeline assets found"}
            moduleName="Pipeline Candidates"
          />
        );
      case "clinical-trials":
        return <TrialsTab company={{...company, clinicalTrials: tabData || []}} />;
      case "manufacturing":
        return (
          <>
            <FacilitiesTab company={{...company, facilities: tabData?.facilities || []}} />
            <div style={{ marginTop: '32px' }}><GeographicTab company={company} /></div>
          </>
        );
      case "financials":
        // FinancialsTab reads from company.marketCap, company.revenue etc directly
        // tabData is { marketCap, revenue, ... } object from backend — spread it in
        return <FinancialsTab company={{...company, ...(tabData || {})}} />;
      case "business-intelligence":
      case "research":
        return <IntelTab company={company} />;
      case "company-network":
        return <CompanyNetworkTab company={company} />;
      case "partnerships":
        return <PartnershipsTab company={company} />;
      case "competitors":
        return <CompetitiveLandscapeTab company={{...company, competitorsAsSource: tabData || []}} />;
      case "leadership":
        return <LeadershipTab company={company} executives={tabData || []} />;
      case "regulatory":
        // tabData is now an array of companyRegulatoryAction rows with actionType/agency/issueDate
        return <RegulatoryTab company={company} warningLetters={tabData || []} />;
      case "documents":
        return <DocumentsTab company={company} documents={tabData || []} />;
      case "news":
        return <NewsTab company={company} news={tabData || []} />;
      case "contacts":
        // tabData is an array fetched from /contacts endpoint
        return <ContactsTab contacts={tabData || []} company={company} />;
      case "publications":
        return <PublicationsTab company={company} publications={tabData || []} />;
      case "patents":
        return <PatentsTab company={company} patents={tabData || []} />;
      default:
        return (
          <div>
            <h2 className={styles.title}>{tab.replace("-", " ").toUpperCase()}</h2>
            <EmptyStateCard moduleName={tab.replace("-", " ")} />
          </div>
        );
    }
  };

  // Parse Provenance and Sync Info
  const provenance = tabMeta?.provenance || company.provenance;
  let parsedProvenance = typeof provenance === 'string' ? {} : (provenance || {});
  try {
    if (typeof provenance === 'string') {
      parsedProvenance = JSON.parse(provenance);
    }
  } catch(e) {}
  
  const dataSources = parsedProvenance.source || Object.values(parsedProvenance).join(", ") || "Validated Database Sources";

  const lastSynced = parsedProvenance.lastSynced 
    ? new Date(parsedProvenance.lastSynced).toLocaleDateString()
    : new Date().toISOString().substring(0, 10);
    
  const completenessScore = company.completenessScore ? `${company.completenessScore}%` : "Pending";

  return (
    <>
      <DataProvenanceBanner 
        sourceCount={sourceCount} 
        lastUpdated={lastSynced} 
        verificationStatus={company.status || "VERIFIED"} 
        dataSources={dataSources}
        completenessScore={completenessScore}
      />
      {renderTab()}
      
      {/* Simple Server Pagination Display (If metadata exists) */}
      {tabMeta?.pagination && tabMeta.pagination.totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '24px' }}>
          <div style={{ color: '#64748b', fontSize: '14px' }}>
            Showing page {tabMeta.pagination.page} of {tabMeta.pagination.totalPages} ({tabMeta.pagination.total} total items)
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {tabMeta.pagination.page > 1 && (
              <Link 
                href={`?${new URLSearchParams({...searchParams as any, page: String(tabMeta.pagination.page - 1)}).toString()}`}
                style={{ padding: '8px 16px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '14px', color: '#0f172a', textDecoration: 'none' }}
              >
                Previous
              </Link>
            )}
            {tabMeta.pagination.page < tabMeta.pagination.totalPages && (
              <Link 
                href={`?${new URLSearchParams({...searchParams as any, page: String(tabMeta.pagination.page + 1)}).toString()}`}
                style={{ padding: '8px 16px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '14px', color: '#0f172a', textDecoration: 'none', background: '#f8fafc' }}
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
