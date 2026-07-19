export interface CompanyStats {
  products: number;
  clinicalTrials: number;
  pipeline: number;
  leadership: number;
  financials: number;
  news: number;
  documents: number;
  facilities: number;
  publications: number;
  patents: number;
  contacts: number;
  relationships: number;
  countries: number;
  employees: number;
  revenue: number;
}

/**
 * Normalizes raw company data from the API into a flat stats object.
 * This function is the single source of truth for all UI components that
 * display counts or numeric metrics.
 */
export function buildCompanyStats(company: any): CompanyStats {
  const count = company._count ?? {};
  const facilities = company.facilities ?? [];

  return {
    products: count.products ?? company.drugs?.length ?? 0,
    clinicalTrials: count.clinicalTrials ?? company.clinicalTrials?.length ?? 0,
    pipeline: count.pipelineAssets ?? company.pipeline?.length ?? 0,
    leadership: count.executives ?? company.executives?.length ?? 0,
    financials: count.financials ?? company.financials?.length ?? 0,
    news: count.news ?? company.news?.length ?? 0,
    documents: count.documents ?? company.documents?.length ?? 0,
    facilities: count.facilities ?? facilities.length,
    publications: count.publications ?? company.publications?.length ?? 0,
    patents: count.patents ?? company.patents?.length ?? 0,
    contacts: count.contacts ?? company.contacts?.length ?? 0,
    relationships: count.relationships ?? company.relationships?.length ?? 0,
    countries:
      company._countriesCount ??
      new Set(facilities.map((f: any) => f.country)).size,
    employees: company.employees ?? 0,
    revenue: company.revenue ?? 0,
  };
}
