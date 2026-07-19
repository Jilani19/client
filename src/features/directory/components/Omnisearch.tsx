import React from 'react';
import { Search } from 'lucide-react';

export const Omnisearch = ({ onSearch }: { onSearch: (query: string) => void }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto mb-8">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-slate-400" />
      </div>
      <input
        type="search"
        className="block w-full pl-10 pr-3 py-4 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-lg transition-shadow shadow-sm hover:shadow"
        placeholder="Search by Company Name, Ticker, LEI, or Clinical Trial NCT ID..."
        onChange={(e) => onSearch(e.target.value)}
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        <span className="text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">⌘K</span>
      </div>
    </div>
  );
};
