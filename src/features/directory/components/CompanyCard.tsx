import React from 'react';
import Link from 'next/link';

interface CompanyCardProps {
  company: {
    slug: string;
    legalName: string;
    brandName?: string;
    status: string;
    cik?: string;
    lei?: string;
  };
  metrics?: {
    revenue?: number;
    employees?: number;
    marketCap?: number;
    trials?: number;
    products?: number;
  };
}

export const CompanyCard = ({ company, metrics }: CompanyCardProps) => {
  const formatCurrency = (val?: number) => {
    if (!val) return 'N/A';
    if (val >= 1e9) return `$${(val / 1e9).toFixed(1)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(1)}M`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <Link href={`/directory/${company.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
              {company.brandName || company.legalName}
            </h3>
            {company.brandName && (
              <p className="text-xs text-slate-500 line-clamp-1">{company.legalName}</p>
            )}
          </div>
          {company.status === 'ACTIVE' && (
            <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider rounded-full">
              Verified
            </span>
          )}
        </div>

        <div className="flex-1">
          <div className="flex gap-2 mb-4">
            <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">Pharma</span>
            <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">Public</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 mt-auto">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wide">Revenue</p>
            <p className="font-mono text-sm font-medium text-slate-900">{formatCurrency(metrics?.revenue)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wide">Pipeline</p>
            <p className="font-mono text-sm font-medium text-slate-900">{metrics?.trials || 0} Trials</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
