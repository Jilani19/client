"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

function DocTypeBadge({ type }: { type: string }) {
  const t = (type || "Document").toLowerCase();
  const map: Record<string, { bg: string; color: string }> = {
    "10-k": { bg: "#dbeafe", color: "#1e40af" },
    "10-q": { bg: "#ede9fe", color: "#5b21b6" },
    "8-k":  { bg: "#fef3c7", color: "#92400e" },
    "proxy": { bg: "#d1fae5", color: "#065f46" },
  };
  const matched = Object.keys(map).find(k => t.includes(k));
  const style = matched ? map[matched] : { bg: "#f1f5f9", color: "#475569" };
  return (
    <span style={{ padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: 700, background: style.bg, color: style.color }}>
      {type || "Document"}
    </span>
  );
}

export function DocumentsTab({ company, documents }: { company: any; documents: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [typeFilter, setTypeFilter] = useState("All");

  if (!documents || documents.length === 0) {
    return (
      <ModuleContainer title="Corporate Documents & Filings">
        <EmptyStateCard moduleName="Corporate Documents" sourceAttempt="SEC EDGAR & Corporate Reports" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  const types   = ["All", ...Array.from(new Set(documents.map(d => d.type).filter(Boolean)))];
  const secDocs = documents.filter(d => /10-k|10-q|8-k|proxy|annual|quarterly/i.test(d.type || d.category || "")).length;

  const filtered = documents.filter(d => typeFilter === "All" || d.type === typeFilter);

  const columns: Column<any>[] = [
    {
      key: "publishDate",
      label: "Date",
      sortable: true,
      render: (row) => (
        <span style={{ color: "#64748b", fontSize: "13px", whiteSpace: "nowrap" }}>
          {row.publishDate ? String(row.publishDate).substring(0, 10) : "—"}
        </span>
      ),
    },
    {
      key: "title",
      label: "Document Title",
      sortable: true,
      render: (row) => (
        <div style={{ maxWidth: "360px" }}>
          {row.url ? (
            <a
              href={row.url}
              target="_blank"
              rel="noreferrer"
              style={{ fontWeight: 500, color: "#3b82f6", fontSize: "13px", textDecoration: "none" }}
            >
              {row.title}
            </a>
          ) : (
            <span style={{ fontWeight: 500, color: "#0f172a", fontSize: "13px" }}>{row.title}</span>
          )}
        </div>
      ),
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (row) => <DocTypeBadge type={row.type || row.category} />,
    },
    {
      key: "source",
      label: "Source",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "12px" }}>{row.source || "—"}</span>,
    },
    {
      key: "language",
      label: "Lang",
      sortable: true,
      render: (row) => <span style={{ color: "#94a3b8", fontSize: "12px" }}>{row.language || "EN"}</span>,
    },
  ];

  const handleExport = () => {
    const header = "Date,Title,Type,Source,URL";
    const rows = filtered.map(d =>
      `"${d.publishDate ? String(d.publishDate).substring(0,10) : ""}","${(d.title || "").replace(/"/g,'""')}","${d.type || ""}","${d.source || ""}","${d.url || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company?.slug || "company"}-documents.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Corporate Documents & Filings"
      description={`${documents.length} documents available · ${secDocs} SEC filings`}
      provenance={{ source: prov.documents?.source || "SEC EDGAR", lastVerified: company?.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL DOCS",    value: documents.length, color: "#6366f1" },
          { label: "SEC FILINGS",   value: secDocs,          color: "#10b981" },
          { label: "DOC TYPES",     value: types.length - 1, color: "#3b82f6" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>TYPE</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["title", "type", "source"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || "Document Details"}
        subtitle={selected?.type}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Type",        selected.type || selected.category],
                  ["Source",      selected.source],
                  ["Date",        selected.publishDate ? String(selected.publishDate).substring(0,10) : null],
                  ["Language",    selected.language || "English"],
                  ["Pages",       selected.pageCount],
                  ["File Size",   selected.fileSize],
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
            {selected.url && (
              <a
                href={selected.url}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#3b82f6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}
              >
                📄 View Document →
              </a>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
