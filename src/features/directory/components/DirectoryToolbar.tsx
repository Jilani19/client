import React from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const DirectoryToolbar = ({ total }: { total: number }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div className="text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{total}</span> Verified Entities
      </div>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-300 text-slate-700 text-sm rounded-md bg-white hover:bg-slate-50 transition-colors">
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-300 text-slate-700 text-sm rounded-md bg-white hover:bg-slate-50 transition-colors">
          <ArrowUpDown className="h-4 w-4" />
          Sort: Market Cap (Desc)
        </button>
      </div>
    </div>
  );
};
