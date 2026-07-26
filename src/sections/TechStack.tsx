"use client";

import { motion } from 'framer-motion';

const row1 = [
  { label: "React Native", category: "Mobile" },
  { label: "Expo",         category: "Mobile" },
  { label: "TypeScript",   category: "Frontend" },
  { label: "React",        category: "Frontend" },
  { label: "Vite",         category: "Frontend" },
  { label: "Node.js",      category: "Backend" },
  { label: "Express.js",   category: "Backend" },
  { label: "MongoDB",      category: "Backend" },
  { label: "Mongoose",     category: "Backend" },
  { label: "Socket.IO",    category: "Realtime" },
  { label: "JWT",          category: "Security" },
  { label: "bcryptjs",     category: "Security" },
  // duplicate for infinite loop
  { label: "React Native", category: "Mobile" },
  { label: "Expo",         category: "Mobile" },
  { label: "TypeScript",   category: "Frontend" },
  { label: "React",        category: "Frontend" },
  { label: "Vite",         category: "Frontend" },
  { label: "Node.js",      category: "Backend" },
  { label: "Express.js",   category: "Backend" },
  { label: "MongoDB",      category: "Backend" },
  { label: "Mongoose",     category: "Backend" },
  { label: "Socket.IO",    category: "Realtime" },
  { label: "JWT",          category: "Security" },
  { label: "bcryptjs",     category: "Security" },
];

const row2 = [
  { label: "Python",           category: "ML" },
  { label: "FastAPI",          category: "ML" },
  { label: "scikit-learn",     category: "ML" },
  { label: "XGBoost",          category: "ML" },
  { label: "PyTorch",          category: "ML" },
  { label: "Polygon (L2)",     category: "Blockchain" },
  { label: "Ethers.js",        category: "Blockchain" },
  { label: "Smart Contracts",  category: "Blockchain" },
  { label: "AES-256",          category: "Security" },
  { label: "Docker",           category: "Infra" },
  { label: "GitHub Actions",   category: "Infra" },
  { label: "Mapbox",           category: "Maps" },
  { label: "GeoJSON",          category: "Maps" },
  { label: "Haversine",        category: "Maps" },
  // duplicate
  { label: "Python",           category: "ML" },
  { label: "FastAPI",          category: "ML" },
  { label: "scikit-learn",     category: "ML" },
  { label: "XGBoost",          category: "ML" },
  { label: "PyTorch",          category: "ML" },
  { label: "Polygon (L2)",     category: "Blockchain" },
  { label: "Ethers.js",        category: "Blockchain" },
  { label: "Smart Contracts",  category: "Blockchain" },
  { label: "AES-256",          category: "Security" },
  { label: "Docker",           category: "Infra" },
  { label: "GitHub Actions",   category: "Infra" },
  { label: "Mapbox",           category: "Maps" },
  { label: "GeoJSON",          category: "Maps" },
  { label: "Haversine",        category: "Maps" },
];

const categoryStyle: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  "Mobile":      { bg: "bg-blue-50",    text: "text-electric-blue", border: "border-blue-200",    dot: "#1d6fc4" },
  "Frontend":    { bg: "bg-sky-50",     text: "text-sky-600",       border: "border-sky-200",     dot: "#0284c7" },
  "Backend":     { bg: "bg-emerald-50", text: "text-emerald-700",   border: "border-emerald-200", dot: "#0f9b6b" },
  "Realtime":    { bg: "bg-teal-50",    text: "text-teal-600",      border: "border-teal-200",    dot: "#0d9488" },
  "Security":    { bg: "bg-beige-100",  text: "text-beige-700",     border: "border-beige-200",   dot: "#8a6642" },
  "ML":          { bg: "bg-purple-50",  text: "text-purple-600",    border: "border-purple-200",  dot: "#9333ea" },
  "Blockchain":  { bg: "bg-orange-50",  text: "text-orange-600",    border: "border-orange-200",  dot: "#ea580c" },
  "Infra":       { bg: "bg-slate-50",   text: "text-slate-600",     border: "border-slate-200",   dot: "#475569" },
  "Maps":        { bg: "bg-lime-50",    text: "text-lime-700",      border: "border-lime-200",    dot: "#65a30d" },
};

function Badge({ label, category }: { label: string; category: string }) {
  const s = categoryStyle[category] ?? categoryStyle["Security"];
  return (
    <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${s.bg} ${s.border} flex-shrink-0 select-none`}>
      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.dot }} />
      <span className={`text-xs font-bold ${s.text} whitespace-nowrap`}>{label}</span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 section-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow mb-4">Tech Ecosystem</p>
            <h2
              className="text-4xl md:text-5xl font-black text-beige-900 tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-playfair, 'Playfair Display', Georgia, serif)" }}
            >
              A Modern{" "}
              <span className="text-electric-blue">Tech Stack</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-beige-600 max-w-sm text-sm leading-relaxed"
          >
            Industry-standard tools and frameworks ensuring low-latency
            response times and enterprise-grade security across 6 technology layers.
          </motion.p>
        </div>
      </div>

      {/* ── Marquee rows ─────────────────────────────── */}
      <div className="flex flex-col gap-4">
        {/* Row 1 — scrolls left */}
        <div className="marquee-wrap py-1">
          <div className="marquee-track marquee-left">
            {row1.map((item, i) => (
              <Badge key={i} label={item.label} category={item.category} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="marquee-wrap py-1">
          <div className="marquee-track marquee-right">
            {row2.map((item, i) => (
              <Badge key={i} label={item.label} category={item.category} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Category legend ──────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.entries(categoryStyle).map(([cat, s]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: s.dot }} />
              <span className="text-[10px] font-semibold text-beige-500 uppercase tracking-wide">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
