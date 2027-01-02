"use client";

import { useState } from "react";
import { APP_SCREENS, AUTHORITY_SCREENS } from "@/data/safetrail";

const TABS = [
  {
    id: "mobile",
    label: "Traveler Mobile App",
    kind: "mobile" as const,
    img: APP_SCREENS[0].img,
    caption:
      "Traveler companion screens: Live Alerts, 3-Tier Panic Trigger, Risk Zone Overlay & 500m Risk Grid.",
  },
  ...AUTHORITY_SCREENS.map((s) => ({
    id: s.id,
    label: s.label,
    kind: "authority" as const,
    img: s.img,
    caption: s.caption,
  })),
];

export default function Dashboard() {
  const [selected, setSelected] = useState(0);
  const current = TABS[selected];

  return (
    <section id="dashboard" aria-label="Traveler and authority interfaces">
      <div className="section-container">
        <div className="intro">
          <h3>
            <span>Traveler &amp; authority interfaces</span>
            <br className="desktop-break" /> from field SOS to command dispatch
          </h3>
          <div
            className="tabs"
            role="tablist"
            aria-label="SafeTrail interface previews"
          >
            {TABS.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected === index}
                aria-controls="dashboard-demo"
                id={`tab-${tab.id}`}
                onClick={() => setSelected(index)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="browser-frame">
          <div className="window-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="window-caption">{current.caption}</span>
          </div>

          <div
            className="video-viewport"
            id="dashboard-demo"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
          >
            {current.kind === "authority" ? (
              <img
                className="authority-shot"
                src={current.img}
                alt={current.label}
              />
            ) : (
              <div className="mobile-showcase">
                {APP_SCREENS.slice(0, 4).map((screen) => (
                  <figure className="phone-card" key={screen.id}>
                    <img src={screen.img} alt={screen.label} />
                    <figcaption>{screen.label}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
