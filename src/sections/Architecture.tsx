"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Smartphone,
  Database,
  Cpu,
  LayoutDashboard,
  Link as LinkIcon,
  ZoomIn,
} from "lucide-react";

const components = [
  {
    icon: Smartphone,
    label: "Tourist App",
    sublabel: "React Native / Expo",
  },
  {
    icon: Database,
    label: "Node.js API",
    sublabel: "Backend / MongoDB",
  },
  {
    icon: Cpu,
    label: "Path Service",
    sublabel: "Python / FastAPI",
  },
  {
    icon: LayoutDashboard,
    label: "Auth Dashboard",
    sublabel: "React / Vite",
  },
  {
    icon: LinkIcon,
    label: "Blockchain",
    sublabel: "Polygon L2",
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="pt-24 pb-20 relative overflow-hidden section-white">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ── Header ──────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="eyebrow mb-4">System Design</p>
            <h2
              className="text-4xl md:text-5xl font-black text-beige-900 leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Robust & Transparent<br />
              <span className="text-electric-blue">System Architecture</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            className="text-beige-600 max-w-md text-base leading-relaxed"
          >
            SafeTrail isn&apos;t just an app — it&apos;s a multi-layer safety ecosystem: Node.js core,
            distributed Python microservices for path analysis, and a Polygon blockchain layer for
            immutable audit trails, all working in real time.
          </motion.p>
        </div>

        {/* ── Architecture Diagram Card ─────────────────────── */}
        <motion.a
          href="/images/architecture diagram.png"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="group relative block w-full rounded-2xl overflow-hidden cursor-zoom-in bg-white border border-beige-200 shadow-xs hover:shadow-lg hover:border-electric-blue/30 transition-all duration-300"
          title="Click to view full-size architecture diagram"
        >
          {/* Diagram */}
          <Image
            src="/images/architecture diagram.png"
            alt="SafeTrail System Architecture Diagram"
            width={1400}
            height={840}
            className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.01]"
            priority
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-beige-900/0 group-hover:bg-beige-900/5 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-100 flex items-center gap-2 px-5 py-2.5 bg-white/95 border border-beige-200 rounded-full shadow-lg backdrop-blur-sm text-xs font-extrabold uppercase tracking-wider text-beige-800">
              <ZoomIn className="w-4 h-4 text-electric-blue" />
              Open full diagram
            </div>
          </div>

          {/* Status badge */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-1.5 bg-white/95 border border-beige-200/80 rounded-full shadow-xs backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-safe animate-pulse" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-beige-700">System Architecture</span>
          </div>

          {/* Top-left label */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/95 border border-beige-200/80 rounded-full shadow-xs backdrop-blur-sm">
            <span className="text-[10px] font-bold uppercase tracking-widest text-beige-600">Click to expand</span>
          </div>
        </motion.a>

        {/* ── Minimalist Component Pills ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center items-center gap-4"
        >
          {components.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.22 + i * 0.06 }}
              className="flex items-center gap-3.5 px-5 py-3.5 rounded-xl bg-white border border-beige-200/80 shadow-xs hover:border-electric-blue/40 hover:shadow-md transition-all duration-300 group cursor-default"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-electric-blue/10 text-electric-blue group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                <c.icon className="w-5 h-5 transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-beige-900 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                  {c.label}
                </p>
                <p className="text-[10px] font-medium text-beige-500 mt-0.5">{c.sublabel}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Caption */}
        <p className="text-center text-xs text-beige-500 mt-6 font-medium">
          5 interconnected services · Real-time data flow via Socket.IO · Polygon blockchain audit trail
        </p>
      </div>
    </section>
  );
}
