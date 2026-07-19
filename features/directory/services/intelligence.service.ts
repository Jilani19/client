import { api } from "../../../lib/axios";

export const intelligenceApi = {
  async getCompanies(params = {}) {
    const response = await api.get("/companies", { params });
    return response.data;
  },
  async searchCompanies(q: string) {
    const response = await api.get("/companies/search", { params: { search: q } });
    return response.data;
  },
  async getCompany(slug: string) {
    const response = await api.get(`/companies/${slug}/overview`);
    return response.data;
  },
  async getCategories() {
    const response = await api.get("/companies/categories");
    return response.data;
  },
  async getStats() {
    const response = await api.get("/companies/stats");
    return response.data;
  },
  async getTab(slug: string, tab: string, params: any = {}) {
    const response = await api.get(`/companies/${slug}/${tab}`, { params });
    return response.data;
  }
};
