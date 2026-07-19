import React from 'react';

export const DirectoryFilters = () => {
  return (
    <div className="w-64 flex-shrink-0 pr-6 border-r border-slate-200 hidden md:block">
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Industry Sector</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" defaultChecked />
            <span className="text-sm text-slate-700">Pharmaceuticals (45)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Biotechnology (32)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Medical Devices (23)</span>
          </label>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Market Cap</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Mega Cap (&gt;$200B)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Large Cap ($10B-$200B)</span>
          </label>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Clinical Phase</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Phase III Active</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
            <span className="text-sm text-slate-700">Phase II Active</span>
          </label>
        </div>
      </div>
    </div>
  );
};
