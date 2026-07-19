"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer";

export function NewsTab({ company, news }: { company: any; news: any[] }) {
  const [selected, setSelected] = useState<any>(null);
  const [sourceFilter, setSourceFilter] = useState("All");

  if (!news || news.length === 0) {
    return (
      <ModuleContainer title="Latest News & Press Releases">
        <EmptyStateCard moduleName="News Announcements" sourceAttempt="RSS & Corporate Press" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  const sorted = [...news].sort((a, b) => new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime());
  const sources = ["All", ...Array.from(new Set(sorted.map(n => n.source).filter(Boolean)))];
  const thisYear = String(new Date().getFullYear());
  const recentCount = sorted.filter(n => n.publishDate && String(n.publishDate).startsWith(thisYear)).length;

  const filtered = sorted.filter(n => sourceFilter === "All" || n.source === sourceFilter);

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
      label: "Headline",
      sortable: false,
      render: (row) => (
        <div style={{ maxWidth: "400px" }}>
          {row.url ? (
            <a
              href={row.url}
              target="_blank"
              rel="noreferrer"
              style={{ fontWeight: 500, color: "#3b82f6", fontSize: "13px", textDecoration: "none", lineHeight: "1.4" }}
            >
              {row.title}
            </a>
          ) : (
            <span style={{ fontWeight: 500, color: "#0f172a", fontSize: "13px", lineHeight: "1.4" }}>{row.title}</span>
          )}
        </div>
      ),
    },
    {
      key: "source",
      label: "Source",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#f1f5f9", color: "#475569", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.source || "Press Release"}
        </span>
      ),
    },
    {
      key: "sentiment",
      label: "Sentiment",
      sortable: true,
      render: (row) => {
        if (!row.sentiment) return <span style={{ color: "#94a3b8", fontSize: "12px" }}>—</span>;
        const s = row.sentiment.toLowerCase();
        const color = s === "positive" ? "#065f46" : s === "negative" ? "#991b1b" : "#475569";
        const bg    = s === "positive" ? "#d1fae5"  : s === "negative" ? "#fee2e2"  : "#f1f5f9";
        return <span style={{ background: bg, color, padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: 700 }}>{row.sentiment}</span>;
      },
    },
  ];

  const handleExport = () => {
    const header = "Date,Headline,Source,URL";
    const rows = filtered.map(n =>
      `"${n.publishDate ? String(n.publishDate).substring(0,10) : ""}","${(n.title || "").replace(/"/g,'""')}","${n.source || ""}","${n.url || ""}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company?.slug || "company"}-news.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Latest News & Press Releases"
      description={`${news.length} articles · ${recentCount} published this year`}
      provenance={{ source: prov.news?.source || "Corporate Press & RSS", lastVerified: company?.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL ARTICLES",  value: news.length,     color: "#6366f1" },
          { label: "THIS YEAR",       value: recentCount,     color: "#10b981" },
          { label: "NEWS SOURCES",    value: sources.length - 1, color: "#3b82f6" },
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
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>SOURCE</label>
          <select
            value={sourceFilter}
            onChange={e => setSourceFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {sources.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["title", "source", "summary"]}
        exportable={false}
        onRowClick={setSelected}
        rowsPerPage={15}
      />

      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title="Article Details"
        subtitle={selected?.source}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#0f172a", lineHeight: 1.4 }}>{selected.title}</h4>
              <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#64748b" }}>
                <span>{selected.publishDate ? String(selected.publishDate).substring(0, 10) : "—"}</span>
                <span style={{ fontWeight: 700 }}>{selected.source || "Press Release"}</span>
              </div>
            </div>
            {selected.summary && (
              <div style={{ background: "#fff", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: 600, color: "#475569" }}>Summary</h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>{selected.summary}</p>
              </div>
            )}
            {selected.url && (
              <a
                href={selected.url}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", background: "#3b82f6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}
              >
                Read Full Article →
              </a>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}
