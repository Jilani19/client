"use client";
import React, { useState } from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";
import { DataTable, Column } from "../shared/DataTable";

export function ContactsTab({ contacts, company }: { contacts: any[]; company: any }) {
  const hasContacts = contacts && contacts.length > 0;

  let prov: any = {};
  try { prov = JSON.parse(company?.provenance || "{}"); } catch (e) {}

  // Build a synthesized list from both database contacts and company identity fields
  const corporateCard = {
    id: "corporate-hq",
    name: `${company.name} — Corporate Headquarters`,
    type: "Corporate HQ",
    address: [company.hqAddress, company.city?.name, company.country?.name].filter(Boolean).join(", ") || "—",
    website: company.website || company.officialWebsite || null,
    email: company.email || null,
    phone: company.phone || null,
  };

  const allContacts = [
    ...(company.website || company.city?.name ? [corporateCard] : []),
    ...(hasContacts ? contacts : []),
  ];

  if (allContacts.length === 0) {
    return (
      <ModuleContainer title="Corporate Contacts">
        <EmptyStateCard moduleName="Contacts" sourceAttempt="Corporate Registry & Website" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  const types = ["All", ...Array.from(new Set(allContacts.map(c => c.type).filter(Boolean)))];
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered = allContacts.filter(c => typeFilter === "All" || c.type === typeFilter);

  const columns: Column<any>[] = [
    {
      key: "name",
      label: "Contact / Department",
      sortable: true,
      render: (row) => <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px" }}>{row.name || "—"}</span>,
    },
    {
      key: "type",
      label: "Type",
      sortable: true,
      render: (row) => (
        <span style={{ background: "#ede9fe", color: "#5b21b6", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>
          {row.type || "General"}
        </span>
      ),
    },
    {
      key: "email",
      label: "Email",
      sortable: false,
      render: (row) => row.email ? (
        <a href={`mailto:${row.email}`} style={{ color: "#3b82f6", fontSize: "13px", textDecoration: "none" }}>{row.email}</a>
      ) : <span style={{ color: "#94a3b8" }}>—</span>,
    },
    {
      key: "phone",
      label: "Phone",
      sortable: false,
      render: (row) => row.phone ? (
        <a href={`tel:${row.phone}`} style={{ color: "#475569", fontSize: "13px", textDecoration: "none" }}>{row.phone}</a>
      ) : <span style={{ color: "#94a3b8" }}>—</span>,
    },
    {
      key: "website",
      label: "Website",
      sortable: false,
      render: (row) => row.website ? (
        <a href={row.website.startsWith("http") ? row.website : `https://${row.website}`} target="_blank" rel="noreferrer" style={{ color: "#3b82f6", fontSize: "13px", textDecoration: "none" }}>
          {row.website.replace(/^https?:\/\//, "")}
        </a>
      ) : <span style={{ color: "#94a3b8" }}>—</span>,
    },
  ];

  return (
    <ModuleContainer
      title="Corporate Contacts"
      description="Headquarters and department-level contact information"
      provenance={{ source: prov.contacts?.source || "Corporate Website", lastVerified: company?.lastSyncSuccess }}
    >
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
        {[
          { label: "TOTAL CONTACTS",  value: allContacts.length, color: "#6366f1" },
          { label: "WITH EMAIL",      value: allContacts.filter(c => c.email).length, color: "#10b981" },
          { label: "CONTACT TYPES",   value: types.length - 1, color: "#3b82f6" },
        ].map(card => (
          <div key={card.label} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: "6px" }}>{card.label}</div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: card.color }}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Quick info card */}
      {(company.website || company.officialWebsite) && (
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "16px", marginBottom: "20px", display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#166534", marginBottom: "4px" }}>OFFICIAL WEBSITE</div>
            <a href={(company.website || company.officialWebsite).startsWith("http") ? (company.website || company.officialWebsite) : `https://${company.website || company.officialWebsite}`} target="_blank" rel="noreferrer" style={{ color: "#16a34a", fontWeight: 600, textDecoration: "none" }}>
              {(company.website || company.officialWebsite).replace(/^https?:\/\//, "")}
            </a>
          </div>
          {(company.hqAddress || company.city?.name) && (
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#166534", marginBottom: "4px" }}>HEADQUARTERS</div>
              <span style={{ color: "#15803d" }}>{[company.hqAddress, company.city?.name, company.country?.name].filter(Boolean).join(", ")}</span>
            </div>
          )}
          {company.ticker && (
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#166534", marginBottom: "4px" }}>STOCK TICKER</div>
              <span style={{ color: "#15803d", fontWeight: 700 }}>{company.stockExchange && `${company.stockExchange}: `}{company.ticker}</span>
            </div>
          )}
        </div>
      )}

      {/* Type filter */}
      {types.length > 2 && (
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "4px" }}>CONTACT TYPE</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", color: "#334155", background: "#fff" }}
          >
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      )}

      <DataTable
        data={filtered}
        columns={columns}
        searchable
        searchFields={["name", "type", "email", "phone", "address"]}
        exportable
        exportFilename={`${company?.slug || "company"}-contacts`}
        rowsPerPage={10}
      />
    </ModuleContainer>
  );
}
