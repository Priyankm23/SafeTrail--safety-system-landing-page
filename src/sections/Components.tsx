"use client";

import { motion } from 'framer-motion';
import { Smartphone, LayoutDashboard, Database, Cpu, GitBranch, ExternalLink, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const systems = [
  {
    icon: Smartphone,
    title: "Tourist Mobile App",
    tech: ["React Native", "Expo", "TypeScript", "Mapbox"],
    description: "The primary safety tool for travelers. Features 3-tier SOS panic button, live map, geofence alerts, digital ID, and offline protocols.",
    github: "https://github.com/Meetpatel006/smart-safety",
    live: null,
  },
  {
    icon: LayoutDashboard,
    title: "Authority Dashboard",
    tech: ["React", "TypeScript", "Vite", "shadcn/ui"],
    description: "Command centre for law enforcement. Live SOS feed, heatmaps, unit assignment, and complete tourist profile management.",
    github: "https://github.com/Priyankm23/authority-dashboard",
    live: "https://safetrail-authority-dashboard.vercel.app/",
  },
  {
    icon: Database,
    title: "Node.js Backend",
    tech: ["Node.js", "Express", "MongoDB", "Socket.IO", "Ethers.js"],
    description: "Core API engine handling registration, Polygon L2 blockchain anchoring, SOS routing, 30-min risk scoring, and real-time sync.",
    github: "https://github.com/Priyankm23/smart-tourist-safety-app-backend",
    live: null,
  },
  {
    icon: Cpu,
    title: "Path Deviation Service",
    tech: ["Python", "FastAPI", "Docker", "XGBoost"],
    description: "Standalone microservice monitoring tourist itineraries. Triggers automated alerts when significant route deviation occurs.",
    github: "https://github.com/Meetpatel006/path-deviation",
    live: null,
  }
];

export default function Components() {
  return (
    <section id="components" className="py-24 relative overflow-hidden section-white isolate">
      {/* Background Video */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-beige-50">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-80"
          aria-hidden="true"
        >
          <source src="/abstract1.mp4" type="video/mp4" />
        </video>
        {/* Light overlay to allow video motion to shine through while keeping text clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-white/50" />
      </div>

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ── Header ─────────────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="eyebrow mb-4">System Components</p>
            <h2
              className="text-4xl md:text-5xl font-black text-beige-900 leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The four pillars of<br />
              <span className="text-electric-blue">SafeTrail ecosystem</span>
            </h2>
            <p className="text-beige-800 font-medium text-sm leading-relaxed mt-4">
              Each component is a specialized system working in seamless synchronization
              to protect every tourist journey.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
          >
            <Link
              href="https://github.com/Meetpatel006"
              target="_blank"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-electric-blue text-white font-bold text-sm hover:bg-blue-600 transition-all active:scale-95 shadow-sm flex-shrink-0 group"
            >
              <GitBranch className="w-4 h-4" />
              View on GitHub
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* ── Component cards ─────────────────────────── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
          {systems.map((system, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative flex flex-col justify-between gap-5 p-7 rounded-2xl bg-white/90 backdrop-blur-md border border-beige-200/90 hover:border-electric-blue/40 shadow-xs hover:shadow-md transition-all duration-300 group overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-electric-blue/30 group-hover:bg-electric-blue transition-colors duration-300" />

              <div>
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-electric-blue/10 text-electric-blue group-hover:bg-electric-blue group-hover:text-white transition-all duration-300 mb-5">
                  <system.icon className="w-5 h-5 transition-colors duration-300" />
                </div>

                {/* Title + Tech Stack */}
                <h3
                  className="text-lg font-bold text-beige-900 mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {system.title}
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {system.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-beige-100/80 text-beige-800 border border-beige-200/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-beige-800 font-medium leading-relaxed">
                  {system.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-4 border-t border-beige-100/80">
                <Link
                  href={system.github}
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-beige-50/90 border border-beige-200/80 text-xs font-bold text-beige-800 hover:bg-electric-blue/10 hover:text-electric-blue hover:border-electric-blue/30 transition-all"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  Codebase
                </Link>
                {system.live && (
                  <Link
                    href={system.live as string}
                    target="_blank"
                    className="w-9 h-9 rounded-lg bg-beige-50/90 border border-beige-200/80 flex items-center justify-center hover:bg-electric-blue hover:text-white hover:border-electric-blue transition-all group/ext"
                    title="Live Dashboard Demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-beige-600 group-hover/ext:text-white transition-colors" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
