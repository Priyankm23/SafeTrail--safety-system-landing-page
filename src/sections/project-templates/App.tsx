import { ArrowUpRight, Cpu, Database, LayoutDashboard, Smartphone } from "lucide-react";
import { ECOSYSTEM_PILLARS, SAFETRAIL_LINKS } from "@/data/safetrail";

const REPO_ICONS = [Smartphone, LayoutDashboard, Database, Cpu];

export default function ProjectTemplates() {
  return (
    <section id="repositories" aria-label="SafeTrail repositories">
      <div className="section-container">
        <div className="section-heading">
          <h3>
            Explore the ecosystem <br />
            <span>across four open repositories</span>
          </h3>
          <a
            className="view-all"
            href={SAFETRAIL_LINKS.backendRepo}
            target="_blank"
            rel="noopener noreferrer"
          >
            View core repository
          </a>
        </div>

        <div className="compact-grid">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => {
            const Icon = REPO_ICONS[idx] ?? Database;
            return (
              <a
                key={pillar.title}
                className="template-card compact"
                href={pillar.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="card-top">
                  <span className="icon-badge">
                    <Icon className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 arrow" />
                </div>
                <div className="card-copy">
                  <h4>{pillar.title}</h4>
                  <p>{pillar.description}</p>
                  <span className="stack-line">
                    {pillar.tech.slice(0, 3).join(" · ")}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
