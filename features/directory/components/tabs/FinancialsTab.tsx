"use client";
import React from "react";
import { EmptyStateCard } from "../EmptyStateCard";
import { ModuleContainer } from "../shared/ModuleContainer";

function MetricCard({ label, value, sub }: { label: string; value: any; sub?: string }) {
  if (!value && value !== 0) return null;
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    }}>
      <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em" }}>{label}</div>
      <div style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a" }}>{value}</div>
      {sub && <div style={{ fontSize: "12px", color: "#64748b" }}>{sub}</div>}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{ borderBottom: "2px solid #f1f5f9", paddingBottom: "8px", marginBottom: "16px", marginTop: "32px" }}>
      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>{title}</h3>
    </div>
  );
}

export function FinancialsTab({ company }: { company: any }) {
  const hasData = company && (
    company.marketCap || company.revenue || company.netIncome || company.ebitda ||
    company.stockPrice || company.eps || company.peRatio || company.cash
  );

  if (!hasData) {
    return (
      <ModuleContainer title="Financial Intelligence">
        <EmptyStateCard moduleName="Financial Data" sourceAttempt="Yahoo Finance & SEC Filings" lastSync={company?.lastSyncSuccess} />
      </ModuleContainer>
    );
  }

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch (e) {}

  const handleExport = () => {
    const fields = [
      ["Market Cap", company.marketCap],
      ["Enterprise Value", company.enterpriseValue],
      ["Stock Price", company.stockPrice],
      ["Revenue", company.revenue],
      ["Net Income", company.netIncome],
      ["Operating Income", company.operatingIncome],
      ["EBITDA", company.ebitda],
      ["EPS", company.eps],
      ["PE Ratio", company.peRatio],
      ["Cash", company.cash],
      ["Assets", company.assets],
      ["Liabilities", company.liabilities],
      ["Equity", company.equity],
      ["Debt", company.debt],
      ["Free Cash Flow", company.freeCashFlow],
      ["R&D Spend", company.rdSpend],
      ["Employees", company.employees],
      ["Dividend", company.dividend],
      ["Fiscal Year", company.fiscalYear],
    ].filter(([, v]) => v);

    const csv = ["Metric,Value", ...fields.map(([k, v]) => `"${k}","${v}"`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${company.slug || "company"}-financials.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleContainer
      title="Financial Intelligence"
      description={`${company.isPublic ? "Public company" : "Private company"} · Fiscal year ${company.fiscalYear || "N/A"} · Reporting currency: USD`}
      provenance={{ source: prov.financials?.source || "Yahoo Finance & SEC Filings", lastVerified: company.lastSyncSuccess }}
      onExport={handleExport}
    >
      {/* Valuation */}
      <SectionHeader title="Market Valuation" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
        <MetricCard label="MARKET CAP"       value={company.marketCap}        sub="Current" />
        <MetricCard label="ENTERPRISE VALUE" value={company.enterpriseValue}   sub="EV" />
        <MetricCard label="STOCK PRICE"      value={company.stockPrice && `$${company.stockPrice}`} sub={company.ticker || undefined} />
        <MetricCard label="52W HIGH"         value={company.fiftyTwoWeekHigh && `$${company.fiftyTwoWeekHigh}`} />
        <MetricCard label="52W LOW"          value={company.fiftyTwoWeekLow  && `$${company.fiftyTwoWeekLow}`}  />
        <MetricCard label="DIVIDEND"         value={company.dividend && `$${company.dividend}`} />
      </div>

      {/* Income Statement */}
      <SectionHeader title="Income Statement" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
        <MetricCard label="REVENUE"          value={company.revenue}        sub="Trailing 12m" />
        <MetricCard label="NET INCOME"       value={company.profit || company.netIncome} />
        <MetricCard label="OPERATING INCOME" value={company.operatingIncome} />
        <MetricCard label="EBITDA"           value={company.ebitda}          />
        <MetricCard label="GROSS PROFIT"     value={company.grossProfit}     />
        <MetricCard label="R&D SPEND"        value={company.rdSpend}         />
        <MetricCard label="EPS"              value={company.eps && `$${company.eps}`} sub="Diluted" />
        <MetricCard label="PE RATIO"         value={company.peRatio}         />
      </div>

      {/* Balance Sheet */}
      <SectionHeader title="Balance Sheet" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
        <MetricCard label="TOTAL ASSETS"     value={company.assets}      />
        <MetricCard label="TOTAL LIABILITIES" value={company.liabilities} />
        <MetricCard label="SHAREHOLDERS' EQ." value={company.equity}      />
        <MetricCard label="TOTAL DEBT"        value={company.debt}        />
        <MetricCard label="CASH & EQUIV."     value={company.cash}        />
        <MetricCard label="FREE CASH FLOW"    value={company.freeCashFlow} />
      </div>

      {/* Market Data */}
      {(company.sharesOutstanding || company.beta || company.earningsDate) && (
        <>
          <SectionHeader title="Market Data" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
            <MetricCard label="SHARES OUTSTANDING" value={company.sharesOutstanding} />
            <MetricCard label="BETA"               value={company.beta} />
            <MetricCard label="NEXT EARNINGS"      value={company.earningsDate} />
            <MetricCard label="FISCAL YEAR"        value={company.fiscalYear} />
            <MetricCard label="EMPLOYEES"          value={company.employees?.toLocaleString()} />
          </div>
        </>
      )}
    </ModuleContainer>
  );
}
