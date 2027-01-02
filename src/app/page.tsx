import Navigation from "@/sections/navigation/App";
import "@/sections/navigation/style.css";
import Hero from "@/sections/hero/App";
import "@/sections/hero/style.css";
import TrustedCompanies from "@/sections/trusted-companies/App";
import "@/sections/trusted-companies/style.css";
import Dashboard from "@/sections/dashboard/App";
import "@/sections/dashboard/style.css";
import PlatformProducts from "@/sections/platform-products/App";
import "@/sections/platform-products/style.css";
import ProjectTemplates from "@/sections/project-templates/App";
import "@/sections/project-templates/style.css";
import OpenSource from "@/sections/open-source/App";
import "@/sections/open-source/style.css";

export default function Home() {
  return (
    <>
      <div className="navigation-root section-shell">
        <Navigation />
      </div>
      <main>
        <div className="hero-root section-shell">
          <Hero />
        </div>
        <div className="trusted-companies-root section-shell">
          <TrustedCompanies />
        </div>
        <div className="dashboard-root section-shell">
          <Dashboard />
        </div>
        <div className="platform-products-root section-shell">
          <PlatformProducts />
        </div>
        <div className="project-templates-root section-shell">
          <ProjectTemplates />
        </div>
        <div className="open-source-root section-shell">
          <OpenSource />
        </div>
      </main>
    </>
  );
}
