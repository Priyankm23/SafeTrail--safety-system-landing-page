export const SAFETRAIL_LINKS = {
  mobileRepo: "https://github.com/Meetpatel006/smart-safety",
  dashboardRepo: "https://github.com/Priyankm23/authority-dashboard",
  backendRepo: "https://github.com/Priyankm23/smart-tourist-safety-app-backend",
  pathRepo: "https://github.com/Meetpatel006/path-deviation",
  email: "priyankmoradiya41@gmail.com",
  friendEmail: "meetpatel221@proton.me",
};

export const APP_SCREENS = [
  {
    id: "home",
    img: "/images/_app images/homePage_with_notification_app.jpeg",
    label: "Home & Live Alerts",
    caption: "Safety score overview with incoming proximity warnings.",
  },
  {
    id: "sos",
    img: "/images/_app images/sos_trigger_app.jpeg",
    label: "3-Tier Panic Trigger",
    caption: "Help, Urgent, and SOS alerts with Socket.IO and offline SMS fallback.",
  },
  {
    id: "risk-map",
    img: "/images/_app images/risk_area_shown_on_map_app.jpeg",
    label: "Risk Zone Overlay",
    caption: "Interactive map surfacing flagged danger cells and restricted areas.",
  },
  {
    id: "grid",
    img: "/images/_app images/mapPage_app.jpeg",
    label: "500m Risk Grid",
    caption: "Localized risk breakdown powered by 30-minute time-decay scoring.",
  },
];

export const AUTHORITY_SCREENS = [
  {
    id: "command",
    img: "/images/dashboard_authority.png",
    label: "Authority Command Centre",
    caption: "Live incident feed, active traveler stats, and response status.",
  },
  {
    id: "map",
    img: "/images/map_authority.png",
    label: "Live Situation Map",
    caption: "Spatial risk heatmaps, traveler clusters, and route deviation alerts.",
  },
  {
    id: "dispatch",
    img: "/images/sosManagement_authority.png",
    label: "SOS Triage & Dispatch",
    caption: "Emergency acknowledgment pipeline and responder unit assignment.",
  },
];

export const METRICS = [
  {
    value: "<100ms",
    label: "SOS broadcast across 25+ authority rooms",
  },
  {
    value: "<400ms",
    label: "Geospatial check-in on ~500m Haversine grid",
  },
  {
    value: "30 min",
    label: "Automated risk grid refresh cycle",
  },
  {
    value: "17+",
    label: "Shipped Android builds across 4 services",
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    title: "Tourist Mobile App",
    tech: ["React Native", "Expo", "TypeScript", "Mapbox"],
    description:
      "Safety companion with 3-tier SOS trigger, live geofence alerts, group rosters, and digital ID.",
    github: SAFETRAIL_LINKS.mobileRepo,
  },
  {
    title: "Authority Dashboard",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    description:
      "Live emergency triage, situation heatmaps, unit dispatch, and tourist QR lookup.",
    github: SAFETRAIL_LINKS.dashboardRepo,
  },
  {
    title: "Node.js Core Backend",
    tech: ["Node.js", "Express", "MongoDB", "Socket.IO"],
    description:
      "Powers geofencing, real-time dispatch rooms, 30-minute grid scoring, and Polygon L2 hashing.",
    github: SAFETRAIL_LINKS.backendRepo,
  },
  {
    title: "Path Deviation Service",
    tech: ["Python", "FastAPI", "Docker"],
    description:
      "Evaluates live coordinates against saved itineraries to detect unexpected route departures.",
    github: SAFETRAIL_LINKS.pathRepo,
  },
];
