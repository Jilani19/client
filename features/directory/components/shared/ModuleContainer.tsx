"use client";

import React from 'react';
import { ProvenanceBadge } from '../ProvenanceBadge';
import { Download } from 'lucide-react';

export interface ModuleContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  onExport?: () => void;
  provenance?: {
    source: string;
    lastVerified?: string;
  };
}

export function ModuleContainer({ 
  title, 
  description, 
  children, 
  actions, 
  onExport, 
  provenance 
}: ModuleContainerProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
        <div>
          <h2 style={{ margin: '0 0 8px 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>{title}</h2>
          {description && <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>{description}</p>}
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {actions}
          {onExport && (
            <button 
              onClick={onExport}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '14px', color: '#475569', cursor: 'pointer', fontWeight: '500' }}
            >
              <Download size={16} /> Export
            </button>
          )}
        </div>
      </div>

      <div>
        {children}
      </div>

      {provenance && (
        <div style={{ marginTop: '16px' }}>
          <ProvenanceBadge source={provenance.source} lastVerified={provenance.lastVerified} />
        </div>
      )}
    </div>
  );
}
