import React from 'react';

interface EmptyStateCardProps {
  moduleName: string;
  audits?: any[];
  sourceAttempt?: string;
  lastSync?: string;
  nextSync?: string;
}

export function EmptyStateCard({ moduleName, audits, sourceAttempt, lastSync, nextSync }: EmptyStateCardProps) {
  if (audits && audits.length > 0) {
    return (
      <div style={{
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '24px',
        backgroundColor: '#f8fafc',
        marginTop: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ color: '#64748b' }}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3 style={{ margin: '0', fontSize: '1.1rem', color: '#0f172a' }}>
            Verified: No Public Data Available
          </h3>
        </div>
        
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>
          Every configured API and official source was exhausted. No public records were found for this module.
        </p>

        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '16px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Sources Attempted
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {audits.map((audit: any, index: number) => (
              <div key={index} style={{ paddingBottom: '12px', borderBottom: index < audits.length - 1 ? '1px dashed #e2e8f0' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ color: audit.httpStatus >= 200 && audit.httpStatus < 300 ? '#10b981' : '#ef4444' }}>✓</span>
                  <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>{audit.source}</strong>
                  <span style={{ fontSize: '0.8rem', color: '#64748b', marginLeft: 'auto' }}>
                    HTTP {audit.httpStatus} • {audit.recordsReturned} Records
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', paddingLeft: '22px' }}>
                  <div style={{ wordBreak: 'break-all', marginBottom: '2px' }}>{audit.requestUrl}</div>
                  <div>Alias Used: <em>{audit.aliasUsed}</em></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      border: '1px dashed #e2e8f0',
      borderRadius: '8px',
      padding: '24px',
      backgroundColor: '#f8fafc',
      textAlign: 'center',
      marginTop: '16px',
      marginBottom: '16px'
    }}>
      <div style={{ color: '#94a3b8', marginBottom: '8px' }}>
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block' }}>
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem', color: '#475569' }}>
        No verified {moduleName} currently available.
      </h3>
      <p style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#94a3b8' }}>
        {sourceAttempt ? `Primary source (${sourceAttempt}) checked.` : 'Pending automated multi-source audit.'}
      </p>
      
      {(lastSync || nextSync) && (
        <div style={{ display: 'inline-flex', gap: '16px', marginTop: '8px', padding: '8px 16px', background: '#fff', borderRadius: '4px', border: '1px solid #e2e8f0', fontSize: '0.75rem', color: '#64748b' }}>
          {lastSync && <div suppressHydrationWarning><strong>Last Checked:</strong> {new Date(lastSync).toLocaleString()}</div>}
          {nextSync && <div><strong>Next Sync:</strong> {nextSync}</div>}
        </div>
      )}
    </div>
  );
}
