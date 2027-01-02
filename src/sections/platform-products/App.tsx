import React from "react";
import {
  AlertTriangle,
  Cpu,
  HardDrive,
  Layers,
  Map,
  Radio,
  ShieldCheck,
} from "lucide-react";

const CARD_ICONS = [
  AlertTriangle,
  ShieldCheck,
  Cpu,
  HardDrive,
  Map,
  Layers,
  Radio,
];

const products: Array<[string, string, React.ReactNode]> = [
  [
    "database",
    "3-Tier SOS Alerts",
    <>
      Send Help, Urgent, or SOS alerts in one tap — delivered over{" "}
      <strong>live sockets or offline SMS when signal fades.</strong>
    </>,
  ],
  [
    "auth",
    "Verified Digital ID",
    <>
      <strong>Encrypted traveler pass</strong> stored on-device so responders
      can scan and verify identity offline.
    </>,
  ],
  [
    "edge",
    "Route Deviation Alerts",
    <>
      Detects when a traveler{" "}
      <strong>drifts off their planned trail</strong> and notifies nearby
      authorities.
    </>,
  ],
  [
    "storage",
    "Offline Trip Cache",
    <>
      <strong>Saved routes, group rosters,</strong> and emergency contacts stay
      available in zero-network zones.
    </>,
  ],
  [
    "realtime",
    "500m Area Risk Grid",
    <>
      <strong>Continuously scored 500-meter safety zones</strong> updated from
      recent incident reports.
    </>,
  ],
  [
    "vector",
    "Smart Trip Geofences",
    <>
      Builds <strong>temporary safety boundaries</strong> around your trip
      itinerary that expire after travel ends.
    </>,
  ],
  [
    "api",
    "Authority Dispatch",
    <>
      Streams live incident locations into{" "}
      <strong>local police and rescue consoles.</strong>
    </>,
  ],
];

function SosVector() {
  return (
    <svg viewBox="0 0 280 280" fill="none" aria-hidden="true" className="vector-graphic sos-svg">
      <circle cx="140" cy="140" r="112" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="4 4" strokeWidth="1.5" />
      <circle cx="140" cy="140" r="82" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.5" />
      <circle cx="140" cy="140" r="52" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="140" cy="140" r="24" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="140" cy="140" r="6" fill="currentColor" />
      <circle cx="218" cy="96" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="72" cy="186" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="196" cy="212" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function DigitalIdVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      <rect x="34" y="20" width="152" height="110" rx="12" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      <rect x="52" y="42" width="42" height="42" rx="6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="64" y="54" width="18" height="18" rx="3" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
      <line x1="110" y1="50" x2="164" y2="50" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      <line x1="110" y1="64" x2="152" y2="64" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
      <line x1="110" y1="78" x2="140" y2="78" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <path d="M54 106h74" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="158" cy="106" r="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="m153.5 106 3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PathDeviationVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      <path
        d="M28 112 C68 106, 94 68, 130 64 C162 60, 182 42, 198 30"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M28 112 C68 106, 94 68, 130 64 C148 64, 162 96, 188 114"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="28" cy="112" r="4.5" fill="currentColor" />
      <circle cx="130" cy="64" r="4" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <circle cx="188" cy="114" r="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="188" cy="114" r="3.5" fill="currentColor" />
    </svg>
  );
}

function OfflineCacheVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      <rect x="64" y="20" width="92" height="104" rx="10" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />
      <rect x="50" y="30" width="120" height="104" rx="12" fill="#fff" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
      <rect x="68" y="50" width="84" height="16" rx="5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="68" y="76" width="84" height="16" rx="5" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
      <rect x="68" y="102" width="54" height="14" rx="5" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" />
      <circle cx="144" cy="109" r="7" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
      <path d="m141 109 2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const GRID_OPACITIES = [
  0.06, 0.1, 0.24, 0.08,
  0.12, 0.42, 0.28, 0.1,
  0.22, 0.56, 0.48, 0.16,
  0.08, 0.2, 0.14, 0.06,
];

function RiskGridVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      {GRID_OPACITIES.map((op, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 42 + col * 36;
        const y = 14 + row * 31;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="28"
            height="24"
            rx="5"
            fill="currentColor"
            fillOpacity={op}
            stroke="currentColor"
            strokeOpacity={op > 0.35 ? 0.5 : 0.18}
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}

function GeofenceVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      <polygon
        points="44,34 166,24 188,88 114,126 32,96"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <circle cx="44" cy="34" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="166" cy="24" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="188" cy="88" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="114" cy="126" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="96" r="4" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="110" cy="74" r="14" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="110" cy="74" r="4.5" fill="currentColor" />
    </svg>
  );
}

function DispatchVector() {
  return (
    <svg viewBox="0 0 220 150" fill="none" aria-hidden="true" className="vector-graphic">
      <line x1="110" y1="75" x2="48" y2="38" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <line x1="110" y1="75" x2="172" y2="38" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <line x1="110" y1="75" x2="48" y2="112" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <line x1="110" y1="75" x2="172" y2="112" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="48" cy="38" r="11" fill="#fff" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="172" cy="38" r="11" fill="#fff" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="48" cy="112" r="11" fill="#fff" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="172" cy="112" r="11" fill="#fff" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="110" cy="75" r="18" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="110" cy="75" r="5" fill="currentColor" />
    </svg>
  );
}

function Artwork({ kind }: { kind: string }) {
  switch (kind) {
    case "database":
      return (
        <figure className="db-art">
          <div className="db-image">
            <SosVector />
          </div>
        </figure>
      );
    case "auth":
      return (
        <figure className="bottom-art">
          <DigitalIdVector />
        </figure>
      );
    case "edge":
      return (
        <figure className="bottom-art">
          <PathDeviationVector />
        </figure>
      );
    case "storage":
      return (
        <figure className="bottom-art">
          <OfflineCacheVector />
        </figure>
      );
    case "realtime":
      return (
        <figure className="bottom-art">
          <RiskGridVector />
        </figure>
      );
    case "vector":
      return (
        <figure className="bottom-art">
          <GeofenceVector />
        </figure>
      );
    case "api":
    default:
      return (
        <figure className="bottom-art">
          <DispatchVector />
        </figure>
      );
  }
}

function Card({
  p,
  index,
}: {
  p: [string, string, React.ReactNode];
  index: number;
}) {
  const [kind, title, description] = p;
  const Icon = CARD_ICONS[index] ?? ShieldCheck;

  return (
    <div className={"card " + kind}>
      <div className="panel">
        <div className="copy">
          <h2>
            <Icon className="w-[18px] h-[18px] shrink-0 text-[#0c8050]" />
            {title}
          </h2>
          <p>{description}</p>
          {kind === "database" && (
            <ul className="features">
              {[
                "Instant alert routing",
                "Works without mobile data",
                "Shared with nearby responders",
              ].map((s) => (
                <li key={s}>
                  <svg viewBox="0 0 24 24">
                    <path d="m4 12 5 5L20 6" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Artwork kind={kind} />
      </div>
    </div>
  );
}

export default function PlatformProducts() {
  return (
    <section id="products" aria-label="SafeTrail capabilities">
      <div className="product-grid">
        {products.map((p, i) => (
          <Card key={p[0]} p={p} index={i} />
        ))}
        <p className="tagline">
          <strong>One connected safety system.</strong> Mobile app, backend core, route monitor, and authority console.
        </p>
      </div>
    </section>
  );
}
