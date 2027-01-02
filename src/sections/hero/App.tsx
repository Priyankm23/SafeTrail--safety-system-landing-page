export default function Hero() {
  return (
    <header className="hero" aria-labelledby="hero-title">
      <div className="hero-container">
        <div className="hero-copy">
          <div>
            <div className="prototype-pill">
              <span className="pill-dot" aria-hidden="true" />
              <span>Concept prototype — not live for public usage</span>
            </div>
            <h1 id="hero-title">
              <span>Safety infrastructure</span>
              <span className="accent">for Indian tourism</span>
            </h1>
          </div>
          <p>
            Real-time geofencing, 3-tier SOS dispatch, and tamper-evident digital IDs connecting remote travelers across Northeast India with local responder consoles.
          </p>
        </div>
      </div>
    </header>
  );
}
