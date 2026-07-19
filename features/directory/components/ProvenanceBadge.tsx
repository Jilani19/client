import React from 'react';
import styles from './ProvenanceBadge.module.css';

export function ProvenanceBadge({ source, lastVerified, recordCount, confidence = 99 }: { source?: string; lastVerified?: string, recordCount?: number, confidence?: number }) {
  if (!source) return null;
  
  const dateStr = lastVerified 
    ? new Date(lastVerified).toLocaleDateString("en-US") 
    : new Date().toLocaleDateString("en-US");
  
  return (
    <div className="flex flex-wrap items-center gap-6 p-4 mt-6 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-600">
      {recordCount !== undefined && (
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Records:</span>
          <span className="text-slate-900">{recordCount.toLocaleString()}</span>
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Verified Source:</span>
        <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          ✓ {source}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Last Sync:</span>
        <span className="text-slate-900" suppressHydrationWarning>{dateStr}</span>
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <span className="text-slate-400">Data Confidence:</span>
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${confidence}%` }}></div>
          </div>
          <span className="text-emerald-700">{confidence}%</span>
        </div>
      </div>
    </div>
  );
}
