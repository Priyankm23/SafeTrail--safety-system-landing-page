"use client";

import {
  AlertCircle,
  ShieldCheck,
  Map,
  Layers,
  LayoutDashboard,
  Cpu,
} from "lucide-react";

const capabilities = [
  {
    num: "01",
    tag: "SOS & Emergency Escalation",
    icon: AlertCircle,
    title: "3-Tier Panic Response & Fallback",
    desc: "Proportional Help, Urgent, and SOS alert tiers. SOS records live location and safety score snapshot, broadcasting via Socket.IO while an automated fallback escalates unacknowledged alerts.",
  },
  {
    num: "02",
    tag: "Blockchain Audit & Trust",
    icon: ShieldCheck,
    title: "Polygon L2 Digital Tourist ID",
    desc: "Keccak-256 hashed tourist registration and SOS events anchored permanently on Polygon L2. Time-limited QR tokens allow police officers to verify tourist identities and incident histories offline.",
  },
  {
    num: "03",
    tag: "Dynamic Risk Engine",
    icon: Map,
    title: "30-Min Automated Map Grid Scoring",
    desc: "Background service partitions the map into ~500m grid cells, scoring risk from recent SOS alerts and crowdsourced reports using Haversine distance and stepped time-decay to prevent false positives.",
  },
  {
    num: "04",
    tag: "Geofence Architecture",
    icon: Layers,
    title: "Three-Layer Auto-Expiring Geofences",
    desc: "Combines pre-seeded Static Danger Zones, dynamic 30-minute Risk Grids, and Itinerary-driven Destination Geofences that auto-generate upon trip save and automatically expire when trips end.",
  },
  {
    num: "05",
    tag: "Authority Operations",
    icon: LayoutDashboard,
    title: "Command Center & Unit Dispatch",
    desc: "Single Express REST + Socket.IO API powering real-time situation maps, instant audio SOS alerts, tourist heatmaps, field unit dispatch assignments, and role-guarded profile management.",
  },
  {
    num: "06",
    tag: "Microservices & Groups",
    icon: Cpu,
    title: "Python Path Microservice & Group Sync",
    desc: "Dedicated FastAPI microservice detects path deviations in real time. Tour admins manage rosters, share join codes, sync day-wise itineraries, and validate crowdsourced hazard reports.",
  },
];

export default function Features() {
  const doubleCapabilities = [...capabilities, ...capabilities];

  return (
    <section id="features" className="pt-20 pb-24 relative overflow-hidden section-white select-none">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-14 text-center">
        <p className="eyebrow mb-4">Platform Capabilities</p>
        <h2
          className="text-4xl md:text-5xl font-black text-beige-900 leading-tight tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          System features,<br />
          <span className="text-electric-blue">verified by architecture</span>
        </h2>
        <p className="text-beige-600 max-w-xl mx-auto mt-4 text-base leading-relaxed">
          Essential safety features designed for real-world reliability, continuously backed by our core backend microservices.
        </p>
      </div>

      {/* ── Marquee Container with Blurred Edges ──────────────── */}
      <div className="marquee-wrap w-full py-4">
        <div className="marquee-track marquee-left flex gap-6" style={{ animationDuration: "42s" }}>
          {doubleCapabilities.map((c, i) => {
            const IconComp = c.icon;
            return (
              <div
                key={i}
                className="w-[340px] sm:w-[400px] shrink-0 rounded-2xl bg-white border border-beige-200/90 shadow-xs hover:shadow-md hover:border-electric-blue/40 p-7 sm:p-8 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Top Watermark Number */}
                <span
                  className="absolute top-4 right-5 text-5xl sm:text-6xl font-black leading-none select-none text-beige-200/30"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {c.num}
                </span>

                <div>
                  {/* Header Tag & Icon */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-electric-blue/10 text-electric-blue">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-electric-blue/10 text-electric-blue">
                      {c.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-xl font-bold text-beige-900 leading-snug mb-3 pr-8"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {c.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-beige-600 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
