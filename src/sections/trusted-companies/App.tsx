import { METRICS } from "@/data/safetrail";

export function BenchmarksAndStory() {
  return (
    <section id="story" aria-labelledby="story-heading">
      <div className="logo-band" id="benchmarks">
        <div className="section-container logo-container">
          <div className="story-copy">
            <h2 id="story-heading">
              Tourist safety &amp; rescue dispatch{" "}
              <span>for Northeast India</span>
            </h2>
            <p>
              Started during Smart India Hackathon 2025 to help safeguard
              travelers moving through remote hills, forest corridors, and
              monsoon-prone stretches where cellular coverage and emergency
              coordination often break down.
            </p>
          </div>

          <ul aria-label="Measured SafeTrail benchmarks">
            {METRICS.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return <BenchmarksAndStory />;
}
