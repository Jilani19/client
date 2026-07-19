"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function SeverityBadge({ type }: { type: string }) {
  const t = (type || "").toLowerCase();
  const isWarning  = t.includes("warning");
  const isImport   = t.includes("import") || t.includes("alert");
  const isRecall   = t.includes("recall");
  let bg = "#f1f5f9"; let color = "#475569"; let border = "#e2e8f0";
  if (isWarning) { bg = "#fee2e2"; color = "#991b1b"; border = "#fecaca"; }
  else if (isRecall) { bg = "#fef3c7"; color = "#92400e"; border = "#fde68a"; }
  else if (isImport) { bg = "#dbeafe"; color = "#1e40af"; border = "#bfdbfe"; }
  return (
    <span style={{ padding: "2px 8px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, background: bg, color, border: `1px solid ${border}` }}>
      {type || "Action"}
    </span>
  );
}

export function RegulatoryTab({ company, warningLetters }: { company: any; warningLetters: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [agencyFilter, setAgencyFilter] = useState("All");

  if (!warningLetters || warningLetters.length === 0) {
    return (
      <ModuleContainer title="Regulatory & Compliance">
        <EmptyStateCard moduleName="Regulatory Actions" sourceAttempt="OpenFDA & EMA" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  const sorted = [...warningLetters].sort((a, b) => new Date(b.issueDate || 0).getTime() - new Date(a.issueDate || 0).getTime());

  const agencies = ["All", ...Array.from(new Set(sorted.map(w => w.agency).filter(Boolean)))];
  const warnings = sorted.filter(w => /warning/i.test(w.actionType || "")).length;
  const recalls  = sorted.filter(w => /recall/i.test(w.actionType || "")).length;
  const recentYear = new Date().getFullYear();
  const recentCount = sorted.filter(w => w.issueDate && new Date(w.issueDate).getFullYear() >= recentYear - 1).length;

  const filtered = sorted.filter(w => agencyFilter === "All" || w.agency === agencyFilter);

  const columns: Column<any>[] = [
    {
      key: "issueDate",
      label: "Date",
      sortable: true,
      render: (row) => (
        <span style={{ color: "#64748b", fontSize: "13px", whiteSpace: "nowrap" }}>
          {row.issueDate ? String(row.issueDate).substring(0, 10) : "—"}
        </span>
      ),
    },
    {
      key: "agency",
      label: "Agency",
      sortable: true,
      render: (row) => (
        <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "13px" }}>{row.agency || "—"}</span>
      ),
    },
    {
      key: "actionType",
      label: "Action Type",
      sortable: true,
      render: (row) => <SeverityBadge type={row.actionType || "Action"} />,
    },
    {
      key: "subject",
      label: "Subject / Product",
      sortable: false,
      render: (row) => (
        <span style={{ color: "#475569", fontSize: "13px", maxWidth: "280px", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={row.subject || row.summary}>
          {row.subject || row.summary || "—"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "12px" }}>{row.status || "Active"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Date,Agency,Action Type,Subject,Status,Summary";
    const rows = filtered.map(w =>
      `"${w.issueDate ? String(w.issueDate).substring(0,10) : ""}","${w.agency || ""}","${w.actionType || ""}","${(w.subject || "").replace(/"/g,'""')}","${w.status || ""}","${(w.summary || "").replace(/"/g,'""')}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company?.slug || "company"}-regulatory.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Regulatory & Compliance"
      description={`${warningLetters.length} regulatory events on record`}
      provenance={{ source: prov.regulatoryActions?.source || "OpenFDA", lastVerified: company?.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL ACTIONS", value: warningLetters.length, color: "#6366f1" },
          { label: "WARNING LETTERS", value: warnings,           color: "#ef4444" },
          { label: "RECALLS",         value: recalls,             color: "#f59e0b" },
          { label: "RECENT (2Y)",     value: recentCount,         color: "#3b82f6" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "6px" }}>{card.label}</div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>AGENCY</label>
          <select
            value={agencyFilter}
            onChange={e => setAgencyFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {agencies.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["agency", "actionType", "subject", "summary", "status"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.actionType || "Regulatory Action"}
        subtitle={selected?.agency}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Agency",      selected.agency],
                  ["Action Type", selected.actionType],
                  ["Date Issued", selected.issueDate ? String(selected.issueDate).substring(0,10) : null],
                  ["Status",      selected.status || "Active"],
                  ["Resolution",  selected.resolution],
                  ["Reference #", selected.referenceNumber],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {(selected.subject || selected.summary) && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Summary</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>
                  {selected.summary || `Action issued against ${company.name} regarding ${selected.subject}.`}
                </p>
              </div>
            )}
            {selected.url && (
              <a
                href={selected.url}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#3b82f6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}
              >
                View Official Record →
              </a>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
