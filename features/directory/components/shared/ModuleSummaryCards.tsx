"use client";
import React from 'react';

export interface SummaryCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  onClick?: () => void;
}

export function ModuleSummaryCards({ cards }: { cards: SummaryCardProps[] }) {
  if (!cards || cards.length === 0) return null;
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
      {cards.map((card, i) => (
        <div 
          key={i} 
          onClick={card.onClick}
          className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all ${card.onClick ? 'cursor-pointer hover:border-indigo-300 hover:shadow-md active:scale-[0.98]' : ''}`}
        >
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{card.label}</span>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold text-slate-900 leading-none">{card.value}</span>
            {card.trend && (
              <span className={`text-xs font-medium mb-0.5 ${
                card.trendDirection === 'up' ? 'text-emerald-600' : 
                card.trendDirection === 'down' ? 'text-rose-600' : 'text-slate-500'
              }`}>
                {card.trendDirection === 'up' && '↑ '}
                {card.trendDirection === 'down' && '↓ '}
                {card.trend}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
