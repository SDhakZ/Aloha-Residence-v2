import { Link } from "react-router-dom";

export default function LivingSpace() {
  return (
    <section className="living-section" aria-labelledby="living-title">
      <div className="living-copy">
        <h2 id="living-title">Refined living spaces</h2>
        <p>Experience thoughtfully designed interiors that balance comfort and elegance. Spacious living areas, warm lighting, and carefully curated details create an inviting environment that feels both refined and effortlessly livable.</p>
        <Link to="/residence/" className="site-text-link">Discover the interiors <span aria-hidden="true">↗</span></Link>
      </div>
      <img src="/images/residence/living-room.webp" alt="A furnished living room with warm lighting and generous seating" width="728" height="485" loading="lazy" decoding="async" />
    </section>
  );
}
