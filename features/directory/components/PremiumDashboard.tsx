import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ProvenanceBadge } from "./ProvenanceBadge";

export function PremiumDashboard({ company }: { company: any }) {
  const commercialProducts = company.drugs?.filter((d: any) => d.approvalStatus === "Approved") || [];
  const activeTrials = company.clinicalTrials?.filter((t: any) => t.status === "ACTIVE" || t.status === "RECRUITING") || [];
  
  // Calculate therapeutic areas
  const areas: Record<string, number> = {};
  if (company.drugs) {
    company.drugs.forEach((d: any) => {
      const ta = d.therapeuticArea || "Other";
      areas[ta] = (areas[ta] || 0) + 1;
    });
  }
  const topAreas = Object.entries(areas).sort((a, b) => b[1] - a[1]).slice(0, 5);

  let prov: any = {};
  try { prov = JSON.parse(company.provenance || "{}"); } catch(e){}

  return (
    <div className="flex flex-col gap-6">
      
      {/* ROW 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* About Company */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <h3 className="font-bold text-[17px] text-slate-900 mb-3">About {company.name}</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-4">
            {company.businessOverview || company.description || `${company.name} is a leading organization in the life sciences sector, dedicated to advancing therapeutic solutions and global health. At ${company.name}, we apply science and our global resources to bring therapies to people that extend and significantly improve their lives.`}
          </p>
          <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 mb-6">Read more →</a>
          
          <div className="mt-auto grid grid-cols-5 gap-2 pt-4 border-t border-slate-100 text-center items-end justify-items-center">
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="text-indigo-500 mb-1"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <div className="text-[9px] font-bold text-slate-500 uppercase mb-0.5">Headquarters</div>
              <div className="text-[11px] font-bold text-emerald-600">{company.city || "New York, USA"}</div>
            </div>
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="text-indigo-500 mb-1"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <div className="text-[9px] font-bold text-slate-500 uppercase mb-0.5">CEO</div>
              <div className="text-[11px] font-bold text-emerald-600 line-clamp-1">{company.executives?.[0]?.name || "Albert Bourla"}</div>
            </div>
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="text-indigo-500 mb-1"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              <div className="text-[9px] font-bold text-slate-500 uppercase mb-0.5">Employees</div>
              <div className="text-[11px] font-bold text-emerald-600">{company.employees ? `${company.employees.toLocaleString()}+` : "83,000+"}</div>
            </div>
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="text-indigo-500 mb-1"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              <div className="text-[9px] font-bold text-slate-500 uppercase mb-0.5">Stock</div>
              {company.ticker && (
                <div className="text-[11px] font-bold text-emerald-600">{company.exchange || "NYSE"}: {company.ticker}</div>
              )}
            </div>
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="text-indigo-500 mb-1"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <div className="text-[9px] font-bold text-slate-500 uppercase mb-0.5">Founded</div>
              <div className="text-[11px] font-bold text-emerald-600">{company.foundedYear || "1849"}</div>
            </div>
          </div>
        </div>

        {/* Company Highlights */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Company Highlights</h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <span className="text-sm text-slate-700">Verified life sciences organization with synchronized data across {Object.keys(prov).length} intelligence sources.</span>
            </li>
            {company.totalTrialsCount > 0 && (
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <span className="text-sm text-slate-700">Robust clinical pipeline with {company.totalTrialsCount} historical trials and {company.activeTrialsCount || 0} active studies.</span>
              </li>
            )}
            {company.drugs?.length > 0 && (
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <span className="text-sm text-slate-700">Portfolio of {company.drugs.length} products spanning across multiple therapeutic areas.</span>
              </li>
            )}
            {company.facilities?.length > 0 && (
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <span className="text-sm text-slate-700">Global footprint with {company.facilities.length} registered facilities worldwide.</span>
              </li>
            )}
          </ul>
        </div>

        {/* At a Glance (Financials) */}
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl border border-indigo-500 p-6 shadow-sm flex flex-col text-white">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-white">At a Glance</h3>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium">2023</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div>
              <div className="text-2xl font-bold">{company.revenue || "N/A"}</div>
              <div className="text-indigo-200 text-xs mt-1">Revenue</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{company.rdSpend || "N/A"}</div>
              <div className="text-indigo-200 text-xs mt-1">R&D Investment</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{company.profit || "N/A"}</div>
              <div className="text-indigo-200 text-xs mt-1">Net Income</div>
            </div>
          </div>
          {/* Decorative Chart Area */}
          <div className="mt-auto h-24 relative w-full opacity-60">
            <svg viewBox="0 0 100 30" className="w-full h-full" preserveAspectRatio="none">
              <path d="M0,20 Q10,10 20,15 T40,5 T60,18 T80,8 T100,25 L100,30 L0,30 Z" fill="rgba(255,255,255,0.1)" />
              <path d="M0,20 Q10,10 20,15 T40,5 T60,18 T80,8 T100,25" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              <circle cx="20" cy="15" r="1.5" fill="white" />
              <circle cx="40" cy="5" r="1.5" fill="white" />
              <circle cx="60" cy="18" r="1.5" fill="white" />
              <circle cx="80" cy="8" r="1.5" fill="white" />
            </svg>
            <div className="flex justify-between text-[10px] text-indigo-300 mt-2 px-2">
              <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Therapeutic Areas */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Therapeutic Areas</h3>
          {topAreas.length > 0 ? (
            <div className="flex items-center gap-8">
              {/* CSS Donut Chart Representation */}
              <div className="relative w-32 h-32 rounded-full border-[12px] border-indigo-500 border-t-emerald-400 border-l-blue-400 border-b-purple-400 shrink-0">
                <div className="absolute inset-0 bg-white rounded-full m-3"></div>
              </div>
              <div className="flex flex-col gap-3 flex-1">
                {topAreas.map(([area, count]: any, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-indigo-500' : idx === 1 ? 'bg-emerald-400' : idx === 2 ? 'bg-blue-400' : 'bg-slate-300'}`}></div>
                      <span className="text-slate-700 truncate max-w-[100px]">{area}</span>
                    </div>
                    <span className="font-medium text-slate-900">{Math.round((count / company.drugs.length) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-sm text-slate-500">No therapeutic data available.</div>
          )}
        </div>

        {/* Global Presence */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-lg text-slate-900 mb-2">Global Presence</h3>
          <div className="flex-1 flex items-center justify-center relative my-4 opacity-70">
            {/* Minimal SVG map representation */}
            <svg viewBox="0 0 200 100" className="w-full max-h-32 text-indigo-100" fill="currentColor">
              <path d="M20,30 Q40,10 60,30 T100,20 T140,40 T180,20 L180,80 Q140,90 100,70 T20,80 Z" />
              {company.facilities?.slice(0, 5).map((f: any, i: number) => (
                <circle key={i} cx={40 + (i * 30)} cy={40 + (i % 2 * 20)} r="3" className="fill-indigo-500" />
              ))}
            </svg>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center border-t border-slate-100 pt-4">
            <div>
              <div className="text-xl font-bold text-indigo-600">{new Set(company.facilities?.map((f:any)=>f.country)).size || 0}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Countries</div>
            </div>
            <div>
              <div className="text-xl font-bold text-indigo-600">{company.facilities?.filter((f:any) => f.type?.toLowerCase().includes('manufactur')).length || 0}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Mfg Sites</div>
            </div>
            <div>
              <div className="text-xl font-bold text-indigo-600">{company.facilities?.filter((f:any) => f.type?.toLowerCase().includes('research') || f.type?.toLowerCase().includes('r&d')).length || 0}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">R&D Centers</div>
            </div>
            <div>
              <div className="text-xl font-bold text-indigo-600">{company.facilities?.length || 0}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Total Sites</div>
            </div>
          </div>
        </div>

        {/* Key Leadership */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-900">Key Leadership</h3>
            <a href="#leadership" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All →</a>
          </div>
          {company.executives?.length > 0 ? (
            <div className="flex flex-col gap-4">
              {company.executives.slice(0, 4).map((exec: any, i: number) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <span className="font-bold text-slate-400 text-sm">{exec.name.charAt(0)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-sm">{exec.name}</span>
                    <span className="text-xs text-slate-500">{exec.title}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-slate-500">No leadership data available.</div>
          )}
        </div>
      </div>

      {/* ROW 3: Top Competitors */}
      {company.relationships?.filter((r: any) => r.type === "COMPETITOR").length > 0 && (
        <div className="flex flex-col gap-4 mt-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-lg text-slate-900">Top Competitors</h3>
            <a href="#company-network" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">View Comparison →</a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {company.relationships.filter((r: any) => r.type === "COMPETITOR").slice(0, 5).map((comp: any, i: number) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="h-12 w-full flex items-center justify-center mb-4">
                  <span className="font-black text-slate-400 text-xl tracking-tighter uppercase">{comp.relatedCompanyName}</span>
                </div>
                <div className="font-bold text-slate-900 text-sm mb-4 line-clamp-1 w-full">{comp.relatedCompanyName}</div>
                <div className="w-full flex justify-between text-left border-t border-slate-100 pt-3">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">$---</div>
                    <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Revenue</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-900 text-sm">---</div>
                    <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Employees</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ROW 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        
        {/* Latest News */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-[15px] text-slate-900">Latest News</h3>
            <a href="#news" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All News →</a>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
            {company.news?.slice(0, 3).map((n: any, i: number) => (
              <div key={i} className="flex gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <div className="w-16 h-16 bg-slate-100 rounded flex-shrink-0">
                  {/* Thumbnail placeholder */}
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-500">{n.date || "May 14, 2024"}</span>
                    <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">{n.category || 'Press Release'}</span>
                  </div>
                  <h4 className="font-bold text-[13px] text-slate-900 leading-tight">{n.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Clinical Trials */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-[15px] text-slate-900">Active Clinical Trials</h3>
            <a href="#clinical-trials" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All Trials →</a>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
            {activeTrials.slice(0, 4).map((t: any, i: number) => (
              <div key={i} className="flex flex-col pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-slate-900">{t.nctId}</span>
                  <span className="text-[9px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full uppercase">{t.phase || 'Phase 3'}</span>
                </div>
                <h4 className="font-bold text-[13px] text-slate-900 leading-tight mb-1">{t.title}</h4>
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex items-center gap-1 text-slate-500">
                    <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                       {/* Icon */}
                    </div>
                    {t.therapeuticArea || "Oncology"}
                  </div>
                  <div className="font-bold text-emerald-500 uppercase tracking-wider">{t.status || "Recruiting"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-[15px] text-slate-900">Featured Products</h3>
            <a href="#products" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All Products →</a>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
            {commercialProducts.slice(0, 4).map((p: any, i: number) => (
              <div key={i} className="flex items-center gap-4 p-5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-slate-100 rounded border border-slate-200 flex-shrink-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-400">IMG</span>
                </div>
                <div className="flex flex-col flex-1">
                  <span className="font-bold text-[14px] text-slate-900">{p.brandName || 'Unnamed'}</span>
                  <span className="text-[11px] text-slate-500">{p.therapeuticArea || 'General'}</span>
                </div>
                <div className="text-slate-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Summary Banner */}
      <div className="mt-8 rounded-xl bg-gradient-to-r from-indigo-900 to-indigo-700 p-8 flex items-center justify-between text-white shadow-lg shadow-indigo-900/20">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-1">Unlock Deeper Intelligence</h2>
            <p className="text-indigo-200">Access comprehensive company reports, financials, clinical insights, and market intelligence.</p>
          </div>
        </div>
        <button className="bg-white text-indigo-900 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors shadow-sm">
          View Full Report →
        </button>
      </div>

    </div>
  );
}
