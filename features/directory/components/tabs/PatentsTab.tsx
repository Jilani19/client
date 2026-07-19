"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function PatentStatusBadge({ status }: { status: string }) {
  const s = (status || "Granted").toLowerCase();
  const map: Record<string, { bg: string; color: string; border: string }> = {
    granted:  { bg: "#d1fae5", color: "#065f46", border: "#a7f3d0" },
    pending:  { bg: "#fef3c7", color: "#92400e", border: "#fde68a" },
    expired:  { bg: "#fee2e2", color: "#991b1b", border: "#fecaca" },
  };
  const style = map[s] || { bg: "#f1f5f9", color: "#475569", border: "#e2e8f0" };
  return (
    <span style={{ padding: "2px 8px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, background: style.bg, color: style.color, border: `1px solid ${style.border}` }}>
      {status || "Granted"}
    </span>
  );
}

export function PatentsTab({ company, patents }: { company: any; patents: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [officeFilter, setOfficeFilter] = useState("All");

  if (!patents || patents.length === 0) {
    return (
      <ModuleContainer title="Intellectual Property">
        <EmptyStateCard moduleName="Patents" sourceAttempt="USPTO & EPO" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  const granted  = patents.filter(p => !p.status || p.status?.toLowerCase() === "granted").length;
  const pending  = patents.filter(p => p.status?.toLowerCase() === "pending").length;
  const expired  = patents.filter(p => p.status?.toLowerCase() === "expired").length;
  const offices  = Array.from(new Set(patents.map(p => p.agencies || p.office).filter(Boolean)));

  const statuses  = ["All", ...Array.from(new Set(patents.map(p => p.status).filter(Boolean)))];
  const allOffices = ["All", ...offices];

  const filtered = patents.filter(p => {
    const statusOk = statusFilter === "All" || p.status === statusFilter;
    const officeOk = officeFilter === "All" || (p.agencies || p.office) === officeFilter;
    return statusOk && officeOk;
  });

  const columns: Column<any>[] = [
    {
      key: "patentNumber",
      label: "Patent #",
      sortable: true,
      render: (row) => (
        <span style={{ fontFamily: "monospace", fontWeight: 700, color: "#6366f1", fontSize: "13px" }}>
          {row.patentNumber || "—"}
        </span>
      ),
    },
    {
      key: "title",
      label: "Title",
      sortable: false,
      render: (row) => (
        <span style={{ fontWeight: 500, color: "#0f172a", fontSize: "13px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", maxWidth: "320px" }} title={row.title}>
          {row.title || "—"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => <PatentStatusBadge status={row.status} />,
    },
    {
      key: "agencies",
      label: "Office",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "12px", fontWeight: 600 }}>{row.agencies || row.office || "USPTO"}</span>,
    },
    {
      key: "filingDate",
      label: "Filed",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.filingDate ? String(row.filingDate).substring(0, 10) : "—"}</span>,
    },
    {
      key: "expirationDate",
      label: "Expires",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.expirationDate ? String(row.expirationDate).substring(0, 10) : "—"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Patent Number,Title,Status,Office,Filing Date,Expiration";
    const rows = filtered.map(p =>
      `"${p.patentNumber || ""}","${(p.title || "").replace(/"/g, '""')}","${p.status || "Granted"}","${p.agencies || "USPTO"}","${p.filingDate ? String(p.filingDate).substring(0,10) : ""}","${p.expirationDate ? String(p.expirationDate).substring(0,10) : ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company?.slug || "company"}-patents.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Intellectual Property"
      description={`${patents.length} patents on record · ${filtered.length} shown after filters`}
      provenance={{ source: prov.patents?.source || "USPTO", lastVerified: company?.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL PATENTS",   value: patents.length, color: "#6366f1" },
          { label: "GRANTED",         value: granted,         color: "#10b981" },
          { label: "PENDING",         value: pending,         color: "#f59e0b" },
          { label: "EXPIRED",         value: expired,         color: "#94a3b8" },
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
        {allOffices.length > 2 && (
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>PATENT OFFICE</label>
            <select
              value={officeFilter}
              onChange={e => setOfficeFilter(e.target.value)}
              style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
            >
              {allOffices.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        )}
        {(statusFilter !== "All" || officeFilter !== "All") && (
          <button
            onClick={() => { setStatusFilter("All"); setOfficeFilter("All"); }}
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
        searchFields={["patentNumber", "title", "status", "agencies"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || "Patent Details"}
        subtitle={`Patent No: ${selected?.patentNumber}`}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Patent Overview</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Patent Number",  selected.patentNumber],
                  ["Status",        selected.status || "Granted"],
                  ["Patent Office", selected.agencies || selected.office || "USPTO"],
                  ["Assignee",      company?.name],
                  ["Filing Date",   selected.filingDate ? String(selected.filingDate).substring(0,10) : null],
                  ["Grant Date",    selected.grantDate  ? String(selected.grantDate).substring(0,10)  : null],
                  ["Expiration",    selected.expirationDate ? String(selected.expirationDate).substring(0,10) : null],
                  ["Inventors",     selected.inventors],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.abstract && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Abstract</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>{selected.abstract}</p>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
