"use client";

import { motion } from 'framer-motion';
import { Mountain, SignalHigh, CloudRain, PawPrint, Languages, Clock, ArrowRight } from 'lucide-react';

const problems = [
  {
    num: '01',
    icon: Mountain,
    title: 'Remote & Challenging Terrain',
    description:
      "Difficult geography in India's hilly and forested regions makes traditional rescue access dangerously slow. Standard GPS is unreliable and rescue units struggle to locate exact positions.",
    tag: 'Terrain',
  },
  {
    num: '02',
    icon: SignalHigh,
    title: 'Limited Network Connectivity',
    description:
      "Signal shadow zones are common in national parks, hill stations, and tribal belts. Most SOS apps fail silently when there's no data — a critical failure when seconds matter.",
    tag: 'Infrastructure',
  },
  {
    num: '03',
    icon: CloudRain,
    title: 'Sudden Weather & Natural Events',
    description:
      'Monsoon flash floods, landslides, and cyclones can strand tourists without warning. Real-time alerts are absent in most tourism planning tools available today.',
    tag: 'Environment',
  },
  {
    num: '04',
    icon: PawPrint,
    title: 'Untracked Wildlife Corridors',
    description:
      "Eco-tourism brings tourists into zones with active wildlife movement. Without a dynamic overlay of risk areas, even guided tours can unknowingly enter high-danger corridors.",
    tag: 'Wildlife',
  },
  {
    num: '05',
    icon: Languages,
    title: 'Language & Communication Barrier',
    description:
      "Non-local travelers — especially international tourists — cannot effectively communicate emergencies to local residents or regional authority operators in a crisis.",
    tag: 'Communication',
  },
  {
    num: '06',
    icon: Clock,
    title: 'Fragmented Emergency Response',
    description:
      'Without a unified monitoring layer, authorities receive emergency information too late, through too many channels, with no centralized coordination or prioritization system.',
    tag: 'Response',
  },
];

export default function ProblemStatement() {
  return (
    <section id="problems" className="py-24 relative overflow-hidden section-white isolate">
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
          <source src="/abstract.mp4" type="video/mp4" />
        </video>
        {/* Light overlay to allow video motion to shine through while keeping text clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-white/50" />
      </div>

      {/* Subtle grid background overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="eyebrow mb-4">The Problem Space</p>
            <h2
              className="text-4xl md:text-5xl font-black text-beige-900 leading-[1.08] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Why tourist safety<br />
              in India demands<br />
              <span className="text-electric-blue">a dedicated system</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="max-w-sm"
          >
            <p className="text-beige-800 font-medium text-base leading-relaxed">
              Generic safety apps aren&apos;t designed for India&apos;s geographic complexity,
              infrastructure gaps, or the scale of tourism across 28 states and 8 union territories.
            </p>
          </motion.div>
        </div>

        {/* ── 2×3 Problem card grid ──────────────────────────── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="relative flex flex-col gap-4 p-7 rounded-2xl bg-white/90 backdrop-blur-md border border-beige-200/90 hover:border-electric-blue/40 shadow-xs hover:shadow-md transition-all duration-300 group overflow-hidden"
            >
              {/* Number watermark */}
              <span
                className="absolute top-4 right-5 text-5xl font-black leading-none select-none text-beige-300/40 group-hover:text-electric-blue/15 transition-colors duration-300"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {p.num}
              </span>

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-electric-blue/10 text-electric-blue group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                <p.icon className="w-5 h-5 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2.5">
                <h3 className="text-base font-bold text-beige-900 leading-snug pr-8" style={{ fontFamily: "var(--font-display)" }}>
                  {p.title}
                </h3>
                <p className="text-sm text-beige-700 leading-relaxed">{p.description}</p>
              </div>

              {/* Tag */}
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md w-fit mt-auto bg-beige-100/80 text-beige-800 group-hover:bg-electric-blue/10 group-hover:text-electric-blue transition-colors duration-300">
                {p.tag}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ── Footer callout ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 rounded-2xl border border-beige-200 bg-white/90 backdrop-blur-md shadow-xs"
        >
          <div>
            <p className="eyebrow mb-2">SafeTrail solves all six</p>
            <p className="text-xl font-bold text-beige-900" style={{ fontFamily: "var(--font-display)" }}>
              One platform. Every layer of risk. Covered.
            </p>
          </div>
          <a
            href="#features"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-electric-blue hover:bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md active:scale-95"
          >
            See How It Works
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
