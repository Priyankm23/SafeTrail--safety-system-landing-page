export const SAFETRAIL_LINKS = {
  dashboard: "https://safetrail-authority-dashboard.vercel.app/",
  apkDownload:
    "https://github.com/Meetpatel006/smart-safety/releases/download/v1.4.1/SmartSafety-1.4.1-release.apk",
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
  {
    id: "groups",
    img: "/images/_app images/groupmanagementPage_app.jpeg",
    label: "Group & Itinerary Sync",
    caption: "Tour roster check-ins and automatic destination safety zones.",
  },
  {
    id: "id",
    img: "/images/_app images/settingsPage_app.jpeg",
    label: "Blockchain Digital ID",
    caption: "AES-256 encrypted identity with scannable offline QR verification.",
  },
];

export const AUTHORITY_SCREENS = [
  {
    id: "command",
    img: "/images/dashboard_authority.png",
    width: 810,
    height: 389,
    label: "Authority Command Centre",
    caption: "Live incident feed, active traveler stats, and response status.",
  },
  {
    id: "map",
    img: "/images/map_authority.png",
    width: 810,
    height: 437,
    label: "Live Situation Map",
    caption: "Spatial risk heatmaps, traveler clusters, and route deviation alerts.",
  },
  {
    id: "dispatch",
    img: "/images/sosManagement_authority.png",
    width: 810,
    height: 461,
    label: "SOS Triage & Dispatch",
    caption: "Emergency acknowledgment pipeline and responder unit assignment.",
  },
];

export const ARCHITECTURE_DIAGRAMS = [
  {
    id: "system",
    img: "/images/architecture diagram.png",
    label: "Full System",
    caption:
      "End-to-end communication across the mobile app, Node.js core, FastAPI service, authority dashboard, and Polygon L2.",
  },
  {
    id: "geofence",
    img: "/images/diagrams_&_architecture/auto_geofence_generation_diagram.png",
    label: "Auto Geofence",
    caption:
      "TTL-bound safety boundaries generated from planned trip itineraries.",
  },
  {
    id: "grid-map",
    img: "/images/diagrams_&_architecture/grid_map_image.png",
    label: "Risk Grid",
    caption:
      "Background spatial worker recalculating ~500m cell risk scores every 30 minutes.",
  },
  {
    id: "sos-flow",
    img: "/images/diagrams_&_architecture/SOS_handling_diagram.png",
    label: "SOS Routing",
    caption:
      "Socket.IO broadcast to nearby authority rooms with REST fallback.",
  },
  {
    id: "sos-ack",
    img: "/images/diagrams_&_architecture/sos_acknowledge_visualization_diagram.png",
    label: "SOS Audit",
    caption:
      "Responder acknowledgment flow with off-critical-path Polygon L2 proof anchoring.",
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

export const CAPABILITIES = [
  {
    title: "3-Tier Panic Response",
    description:
      "Help, Urgent, and SOS triggers broadcast live GPS via Socket.IO with REST and native SMS fallbacks when cellular signal drops.",
  },
  {
    title: "30-Min Risk Grid Engine",
    description:
      "Partitions active regions into ~500m cells and continuously updates danger scores from recent incidents and crowdsourced reports.",
  },
  {
    title: "Auto-Expiring Geofences",
    description:
      "Unifies static danger areas, dynamic risk grids, and itinerary-based zones that generate on trip save and expire after travel ends.",
  },
  {
    title: "Polygon L2 Digital ID",
    description:
      "Encrypts traveler identity with AES-256 while anchoring Keccak-256 proofs on Polygon L2 for quick offline QR checks by responders.",
  },
  {
    title: "Authority Command UI",
    description:
      "Single operational dashboard with live incident feeds, audio SOS alerts, traveler heatmaps, and responder unit dispatch.",
  },
  {
    title: "Path Deviation Alerts",
    description:
      "Dedicated FastAPI microservice monitors live movement against planned trip routes and warns authorities on unexpected deviations.",
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    title: "Tourist Mobile App",
    tech: ["React Native", "Expo", "TypeScript", "Mapbox"],
    description:
      "Safety companion with 3-tier SOS trigger, live geofence alerts, group rosters, and digital ID.",
    github: SAFETRAIL_LINKS.mobileRepo,
    live: SAFETRAIL_LINKS.apkDownload,
    liveLabel: "Download APK",
  },
  {
    title: "Authority Dashboard",
    tech: ["React", "TypeScript", "Vite", "shadcn/ui"],
    description:
      "Live emergency triage, situation heatmaps, unit dispatch, and tourist QR lookup.",
    github: SAFETRAIL_LINKS.dashboardRepo,
    live: SAFETRAIL_LINKS.dashboard,
    liveLabel: "Open Live App",
  },
  {
    title: "Node.js Core Backend",
    tech: ["Node.js", "Express", "MongoDB", "Socket.IO", "Ethers.js"],
    description:
      "Powers geofencing, real-time dispatch rooms, 30-minute grid scoring, and Polygon L2 hashing.",
    github: SAFETRAIL_LINKS.backendRepo,
    live: null,
    liveLabel: null,
  },
  {
    title: "Path Deviation Service",
    tech: ["Python", "FastAPI", "Docker", "XGBoost"],
    description:
      "Evaluates live coordinates against saved itineraries to detect unexpected route departures.",
    github: SAFETRAIL_LINKS.pathRepo,
    live: null,
    liveLabel: null,
  },
];
