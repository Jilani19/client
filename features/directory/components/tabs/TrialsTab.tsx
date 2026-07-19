"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function StatusBadge({ status }: { status: string }) {
  const s = (status || "").toUpperCase();
  const colorMap: Record<string, string> = {
    RECRUITING:              "background:#d1fae5;color:#065f46;border:1px solid #a7f3d0",
    COMPLETED:               "background:#dbeafe;color:#1e40af;border:1px solid #bfdbfe",
    "ACTIVE, NOT RECRUITING":"background:#fef3c7;color:#92400e;border:1px solid #fde68a",
    TERMINATED:              "background:#fee2e2;color:#991b1b;border:1px solid #fecaca",
    WITHDRAWN:               "background:#f1f5f9;color:#475569;border:1px solid #e2e8f0",
    SUSPENDED:               "background:#fef3c7;color:#92400e;border:1px solid #fde68a",
  };
  const style = colorMap[s] || "background:#f1f5f9;color:#475569;border:1px solid #e2e8f0";
  return (
    <span style={{ padding: "2px 8px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.04em", ...Object.fromEntries(style.split(";").filter(Boolean).map(s => s.split(":") as [string, string])) }}>
      {status || "UNKNOWN"}
    </span>
  );
}

export function TrialsTab({ company }: { company: any }) {
  const [selected, setSelected] = useState<any>(null);
  const [phaseFilter, setPhaseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const rawTrials: any[] = company.clinicalTrials || [];

  // Compute summary counts
  const recruiting = rawTrials.filter(t => (t.status || "").toUpperCase() === "RECRUITING").length;
  const completed  = rawTrials.filter(t => (t.status || "").toUpperCase() === "COMPLETED").length;
  const active     = rawTrials.filter(t => (t.status || "").toUpperCase().includes("ACTIVE")).length;
  const phase3     = rawTrials.filter(t => (t.phase || "").includes("3") || (t.phase || "").toLowerCase().includes("iii")).length;

  if (!rawTrials || rawTrials.length === 0) {
    return (
      <ModuleContainer title="Clinical Trials Registry">
        <EmptyStateCard
          moduleName="Clinical Trials"
          sourceAttempt="ClinicalTrials.gov"
          lastSync={company.lastSyncSuccess}
        />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch (e) {}

  const phases   = ["All", ...Array.from(new Set(rawTrials.map((t: any) => t.phase).filter(Boolean)))];
  const statuses = ["All", ...Array.from(new Set(rawTrials.map((t: any) => t.status).filter(Boolean)))];

  const filtered = rawTrials.filter(t => {
    const phaseOk  = phaseFilter  === "All" || t.phase  === phaseFilter;
    const statusOk = statusFilter === "All" || t.status === statusFilter;
    return phaseOk && statusOk;
  });

  const columns: Column<any>[] = [
    {
      key: "nctId",
      label: "NCT ID",
      sortable: true,
      render: (row) => (
        <a
          href={`https://clinicaltrials.gov/study/${row.nctId}`}
          target="_blank"
          rel="noreferrer"
          style={{ fontFamily: "monospace", fontSize: "13px", color: "#3b82f6", textDecoration: "none", fontWeight: 600 }}
        >
          {row.nctId}
        </a>
      ),
    },
    {
      key: "title",
      label: "Study Title",
      sortable: false,
      render: (row) => (
        <div style={{ maxWidth: "380px" }}>
          <div style={{ fontWeight: 500, color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={row.title}>
            {row.title || "—"}
          </div>
        </div>
      ),
    },
    {
      key: "phase",
      label: "Phase",
      sortable: true,
      render: (row) => <span style={{ fontSize: "13px", color: "#475569", fontWeight: 500 }}>{row.phase || "—"}</span>,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "enrollment",
      label: "Enrollment",
      sortable: true,
      render: (row) => <span style={{ fontSize: "13px", color: "#64748b" }}>{row.enrollment?.toLocaleString() || "—"}</span>,
    },
    {
      key: "sponsorRole",
      label: "Role",
      sortable: true,
      render: (row) => <span style={{ fontSize: "12px", color: "#64748b" }}>{row.sponsorRole || "Sponsor"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "NCT ID,Title,Phase,Status,Enrollment,Role";
    const rows = filtered.map(t =>
      `"${t.nctId || ""}","${(t.title || "").replace(/"/g, '""')}","${t.phase || ""}","${t.status || ""}","${t.enrollment || ""}","${t.sponsorRole || "Sponsor"}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company.slug || "company"}-clinical-trials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Clinical Trials Registry"
      description={`${rawTrials.length} registered studies · Showing ${filtered.length} after filters`}
      provenance={{ source: prov.trials?.source || "ClinicalTrials.gov", lastVerified: company.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL STUDIES", value: rawTrials.length, color: "#6366f1" },
          { label: "RECRUITING",    value: recruiting,        color: "#10b981" },
          { label: "COMPLETED",     value: completed,         color: "#3b82f6" },
          { label: "PHASE III",     value: phase3,            color: "#f59e0b" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>PHASE</label>
          <select
            value={phaseFilter}
            onChange={e => setPhaseFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {phases.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>STATUS</label>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        {(phaseFilter !== "All" || statusFilter !== "All") && (
          <button
            onClick={() => { setPhaseFilter("All"); setStatusFilter("All"); }}
            style={{ alignSelf: "flex-end", padding: "6px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "12px", color: "#64748b", cursor: "pointer", background: "#fff", marginBottom: "0" }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Data Table */}
      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["nctId", "title", "phase", "status", "sponsorRole"]}
        exportable={false}
        exportFilename={`${company.slug || "company"}-clinical-trials`}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      {/* Detail Drawer */}
      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || "Trial Details"}
        subtitle={selected?.nctId}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>Study Info</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["NCT ID",     selected.nctId],
                  ["Phase",      selected.phase],
                  ["Status",     selected.status],
                  ["Enrollment", selected.enrollment?.toLocaleString()],
                  ["Sponsor Role", selected.sponsorRole || "Sponsor"],
                  ["Start Date", selected.startDate ? String(selected.startDate).substring(0,10) : null],
                  ["End Date",   selected.completionDate ? String(selected.completionDate).substring(0,10) : null],
                  ["Countries",  selected.countries],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.title && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Study Title</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: 1.6 }}>{selected.title}</p>
              </div>
            )}
            {selected.nctId && (
              <a
                href={`https://clinicaltrials.gov/study/${selected.nctId}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#3b82f6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}
              >
                View on ClinicalTrials.gov →
              </a>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
