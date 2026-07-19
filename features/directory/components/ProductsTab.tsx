"use client";
import React, { useState } from "react";
import styles from "./OverviewTab.module.css";
import { ProvenanceBadge } from "./ProvenanceBadge";
import { ModuleFilters } from "./shared/ModuleFilters";
import { DetailDrawer } from "./shared/DetailDrawer";
import { ModuleSummaryCards } from "./shared/ModuleSummaryCards";
import { buildCompanyStats } from "@/src/lib/companyStats";
import { PremiumDataTable } from "./PremiumDataTable";
import { LayoutGrid, List } from "lucide-react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export function ProductsTab({ company }: { company: any }) {
  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch(e){}

  const drugs = company.drugs || [];
  const [selectedDrug, setSelectedDrug] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilterClick = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  };
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="flex items-center justify-between w-full">
          <h2 className={styles.title}>Commercial Products</h2>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'cards' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <ModuleSummaryCards 
        cards={[
          { label: 'TOTAL PRODUCTS', value: buildCompanyStats(company).products }
        ]} 
      />

      <ModuleFilters 
        filterOptions={[
          { key: 'approvalStatus', label: 'Approval Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'APPROVED', 'INVESTIGATIONAL'] }
        ]} 
      />
      
      {drugs.length > 0 ? (
        <div className={styles.card}>
          {viewMode === 'cards' ? (
            <div className={styles.snapshotGrid}>
              {drugs.map((d: any, i: number) => (
                <div 
                  key={i} 
                  className={`${styles.snapshotItem} cursor-pointer hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200`}
                  onClick={() => setSelectedDrug(d)}
                >
                  <span className={styles.snapshotLabel}>{d.status || 'APPROVED'}</span>
                  <span className={styles.snapshotValue} style={{ fontSize: '15px' }}>{d.name}</span>
                  <span style={{ fontSize: '12px', color: '#666', marginTop: '4px', display: 'block' }}>{d.activeIngredient}</span>
                </div>
              ))}
            </div>
          ) : (
            <PremiumDataTable 
              data={drugs}
              title="Products Directory"
              searchableKeys={['name', 'activeIngredient', 'status']}
              columns={[
                { key: 'name', header: 'Product Name' },
                { key: 'activeIngredient', header: 'Active Ingredient' },
                { key: 'status', header: 'Status' }
              ]}
              onRowClick={(item) => setSelectedDrug(item)}
            />
          )}
          <ProvenanceBadge 
            source={prov.products?.source || "OpenFDA"} 
            lastVerified={company.lastSyncSuccess} 
            recordCount={buildCompanyStats(company).products}
          />
        </div>
      ) : (
        <div className={styles.card}>
          <p className={styles.descriptionText}>No verified commercial products available.</p>
        </div>
      )}
      
      <DetailDrawer 
        isOpen={!!selectedDrug} 
        onClose={() => setSelectedDrug(null)}
        title={selectedDrug?.name || "Product Details"}
        subtitle={selectedDrug?.activeIngredient}
      >
        {selectedDrug && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-2">Drug Overview</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-500 block">Status</span>
                  <span className="font-medium">{selectedDrug.status || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Active Ingredient</span>
                  <span className="font-medium">{selectedDrug.activeIngredient || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">NDC Code</span>
                  <span className="font-medium">{selectedDrug.ndcCode || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
