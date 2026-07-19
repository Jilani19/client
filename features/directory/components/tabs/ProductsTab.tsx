"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function ApprovalBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  const isApproved = s === "approved" || s === "marketed";
  return (
    <span style={{
      padding: "2px 8px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
      background: isApproved ? "#d1fae5" : "#f1f5f9",
      color: isApproved ? "#065f46" : "#475569",
      border: isApproved ? "1px solid #a7f3d0" : "1px solid #e2e8f0",
    }}>
      {status || "Unknown"}
    </span>
  );
}

export function ProductsTab({
  company,
  title,
  description,
  moduleName,
}: {
  company: any;
  title?: string;
  description?: string;
  moduleName?: string;
}) {
  const [selected, setSelected] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [areaFilter, setAreaFilter] = useState("All");

  const drugs: any[] = company.drugs || [];

  const approved     = drugs.filter(d => (d.approvalStatus || "").toLowerCase() === "approved").length;
  const pipeline     = drugs.filter(d => (d.approvalStatus || "").toLowerCase() !== "approved").length;
  const uniqueAreas  = Array.from(new Set(drugs.map(d => d.therapeuticArea).filter(Boolean)));

  if (!drugs || drugs.length === 0) {
    return (
      <ModuleContainer title={title || "Commercial Products Directory"}>
        <EmptyStateCard
          moduleName={moduleName || "Commercial Products"}
          sourceAttempt="FDA Orange Book, EMA"
          lastSync={company.lastSyncSuccess}
        />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch (e) {}

  const statuses = ["All", ...Array.from(new Set(drugs.map(d => d.approvalStatus).filter(Boolean)))];
  const areas    = ["All", ...uniqueAreas];

  const filtered = drugs.filter(d => {
    const statusOk = statusFilter === "All" || d.approvalStatus === statusFilter;
    const areaOk   = areaFilter   === "All" || d.therapeuticArea === areaFilter;
    return statusOk && areaOk;
  });

  const columns: Column<any>[] = [
    {
      key: "brandName",
      label: "Brand Name",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px" }}>{row.brandName || row.genericName || "—"}</span>,
    },
    {
      key: "genericName",
      label: "Generic / Active Ingredient",
      sortable: true,
      render: (row) => <span style={{ color: "#475569", fontSize: "13px" }}>{row.genericName || row.activeIngredients || "—"}</span>,
    },
    {
      key: "therapeuticArea",
      label: "Therapeutic Area",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#ede9fe", color: "#5b21b6", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.therapeuticArea || "General"}
        </span>
      ),
    },
    {
      key: "approvalStatus",
      label: "Status",
      sortable: true,
      render: (row) => <ApprovalBadge status={row.approvalStatus} />,
    },
    {
      key: "approvalYear",
      label: "Approval Year",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.approvalYear || "—"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Brand Name,Generic Name,Therapeutic Area,Status,Approval Year";
    const rows = filtered.map(d =>
      `"${d.brandName || ""}","${d.genericName || ""}","${d.therapeuticArea || ""}","${d.approvalStatus || ""}","${d.approvalYear || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company.slug || "company"}-products.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title={title || "Commercial Products Directory"}
      description={description || `${drugs.length} verified products · ${filtered.length} shown after filters`}
      provenance={{ source: prov.drugs?.source || "FDA Orange Book & EMA", lastVerified: company.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL PRODUCTS",     value: drugs.length,    color: "#6366f1" },
          { label: "APPROVED",           value: approved,        color: "#10b981" },
          { label: "IN PIPELINE",        value: pipeline,        color: "#f59e0b" },
          { label: "THERAPEUTIC AREAS",  value: uniqueAreas.length, color: "#3b82f6" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "6px" }}>{card.label}</div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>STATUS</label>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>THERAPEUTIC AREA</label>
          <select
            value={areaFilter}
            onChange={e => setAreaFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {areas.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        {(statusFilter !== "All" || areaFilter !== "All") && (
          <button
            onClick={() => { setStatusFilter("All"); setAreaFilter("All"); }}
            style={{ alignSelf: "flex-end", padding: "6px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "12px", color: "#64748b", cursor: "pointer", background: "#fff" }}
          >
            Clear
          </button>
        )}
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["brandName", "genericName", "activeIngredients", "therapeuticArea", "approvalStatus"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.brandName || selected?.genericName || "Product Details"}
        subtitle={selected?.therapeuticArea}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Product Details</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Brand Name",          selected.brandName],
                  ["Generic Name",        selected.genericName],
                  ["Active Ingredients",  selected.activeIngredients],
                  ["Therapeutic Area",    selected.therapeuticArea],
                  ["Status",             selected.approvalStatus],
                  ["Approval Year",       selected.approvalYear],
                  ["NDA/BLA Number",      selected.applicationNumber],
                  ["Manufacturer",        selected.manufacturer],
                  ["Dosage Form",         selected.dosageForm],
                  ["Route",              selected.route],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.description && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Description</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: 1.6 }}>{selected.description}</p>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
