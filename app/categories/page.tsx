"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Pill, Dna, HeartPulse, Activity, Factory, Package, Search, ArrowRight } from "lucide-react";
import { Container } from "../../components/layout/Container";
import Link from "next/link";
import { intelligenceApi } from "../../features/directory/services/intelligence.service";

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<any[]>([]);

  React.useEffect(() => {
    intelligenceApi.getCategories().then(res => {
      setCategories(res.data || []);
    }).catch(console.error);
  }, []);

  const displayCategories = categories.map((c, idx) => {
    const icons = [Pill, Dna, Activity, HeartPulse, Factory, Package];
    const colors = ["text-blue-500", "text-purple-500", "text-teal-500", "text-rose-500", "text-lime-500", "text-sky-500"];
    const bgs = ["bg-blue-50", "bg-purple-50", "bg-teal-50", "bg-rose-50", "bg-lime-50", "bg-sky-50"];
    return {
      slug: c.name.toLowerCase().replace(/\s+/g, '-'),
      title: c.name,
      count: `${c.count} Companies`,
      icon: icons[idx % icons.length],
      color: colors[idx % colors.length],
      bg: bgs[idx % bgs.length],
      desc: "Companies specialized in this sector."
    };
  });

  const filtered = displayCategories.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 dark:bg-transparent pt-32 pb-24">
      <Container>
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Explore Categories</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">Browse our comprehensive directory of life science organizations organized by specialization.</p>
          </div>
          <div className="relative w-full md:w-80 shrink-0">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl shadow-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Categories Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link 
                  href={`/categories/${cat.slug}`}
                  className="flex flex-col h-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-500/50 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl ${cat.bg} dark:bg-white/10 ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <cat.icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-full">
                      {cat.count}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">{cat.title}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6 flex-1 line-clamp-2 leading-relaxed">
                    {cat.desc}
                  </p>
                  <div className="flex items-center text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-auto">
                    View Category <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl">
            <Search size={32} className="text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No categories found</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">We couldn't find any categories matching "{search}".</p>
          </div>
        )}

      </Container>
    </div>
  );
}
