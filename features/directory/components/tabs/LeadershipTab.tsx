"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function Avatar({ name }: { name: string }) {
  const initials = (name || "?").split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const colors = ["#6366f1", "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div style={{
      width: "32px", height: "32px", borderRadius: "50%",
      background: `${color}20`, border: `2px solid ${color}40`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "12px", fontWeight: 700, color, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

export function LeadershipTab({ company, executives }: { company: any; executives: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [roleFilter, setRoleFilter] = useState("All");

  if (!executives || executives.length === 0) {
    return (
      <ModuleContainer title="Executive Leadership">
        <EmptyStateCard moduleName="Executive Leadership" sourceAttempt="Corporate Website & LinkedIn" lastSync={company.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch (e) {}

  const cSuite  = executives.filter(e => /CEO|CFO|COO|CTO|CMO|President|Chief/i.test(e.title || "")).length;
  const board   = executives.filter(e => /Director|Board/i.test(e.title || "")).length;
  const vp      = executives.filter(e => /VP|Vice President/i.test(e.title || "")).length;
  const other   = executives.length - cSuite - board - vp;

  const roleGroups = ["All", "C-Suite", "Board", "VP Level", "Other"];
  const getRoleGroup = (title: string) => {
    const t = title || "";
    if (/CEO|CFO|COO|CTO|CMO|President|Chief/i.test(t)) return "C-Suite";
    if (/Director|Board/i.test(t)) return "Board";
    if (/VP|Vice President/i.test(t)) return "VP Level";
    return "Other";
  };

  const filtered = executives.filter(e => roleFilter === "All" || getRoleGroup(e.title) === roleFilter);

  const columns: Column<any>[] = [
    {
      key: "name",
      label: "Name",
      sortable: true,
      render: (row) => (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Avatar name={row.name} />
          <div>
            <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px" }}>{row.name}</div>
          </div>
        </div>
      ),
    },
    {
      key: "title",
      label: "Role / Title",
      sortable: true,
      render: (row) => <span style={{ color: "#475569", fontSize: "13px", fontWeight: 500 }}>{row.title || "—"}</span>,
    },
    {
      key: "appointmentDate",
      label: "Since",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.appointmentDate || "—"}</span>,
    },
    {
      key: "nationality",
      label: "Nationality",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.nationality || "—"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Name,Title,Appointed,Nationality";
    const rows = filtered.map(e =>
      `"${e.name || ""}","${e.title || ""}","${e.appointmentDate || ""}","${e.nationality || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company.slug || "company"}-leadership.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Executive Leadership"
      description={`${executives.length} verified executives and board members`}
      provenance={{ source: prov.leadership?.source || "Corporate Website", lastVerified: company.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL",        value: executives.length, color: "#6366f1" },
          { label: "C-SUITE",      value: cSuite,            color: "#10b981" },
          { label: "BOARD",        value: board,             color: "#3b82f6" },
          { label: "VP LEVEL",     value: vp,                color: "#f59e0b" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>ROLE GROUP</label>
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {roleGroups.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["name", "title", "nationality"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || "Executive Details"}
        subtitle={selected?.title}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px", background: "#f8fafc", borderRadius: "10px" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#6366f120", border: "2px solid #6366f140", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", fontWeight: 700, color: "#6366f1" }}>
                {(selected.name || "?").split(" ").slice(0,2).map((w: string) => w[0]).join("").toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>{selected.name}</div>
                <div style={{ fontSize: "14px", color: "#64748b", marginTop: "2px" }}>{selected.title}</div>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Appointed",     selected.appointmentDate],
                  ["Nationality",   selected.nationality],
                  ["Education",     selected.education],
                  ["Board Since",   selected.boardSince],
                  ["Compensation",  selected.compensation],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.biography && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Biography</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.7 }}>{selected.biography}</p>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
