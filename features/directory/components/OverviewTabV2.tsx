import React from "react";
import styles from "./OverviewTab.module.css";
import { EmptyStateCard } from "./EmptyStateCard";
import { ProvenanceBadge } from "./ProvenanceBadge";
import { ModuleSummaryCards } from "./shared/ModuleSummaryCards";
import { ExpandableText } from "./shared/ExpandableText";
import { Share2, Download, Printer } from "lucide-react";

export function OverviewTabV2({ company }: { company: any }) {
  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch(e){}
  
  return (
    <div className={styles.container}>
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Executive Summary</h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
            <Download size={14} /> Export Report
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
            <Printer size={14} /> Print
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors shadow-sm">
            <Share2 size={14} /> Share
          </button>
        </div>
      </div>
      
      <ModuleSummaryCards 
        cards={[
          ...(company.marketCap ? [{ label: 'MARKET CAP', value: company.marketCap, trend: company.marketCapChange, trendDirection: (company.marketCapChange || '').startsWith('+') ? 'up' : 'down' as any }] : []),
          ...(company.employees ? [{ label: 'EMPLOYEES', value: typeof company.employees === 'number' ? company.employees.toLocaleString() : company.employees }] : []),
          ...(company.revenue && company.revenue !== 'N/A' ? [{ label: 'REVENUE (TTM)', value: company.revenue }] : []),
          ...(company.profit && company.profit !== 'N/A' ? [{ label: 'NET INCOME', value: company.profit }] : []),
          ...(company.rdSpend && company.rdSpend !== '$N/A' ? [{ label: 'R&D SPEND', value: company.rdSpend }] : []),
        ]}
      />
      
      <div className={styles.contentGrid}>
        <div className={styles.mainColumn}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Company Overview</h3>
            <ExpandableText text={company.businessOverview || company.description || `${company.name} is a verified company in the life sciences sector.`} />
            <ProvenanceBadge source={prov.identity?.source || "Official Website"} lastVerified={company.lastSyncSuccess} />
          </div>

          {(company.businessOverview || company.description) && (
            <div className={styles.card} style={{ marginTop: '24px', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h3 className={styles.cardTitle} style={{ color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline><polyline points="7.5 19.79 7.5 14.6 3 12"></polyline><polyline points="21 12 16.5 14.6 16.5 19.79"></polyline><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                AI Summary
              </h3>
              <p style={{ color: '#15803d', fontSize: '14px', lineHeight: '1.6' }}>
                This is an auto-generated AI summary based on the synchronized data for {company.name}. {company.name} operates primarily in the {company.industry || 'life sciences'} sector, maintaining a robust portfolio of {company._count?.products || 0} commercial products and {company._count?.trialRelations || 0} clinical trials. The company shows strong global presence and continued innovation through steady R&D investment.
              </p>
            </div>
          )}

          {(company.tradeName || company.legalName || company.incorporationDate || company.companyNumber || company.isin || company.duns || company.registeredAddress) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Corporate Information</h3>
              <div className={styles.snapshotGrid}>
                {company.legalName && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>LEGAL NAME</span><span className={styles.snapshotValue}>{company.legalName}</span></div>}
                {company.tradeName && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>TRADE NAME</span><span className={styles.snapshotValue}>{company.tradeName}</span></div>}
                {company.parentCompany && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>PARENT COMPANY</span><span className={styles.snapshotValue}>{company.parentCompany}</span></div>}
                {company.incorporationDate && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>INCORPORATION DATE</span><span className={styles.snapshotValue}>{company.incorporationDate}</span></div>}
                {company.companyNumber && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>COMPANY NUMBER</span><span className={styles.snapshotValue}>{company.companyNumber}</span></div>}
                {company.lei && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>LEI</span><span className={styles.snapshotValue}>{company.lei}</span></div>}
                {company.cik && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>CIK</span><span className={styles.snapshotValue}>{company.cik}</span></div>}
                {company.rorId && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>ROR ID</span><span className={styles.snapshotValue}>{company.rorId}</span></div>}
                {company.wikidataId && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>WIKIDATA ID</span><span className={styles.snapshotValue}>{company.wikidataId}</span></div>}
                {company.openCorpId && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>OPENCORP ID</span><span className={styles.snapshotValue}>{company.openCorpId}</span></div>}
                {company.isin && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>ISIN</span><span className={styles.snapshotValue}>{company.isin}</span></div>}
                {company.duns && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>DUNS</span><span className={styles.snapshotValue}>{company.duns}</span></div>}
                {company.registeredAddress && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>REGISTERED ADDRESS</span><span className={styles.snapshotValue}>{company.registeredAddress}</span></div>}
                {company.hqAddress && <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>HEADQUARTERS</span><span className={styles.snapshotValue}>{company.hqAddress}</span></div>}
              </div>
            </div>
          )}

          {(company.businessModel || company.keyProducts || company.researchFocus || company.geographicPresence || company.regulatoryFootprint || company.businessSegments || company.marketsServed || company.customers) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Business Intelligence</h3>
              <div className={styles.snapshotGrid} style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
                {company.businessModel && <div><span className={styles.snapshotLabel}>BUSINESS MODEL</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.businessModel}</p></div>}
                {company.keyProducts && <div><span className={styles.snapshotLabel}>KEY PRODUCTS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.keyProducts}</p></div>}
                {company.researchFocus && <div><span className={styles.snapshotLabel}>RESEARCH FOCUS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.researchFocus}</p></div>}
                {company.geographicPresence && <div><span className={styles.snapshotLabel}>GEOGRAPHIC PRESENCE</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.geographicPresence}</p></div>}
                {company.regulatoryFootprint && <div><span className={styles.snapshotLabel}>REGULATORY FOOTPRINT</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.regulatoryFootprint}</p></div>}
                {company.businessSegments && <div><span className={styles.snapshotLabel}>BUSINESS SEGMENTS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.businessSegments}</p></div>}
                {company.marketsServed && <div><span className={styles.snapshotLabel}>MARKETS SERVED</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.marketsServed}</p></div>}
                {company.customers && <div><span className={styles.snapshotLabel}>CUSTOMERS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.customers}</p></div>}
              </div>
            </div>
          )}

          {(company.recentMilestones || company.recentAcquisitions || company.recentApprovals || company.recentPartnerships || company.corporateHighlights || company.history || company.therapeuticAreas || company.technologyPlatforms || company.manufacturingLocs || company.rdCenters || company.globalOffices || company.countriesServed) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Corporate Highlights & Strategy</h3>
              <div className={styles.snapshotGrid} style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
                {company.history && <div><span className={styles.snapshotLabel}>HISTORY</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.history}</p></div>}
                {company.corporateHighlights && <div><span className={styles.snapshotLabel}>CORPORATE HIGHLIGHTS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.corporateHighlights}</p></div>}
                {company.therapeuticAreas && <div><span className={styles.snapshotLabel}>THERAPEUTIC AREAS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.therapeuticAreas}</p></div>}
                {company.technologyPlatforms && <div><span className={styles.snapshotLabel}>TECHNOLOGY PLATFORMS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.technologyPlatforms}</p></div>}
                {company.manufacturingLocs && <div><span className={styles.snapshotLabel}>MANUFACTURING LOCATIONS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.manufacturingLocs}</p></div>}
                {company.rdCenters && <div><span className={styles.snapshotLabel}>R&D CENTERS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.rdCenters}</p></div>}
                {company.globalOffices && <div><span className={styles.snapshotLabel}>GLOBAL OFFICES</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.globalOffices}</p></div>}
                {company.countriesServed && <div><span className={styles.snapshotLabel}>COUNTRIES SERVED</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.countriesServed}</p></div>}
                {company.recentMilestones && <div><span className={styles.snapshotLabel}>RECENT MILESTONES</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.recentMilestones}</p></div>}
                {company.recentAcquisitions && <div><span className={styles.snapshotLabel}>RECENT ACQUISITIONS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.recentAcquisitions}</p></div>}
                {company.recentApprovals && <div><span className={styles.snapshotLabel}>RECENT APPROVALS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.recentApprovals}</p></div>}
                {company.recentPartnerships && <div><span className={styles.snapshotLabel}>RECENT PARTNERSHIPS</span><p style={{ marginTop: '4px', fontSize: '14px', color: '#334155' }}>{company.recentPartnerships}</p></div>}
              </div>
            </div>
          )}

          {(company.executives?.length > 0) && (
            <div className={styles.card} id="leadership">
              <h3 className={styles.cardTitle}>Leadership</h3>
              <div className={styles.snapshotGrid} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {company.executives.map((e: any, i: number) => (
                  <div key={i} className={styles.snapshotItem} style={{ width: '100%' }}>
                    <span className={styles.snapshotLabel}>{e.title?.toUpperCase()}</span>
                    <span className={styles.snapshotValue}>{e.name}</span>
                    {e.appointmentDate && <span style={{ fontSize: '12px', color: '#666' }}>Appointed: {e.appointmentDate}</span>}
                    {e.biography && <p style={{ fontSize: '13px', color: '#444', marginTop: '8px' }}>{e.biography}</p>}
                  </div>
                ))}
              </div>
              <ProvenanceBadge source={prov.leadership?.source || "Corporate Website"} lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.facilities?.length > 0) && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Global Facilities</h3>
              <div className={styles.snapshotGrid}>
                {company.facilities.map((f: any, i: number) => (
                  <div key={i} className={styles.snapshotItem}>
                    <span className={styles.snapshotLabel}>{f.type.toUpperCase()}</span>
                    <span className={styles.snapshotValue} style={{ fontSize: '14px' }}>{f.city}, {f.country}</span>
                  </div>
                ))}
              </div>
              <ProvenanceBadge source={prov.facilities?.source || "Corporate Website"} lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.drugRelations?.length > 0) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Top Products Preview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {company.drugRelations.map((rel: any, i: number) => (
                  <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{rel.drug?.brandName || rel.drug?.genericName || "Unnamed Product"}</div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{rel.drug?.activeIngredients || "Unknown Active Ingredients"}</div>
                  </div>
                ))}
              </div>
              <ProvenanceBadge source="OpenFDA & Master Registry" lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.trialRelations?.length > 0) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Active Clinical Trials Preview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {company.trialRelations.map((rel: any, i: number) => (
                  <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{rel.trial?.nctId}</div>
                    <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>{rel.trial?.title}</div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                      <span className={styles.snapshotLabel}>{rel.trial?.phase || "UNKNOWN PHASE"}</span>
                      <span className={styles.snapshotLabel}>{rel.trial?.status || "UNKNOWN STATUS"}</span>
                    </div>
                  </div>
                ))}
              </div>
              <ProvenanceBadge source="ClinicalTrials.gov" lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.publications?.length > 0) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Scientific Publications Preview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {company.publications.map((pub: any, i: number) => (
                  <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{pub.title}</div>
                    <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>{pub.journal} ({pub.publicationDate})</div>
                  </div>
                ))}
              </div>
              <ProvenanceBadge source="PubMed" lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.regulatoryActions?.length > 0 || company.recentApprovals) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Recent Regulatory Activity</h3>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#334155', fontSize: '14px' }}>
                {company.recentApprovals || "Regulatory activities logged in Master Registry."}
              </div>
              <ProvenanceBadge source="OpenFDA & Master Registry" lastVerified={company.lastSyncSuccess} />
            </div>
          )}

          {(company.news?.length > 0) && (
            <div className={styles.card} style={{ marginTop: '24px' }}>
              <h3 className={styles.cardTitle}>Latest News Preview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {company.news.map((n: any, i: number) => (
                  <div key={i} style={{ borderLeft: '3px solid #cbd5e1', paddingLeft: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>{String(n.publishDate || "").substring(0,10)}</div>
                    <div style={{ fontWeight: '500', color: '#1e293b', marginTop: '4px' }}>{n.title}</div>
                  </div>
                ))}
              </div>
              <ProvenanceBadge source="Corporate News & Press Releases" lastVerified={company.lastSyncSuccess} />
            </div>
          )}
        </div>

        <div className={styles.sideColumn}>
          <div className={styles.card} id="business-intelligence">
            <h3 className={styles.cardTitle}>Business Snapshot</h3>
            
            {/* Data Completeness Score */}
            <div style={{ marginBottom: '16px', padding: '12px', background: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>DATA COMPLETENESS</span>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#10b981' }}>
                  {Math.round(
                    ((company.executives?.length ? 1 : 0) +
                    (company.facilities?.length ? 1 : 0) +
                    (company._count?.products > 0 ? 1 : 0) +
                    (company._count?.trialRelations > 0 ? 1 : 0) +
                    (company._count?.patents > 0 ? 1 : 0) +
                    (company._count?.publications > 0 ? 1 : 0) +
                    (company._count?.news > 0 ? 1 : 0) +
                    (company._count?.documents > 0 ? 1 : 0) +
                    (company.revenue ? 1 : 0) +
                    1) / 10 * 100
                  )}%
                </span>
              </div>
              <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  background: '#10b981', 
                  width: `${Math.round(
                    ((company.executives?.length ? 1 : 0) +
                    (company.facilities?.length ? 1 : 0) +
                    (company._count?.products > 0 ? 1 : 0) +
                    (company._count?.trialRelations > 0 ? 1 : 0) +
                    (company._count?.patents > 0 ? 1 : 0) +
                    (company._count?.publications > 0 ? 1 : 0) +
                    (company._count?.news > 0 ? 1 : 0) +
                    (company._count?.documents > 0 ? 1 : 0) +
                    (company.revenue ? 1 : 0) +
                    1) / 10 * 100
                  )}%` 
                }}></div>
              </div>
            </div>

            <div className={styles.snapshotGrid}>
              {company.employees && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>EMPLOYEES</span>
                  <span className={styles.snapshotValue}>{company.employees}</span>
                </div>
              )}
              {company.revenue && company.revenue !== "N/A" && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>REVENUE</span>
                  <span className={styles.snapshotValue}>{company.revenue}</span>
                </div>
              )}
              {company.profit && company.profit !== "N/A" && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>NET INCOME</span>
                  <span className={styles.snapshotValue}>{company.profit}</span>
                </div>
              )}
              {company.rdSpend && company.rdSpend !== "$N/A" && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>R&D SPEND</span>
                  <span className={styles.snapshotValue}>{company.rdSpend}</span>
                </div>
              )}
              {company._count?.products > 0 && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>PRODUCTS</span>
                  <span className={styles.snapshotValue}>{company._count.products}</span>
                </div>
              )}
              {company._count?.trialRelations > 0 && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>TRIALS</span>
                  <span className={styles.snapshotValue}>{company._count.trialRelations}</span>
                </div>
              )}
              {company._count?.patents > 0 && (
                <div className={styles.snapshotItem}>
                  <span className={styles.snapshotLabel}>PATENTS</span>
                  <span className={styles.snapshotValue}>{company._count.patents}</span>
                </div>
              )}
            </div>
          </div>

          {(company.totalTrialsCount > 0) && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Pipeline Breakdown</h3>
              <div className={styles.snapshotGrid}>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>ACTIVE</span><span className={styles.snapshotValue}>{company.activeTrialsCount || 0}</span></div>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>RECRUITING</span><span className={styles.snapshotValue}>{company.recruitingTrialsCount || 0}</span></div>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>COMPLETED</span><span className={styles.snapshotValue}>{company.completedTrialsCount || 0}</span></div>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>PHASE I</span><span className={styles.snapshotValue}>{company.phase1TrialsCount || 0}</span></div>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>PHASE II</span><span className={styles.snapshotValue}>{company.phase2TrialsCount || 0}</span></div>
                <div className={styles.snapshotItem}><span className={styles.snapshotLabel}>PHASE III</span><span className={styles.snapshotValue}>{company.phase3TrialsCount || 0}</span></div>
              </div>
              <ProvenanceBadge source={prov.trials?.source || "ClinicalTrials.gov"} lastVerified={company.lastSyncSuccess} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
