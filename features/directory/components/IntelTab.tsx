import React from "react";
import styles from "./OverviewTab.module.css";
import { ProvenanceBadge } from "./ProvenanceBadge";

export function IntelTab({ company }: { company: any }) {
  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch(e){}

  const publications = company.publications || [];
  const patents = company.patents || [];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Research & Intelligence</h2>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainColumn}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Recent Publications</h3>
            {publications.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                {publications.slice(0, 10).map((p: any, i: number) => (
                  <div key={i} style={{ padding: '12px', border: '1px solid #eef2f6', borderRadius: '8px' }}>
                    <h4 style={{ margin: 0, fontSize: '15px', color: '#111827' }}>{p.title}</h4>
                    <p style={{ margin: '4px 0', fontSize: '13px', color: '#6b7280' }}>{p.authors}</p>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#3b82f6', marginTop: '8px' }}>
                      <span>{p.journal}</span>
                      <span>{p.publicationDate}</span>
                    </div>
                  </div>
                ))}
                <ProvenanceBadge source={prov.publications?.source} lastVerified={prov.publications?.lastVerified} />
              </div>
            ) : (
              <p className={styles.descriptionText}>No verified publications found.</p>
            )}
          </div>
        </div>
        
        <div className={styles.sideColumn}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Patents</h3>
            {patents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {patents.slice(0, 5).map((p: any, i: number) => (
                  <div key={i} style={{ padding: '8px', border: '1px solid #eef2f6', borderRadius: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#111827' }}>{p.patentNumber}</span>
                    <p style={{ margin: '4px 0', fontSize: '13px', color: '#6b7280' }}>{p.title}</p>
                  </div>
                ))}
                <ProvenanceBadge source={prov.patents?.source} lastVerified={prov.patents?.lastVerified} />
              </div>
            ) : (
              <p className={styles.descriptionText}>No verified patents found.</p>
            )}
          </div>
          
          <div className={styles.card} style={{ marginTop: '24px' }}>
            <h3 className={styles.cardTitle}>News & Reports</h3>
            {(company.news?.length > 0 || company.documents?.length > 0) ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {company.news?.slice(0, 5).map((n: any, i: number) => (
                  <div key={`news-${i}`} style={{ padding: '8px', border: '1px solid #eef2f6', borderRadius: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#3b82f6' }}>NEWS • {n.date}</span>
                    <p style={{ margin: '4px 0', fontSize: '13px', color: '#111827' }}>{n.title}</p>
                  </div>
                ))}
                {company.documents?.slice(0, 5).map((d: any, i: number) => (
                  <div key={`doc-${i}`} style={{ padding: '8px', border: '1px solid #eef2f6', borderRadius: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#10b981' }}>DOCUMENT • {d.category}</span>
                    <p style={{ margin: '4px 0', fontSize: '13px', color: '#111827' }}>{d.title}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.descriptionText}>No verified news or reports found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
