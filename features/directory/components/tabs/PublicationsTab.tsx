"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

export function PublicationsTab({ company, publications }: { company: any; publications: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [yearFilter, setYearFilter] = useState("All");

  if (!publications || publications.length === 0) {
    return (
      <ModuleContainer title="Scientific Publications">
        <EmptyStateCard moduleName="Publications" sourceAttempt="PubMed" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  const years = ["All", ...Array.from(new Set(
    publications.map(p => p.publicationDate ? String(p.publicationDate).substring(0, 4) : null).filter(Boolean)
  )).sort((a, b) => Number(b) - Number(a))];

  const journals = Array.from(new Set(publications.map(p => p.journal).filter(Boolean)));

  const thisYear = String(new Date().getFullYear());
  const recentCount = publications.filter(p => p.publicationDate && String(p.publicationDate).startsWith(thisYear)).length;

  const filtered = publications.filter(p => {
    const yearOk = yearFilter === "All" || (p.publicationDate && String(p.publicationDate).startsWith(yearFilter));
    return yearOk;
  });

  const columns: Column<any>[] = [
    {
      key: "title",
      label: "Title",
      sortable: false,
      render: (row) => (
        <div style={{ maxWidth: "360px" }}>
          {row.url ? (
            <a
              href={row.url}
              target="_blank"
              rel="noreferrer"
              style={{ fontWeight: 500, color: "#3b82f6", fontSize: "13px", textDecoration: "none" }}
              title={row.title}
            >
              <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {row.title}
              </span>
            </a>
          ) : (
            <span style={{ fontWeight: 500, color: "#0f172a", fontSize: "13px" }} title={row.title}>
              <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {row.title}
              </span>
            </span>
          )}
        </div>
      ),
    },
    {
      key: "journal",
      label: "Journal",
      sortable: true,
      render: (row) => <span style={{ color: "#6366f1", fontSize: "12px", fontWeight: 600 }}>{row.journal || "—"}</span>,
    },
    {
      key: "authors",
      label: "Authors",
      sortable: false,
      render: (row) => (
        <span style={{ color: "#64748b", fontSize: "12px", maxWidth: "200px", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {row.authors || "—"}
        </span>
      ),
    },
    {
      key: "publicationDate",
      label: "Date",
      sortable: true,
      render: (row) => (
        <span style={{ color: "#64748b", fontSize: "13px", whiteSpace: "nowrap" }}>
          {row.publicationDate ? String(row.publicationDate).substring(0, 10) : "—"}
        </span>
      ),
    },
    {
      key: "doi",
      label: "DOI",
      sortable: false,
      render: (row) => row.doi ? (
        <a
          href={`https://doi.org/${row.doi}`}
          target="_blank"
          rel="noreferrer"
          style={{ color: "#3b82f6", fontSize: "12px", fontFamily: "monospace" }}
        >
          {row.doi}
        </a>
      ) : <span style={{ color: "#94a3b8" }}>—</span>,
    },
  ];

  const handleExport = () => {
    const header = "Title,Journal,Authors,Date,DOI";
    const rows = filtered.map(p =>
      `"${(p.title || "").replace(/"/g, '""')}","${p.journal || ""}","${(p.authors || "").replace(/"/g, '""')}","${p.publicationDate ? String(p.publicationDate).substring(0, 10) : ""}","${p.doi || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company?.slug || "company"}-publications.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Scientific Publications"
      description={`${publications.length} indexed publications · ${filtered.length} shown after filters`}
      provenance={{ source: prov.publications?.source || "PubMed", lastVerified: company?.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL",         value: publications.length,  color: "#6366f1" },
          { label: "THIS YEAR",     value: recentCount,          color: "#10b981" },
          { label: "UNIQUE JOURNALS", value: journals.length,    color: "#3b82f6" },
          { label: "WITH DOI",      value: publications.filter(p => p.doi).length, color: "#f59e0b" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>YEAR</label>
          <select
            value={yearFilter}
            onChange={e => setYearFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {years.map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
        {yearFilter !== "All" && (
          <button
            onClick={() => setYearFilter("All")}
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
        searchFields={["title", "journal", "authors", "doi"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title="Publication Details"
        subtitle={selected?.journal}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Full Title</h4>
              <p style={{ margin: 0, fontSize: "14px", color: "#1e293b", lineHeight: 1.6 }}>{selected.title}</p>
            </div>
            <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Metadata</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Journal",   selected.journal],
                  ["Date",      selected.publicationDate ? String(selected.publicationDate).substring(0,10) : null],
                  ["Authors",   selected.authors],
                  ["DOI",       selected.doi],
                  ["PMID",      selected.pmid],
                  ["Volume",    selected.volume],
                  ["Issue",     selected.issue],
                  ["Pages",     selected.pages],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <div key={String(label)}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>{label}</div>
                    {label === "DOI" ? (
                      <a href={`https://doi.org/${value}`} target="_blank" rel="noreferrer" style={{ color: "#3b82f6", fontSize: "14px" }}>{value}</a>
                    ) : (
                      <div style={{ fontSize: "14px", color: "#1e293b" }}>{value}</div>
                    )}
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
            {selected.url && (
              <a
                href={selected.url}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#3b82f6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}
              >
                View Full Publication →
              </a>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
