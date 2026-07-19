"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

export function FacilitiesTab({ company }: { company: any }) {
  const [selected, setSelected] = useState<any>(null);
  const [typeFilter, setTypeFilter] = useState("All");
  const [countryFilter, setCountryFilter] = useState("All");

  const facilities: any[] = company.facilities || [];

  if (!facilities || facilities.length === 0) {
    return (
      <ModuleContainer title="Global Manufacturing & Operations">
        <EmptyStateCard moduleName="Global Facilities" sourceAttempt="FDA Drug Establishments & Corporate Reports" lastSync={company.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch (e) {}

  const types     = ["All", ...Array.from(new Set(facilities.map(f => f.type).filter(Boolean)))];
  const countries = ["All", ...Array.from(new Set(facilities.map(f => f.country).filter(Boolean))).sort()];

  const manufacturing = facilities.filter(f => /manufactur|production/i.test(f.type || "")).length;
  const research      = facilities.filter(f => /research|r&d|lab/i.test(f.type || "")).length;
  const uniqueCountries = new Set(facilities.map(f => f.country).filter(Boolean)).size;

  const filtered = facilities.filter(f => {
    const typeOk    = typeFilter    === "All" || f.type    === typeFilter;
    const countryOk = countryFilter === "All" || f.country === countryFilter;
    return typeOk && countryOk;
  });

  const columns: Column<any>[] = [
    {
      key: "name",
      label: "Facility Name",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px" }}>{row.name || "Unnamed Facility"}</span>,
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#ede9fe", color: "#5b21b6", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.type || "Facility"}
        </span>
      ),
    },
    {
      key: "city",
      label: "City",
      sortable: true,
      render: (row) => <span style={{ color: "#475569", fontSize: "13px" }}>{row.city || "—"}</span>,
    },
    {
      key: "country",
      label: "Country",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#f1f5f9", color: "#334155", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.country || "—"}
        </span>
      ),
    },
    {
      key: "employees",
      label: "Employees",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.employees?.toLocaleString() || "—"}</span>,
    },
    {
      key: "sqFootage",
      label: "Size",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.sqFootage ? `${row.sqFootage.toLocaleString()} sq ft` : "—"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Name,Type,City,State/Province,Country,Employees";
    const rows = filtered.map(f =>
      `"${f.name || ""}","${f.type || ""}","${f.city || ""}","${f.state || ""}","${f.country || ""}","${f.employees || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company.slug || "company"}-facilities.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Global Manufacturing & Operations"
      description={`${facilities.length} verified facilities in ${uniqueCountries} countries`}
      provenance={{ source: prov.facilities?.source || "FDA/EMA Database & Corporate Reports", lastVerified: company.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL SITES",      value: facilities.length, color: "#6366f1" },
          { label: "MANUFACTURING",    value: manufacturing,      color: "#10b981" },
          { label: "R&D / LAB",        value: research,           color: "#3b82f6" },
          { label: "COUNTRIES",        value: uniqueCountries,    color: "#f59e0b" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>TYPE</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>COUNTRY</label>
          <select
            value={countryFilter}
            onChange={e => setCountryFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {countries.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        {(typeFilter !== "All" || countryFilter !== "All") && (
          <button
            onClick={() => { setTypeFilter("All"); setCountryFilter("All"); }}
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
        searchFields={["name", "type", "city", "country", "state"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || "Facility Details"}
        subtitle={selected?.city && selected?.country ? `${selected.city}, ${selected.country}` : undefined}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Facility Details</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Type",           selected.type],
                  ["Address",        selected.address || [selected.city, selected.state, selected.country].filter(Boolean).join(", ")],
                  ["Country",        selected.country],
                  ["Employees",      selected.employees?.toLocaleString()],
                  ["Size",           selected.sqFootage ? `${selected.sqFootage.toLocaleString()} sq ft` : null],
                  ["Established",    selected.established],
                  ["GMP Certified",  selected.gmpCertified ? "Yes" : null],
                  ["FEI Number",     selected.feiNumber],
                  ["DEA Number",     selected.deaNumber],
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
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>{selected.description}</p>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
