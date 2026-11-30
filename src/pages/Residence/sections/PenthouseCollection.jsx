import { Link } from "react-router-dom";

export default function PenthouseCollection() {
  return (
    <section className="penthouse-section section-space" aria-labelledby="penthouse-title">
      <div className="site-container">
        <h2 id="penthouse-title">Penthouse collection</h2>
        <p>Spanning two sunlit levels, the penthouse separates life beautifully: an expansive lower floor for living and entertaining, and a private upper floor for quiet bedrooms and a serene primary suite. A sculptural stair links the spaces while broad windows frame skyline views—delivering the rare feel of a standalone home in the sky.</p>
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/residence/responsive/penthouse-mobile-740.webp" width="740" height="968" />
          <img src="/images/residence/penthouse.webp" alt="Floor plans showing the living and sleeping areas across the penthouse’s two levels" width="2296" height="658" loading="lazy" decoding="async" />
        </picture>
        <div className="penthouse-actions">
          <Link to="/layouts/" className="site-button site-button-light">View apartment floor plans</Link>
          <Link to="/contact/" className="site-text-link">Enquire about the penthouse <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
