"use client";
import React from "react";
import { Container } from "../../../../components/layout/Container";
import { Section } from "../../../../components/layout/Section";

export function IndustryInsights() {
  return (
    <Section id="IndustryInsights" className="bg-white py-8 lg:py-10 overflow-hidden">
      <Container>
        <div className="flex flex-col gap-6">

          <div className="flex items-end justify-between border-b border-slate-100 pb-3">
            <div className="flex flex-col">
              <h2 className="text-xl lg:text-[22px] font-black text-slate-900 mb-0.5 tracking-tight">
                Latest Insights & Resources
              </h2>
              <p className="text-slate-500 font-medium text-[12px] lg:text-[13px]">
                Stay updated with the latest industry news and insights
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-slate-50 rounded-xl border border-slate-100">
            <div className="w-12 h-12 bg-white shadow-sm rounded-full flex items-center justify-center mb-3">
              <span className="text-slate-400 text-xl">📰</span>
            </div>
            <h3 className="text-[15px] font-bold text-slate-900 mb-1">No insights available</h3>
            <p className="text-[13px] text-slate-500 max-w-[300px]">
              We are currently gathering the latest verified industry news and market analysis. Check back later.
            </p>
          </div>

        </div>
      </Container>
    </Section>
  );
}
