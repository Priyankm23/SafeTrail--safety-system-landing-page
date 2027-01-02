import { SAFETRAIL_LINKS } from "@/data/safetrail";

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="gh-icon"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export default function OpenSource() {
  return (
    <section className="open-source" aria-labelledby="open-source-title">
      <div className="section-container">
        <div className="split-layout">
          <div className="copy">
            <div>
              <h2 id="open-source-title">Everything verifiable</h2>
              <p>
                SafeTrail connects four open repositories — mobile companion,
                Node.js spatial engine, FastAPI route analyzer, and authority
                console — so emergency telemetry stays inspectable and
                resilient.
              </p>
            </div>

            <a
              className="github-button"
              href={SAFETRAIL_LINKS.backendRepo}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              View Backend on GitHub
            </a>

            <div className="builder-meta">
              <div className="builder-brand">
                <span className="brand-label">SafeTrail</span>
              </div>

              <div className="builder-emails">
                <a href={`mailto:${SAFETRAIL_LINKS.email}`}>
                  {SAFETRAIL_LINKS.email}
                </a>
                <span className="sep" aria-hidden="true">
                  &middot;
                </span>
                <a href={`mailto:${SAFETRAIL_LINKS.friendEmail}`}>
                  {SAFETRAIL_LINKS.friendEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="brand-showcase">
            <img
              src="/safetrail-logo.png?v=2"
              alt="SafeTrail Logo"
              className="hero-emblem"
            />
            <p className="safety-quote">
              &ldquo;Safety shouldn&rsquo;t stop where cellular coverage ends.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
