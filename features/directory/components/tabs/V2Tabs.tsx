"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";
import { DetailDrawer } from "../shared/DetailDrawer"; import { buildCompanyStats } from "@/src/lib/companyStats";

export function GeographicTab({ company }: { company: any }) {
  const facilities: any[] = company.facilities || [];
  const countries = Array.from(new Set(facilities.map((f: any) => f.country).filter(Boolean)));

  if (countries.length === 0) {
    return (
      <ModuleContainer title="Geographic Presence">
        <EmptyStateCard moduleName="Geographic Footprint" sourceAttempt="Corporate Reports" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  return (
    <ModuleContainer
      title="Geographic Presence"
      description={`Operations in ${countries.length} countries`}
      provenance={{ source: "Corporate Reports & FDA Database", lastVerified: company?.lastSyncSuccess }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "12px" }}>
        {countries.map((country: string) => {
          const count = facilities.filter((f: any) => f.country === country).length;
          return (
            <div key={country} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>🌍</div>
              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px" }}>{country}</div>
              <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{count} site{count !== 1 ? "s" : ""}</div>
            </div>
          );
        })}
      </div>
    </ModuleContainer>
  );
}

export function CompetitiveLandscapeTab({ company }: { company: any }) {
  const [selected, setSelected] = useState<any>(null);
  const competitors = (company.relationships || company.competitorsAsSource || []).filter((r: any) => r.type === "Competitor");

  if (competitors.length === 0) {
    return (
      <ModuleContainer title="Competitive Landscape">
        <EmptyStateCard moduleName="Competitors & Peers" sourceAttempt="Financial Graph Analysis" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  const columns: Column<any>[] = [
    {
      key: "relatedName",
      label: "Company",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a" }}>{row.relatedName || "—"}</span>,
    },
    {
      key: "type",
      label: "Relationship",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#fee2e2", color: "#991b1b", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.type}
        </span>
      ),
    },
    {
      key: "description",
      label: "Notes",
      sortable: false,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.description || "—"}</span>,
    },
  ];

  return (
    <ModuleContainer
      title="Competitive Landscape"
      description={`${competitors.length} primary competitors identified`}
      provenance={{ source: "Financial Graph Analysis", lastVerified: company?.lastSyncSuccess }}
    >
      <DataTable
        data={competitors}
        columns={columns}
        searchable
        searchFields={["relatedName", "description"]}
        exportable
        exportFilename={`${company?.slug || "company"}-competitors`}
        onRowClick={setSelected}
        rowsPerPage={10}
      />
      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.relatedName || "Competitor"}
        subtitle="Competitor"
      >
        {selected && (
          <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
            <h4 style={{ margin: "0 0 8px 0", color: "#0f172a" }}>{selected.relatedName}</h4>
            {selected.description && <p style={{ color: "#475569", fontSize: "14px", margin: 0 }}>{selected.description}</p>}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}

export function PartnershipsTab({ company }: { company: any }) {
  const [selected, setSelected] = useState<any>(null);
  const partners = (company.relationships || []).filter((r: any) =>
    r.type === "Partnership" || r.type === "Joint Venture" || r.type === "Licensing" || r.type === "Alliance"
  );

  if (partners.length === 0) {
    return (
      <ModuleContainer title="Strategic Partnerships">
        <EmptyStateCard moduleName="Partnerships & Alliances" sourceAttempt="Press Releases & SEC Filings" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  const columns: Column<any>[] = [
    {
      key: "relatedName",
      label: "Partner",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a" }}>{row.relatedName || "—"}</span>,
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.type}
        </span>
      ),
    },
    {
      key: "startDate",
      label: "Since",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.startDate ? String(row.startDate).substring(0,10) : "—"}</span>,
    },
    {
      key: "description",
      label: "Details",
      sortable: false,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.description || "—"}</span>,
    },
  ];

  return (
    <ModuleContainer
      title="Strategic Partnerships"
      description={`${partners.length} documented alliances and partnerships`}
      provenance={{ source: "Press Releases & SEC Filings", lastVerified: company?.lastSyncSuccess }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL",         value: partners.length, color: "#6366f1" },
          { label: "JOINT VENTURES", value: partners.filter((p: any) => p.type === "Joint Venture").length, color: "#10b981" },
          { label: "LICENSING",     value: partners.filter((p: any) => p.type === "Licensing").length, color: "#3b82f6" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "6px" }}>{card.label}</div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>
      <DataTable
        data={partners}
        columns={columns}
        searchable
        searchFields={["relatedName", "type", "description"]}
        exportable
        exportFilename={`${company?.slug || "company"}-partnerships`}
        onRowClick={setSelected}
        rowsPerPage={10}
      />
      <DetailDrawer
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.relatedName || "Partnership Details"}
        subtitle={selected?.type}
      >
        {selected && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "16px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[
                  ["Type",       selected.type],
                  ["Since",      selected.startDate ? String(selected.startDate).substring(0,10) : null],
                  ["Status",     selected.status],
                  ["Territory",  selected.territory],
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
                <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>{selected.description}</p>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </ModuleContainer>
  );
}

export function CompanyNetworkTab({ company }: { company: any }) {
  const structure = (company.relationships || []).filter((r: any) =>
    r.type === "Parent" || r.type === "Subsidiary" || r.type === "Acquisition" || r.type === "Division"
  );

  if (structure.length === 0) {
    return (
      <ModuleContainer title="Corporate Network">
        <EmptyStateCard moduleName="Subsidiaries & Parents" sourceAttempt="Global LEI Index" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  const subsidiaries = structure.filter((s: any) => s.type === "Subsidiary").length;
  const acquisitions = structure.filter((s: any) => s.type === "Acquisition").length;
  const parents      = structure.filter((s: any) => s.type === "Parent").length;

  const columns: Column<any>[] = [
    {
      key: "relatedName",
      label: "Entity",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a" }}>{row.relatedName || "—"}</span>,
    },
    {
      key: "type",
      label: "Relationship",
      sortable: true,
      render: (row) => {
        const colorMap: Record<string, { bg: string; color: string }> = {
          "Subsidiary":  { bg: "#d1fae5", color: "#065f46" },
          "Parent":      { bg: "#dbeafe", color: "#1e40af" },
          "Acquisition": { bg: "#fef3c7", color: "#92400e" },
        };
        const style = colorMap[row.type] || { bg: "#f1f5f9", color: "#475569" };
        return (
          <span style={{ padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600, background: style.bg, color: style.color }}>
            {row.type}
          </span>
        );
      },
    },
    {
      key: "country",
      label: "Country",
      sortable: true,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.country || "—"}</span>,
    },
    {
      key: "description",
      label: "Details",
      sortable: false,
      render: (row) => <span style={{ color: "#64748b", fontSize: "13px" }}>{row.description || "—"}</span>,
    },
  ];

  return (
    <ModuleContainer
      title="Corporate Network"
      description={`${structure.length} corporate relationships identified`}
      provenance={{ source: "Global LEI Index & SEC Filings", lastVerified: company?.lastSyncSuccess }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "SUBSIDIARIES", value: subsidiaries, color: "#10b981" },
          { label: "ACQUISITIONS", value: acquisitions, color: "#f59e0b" },
          { label: "PARENT COS",   value: parents,      color: "#3b82f6" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "6px" }}>{card.label}</div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>
      <DataTable
        data={structure}
        columns={columns}
        searchable
        searchFields={["relatedName", "type", "country", "description"]}
        exportable
        exportFilename={`${company?.slug || "company"}-network`}
        rowsPerPage={10}
      />
    </ModuleContainer>
  );
}

export function InnovationTab({ company }: { company: any }) {
  const stats = buildCompanyStats(company);
  const patents = stats.patents;
  const publications = stats.publications;
  const trials = stats.clinicalTrials;
  const rdSpend = company.rdSpend;

  const hasData = patents > 0 || publications > 0 || trials > 0 || rdSpend;

  if (!hasData) {
    return (
      <ModuleContainer title="Innovation Dashboard">
        <EmptyStateCard moduleName="R&D Metrics" sourceAttempt="Patent & Clinical Databases" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  return (
    <ModuleContainer
      title="Innovation Dashboard"
      description="Research & development activity overview"
      provenance={{ source: "USPTO, PubMed & ClinicalTrials.gov", lastVerified: company?.lastSyncSuccess }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
        {[
          { label: "PATENTS",       value: patents,      color: "#6366f1" },
          { label: "PUBLICATIONS",  value: publications, color: "#3b82f6" },
          { label: "CLINICAL TRIALS", value: trials,    color: "#10b981" },
          { label: "R&D SPEND",     value: rdSpend || "—", color: "#f59e0b" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "20px", textAlign: "center" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "8px" }}>{card.label}</div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {company.researchFocus && (
        <div style={{ marginTop: "24px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "20px" }}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Research Focus</h3>
          <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: 1.6 }}>{company.researchFocus}</p>
        </div>
      )}
      {company.technologyPlatforms && (
        <div style={{ marginTop: "16px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "20px" }}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: 600, color: "#475569", textTransform: "uppercase" }}>Technology Platforms</h3>
          <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: 1.6 }}>{company.technologyPlatforms}</p>
        </div>
      )}
    </ModuleContainer>
  );
}
