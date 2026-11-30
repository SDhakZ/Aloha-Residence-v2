import { Link } from "react-router-dom";

export default function PeacefulLiving() {
  return (
    <section className="peaceful-section" aria-labelledby="peaceful-title">
      <div className="peaceful-inner">
        <h2 id="peaceful-title" className="peaceful-title">Peaceful Living</h2>
        <img src="/images/home/peaceful-living.webp" srcSet="/images/home/responsive/peaceful-living-640.webp 640w, /images/home/responsive/peaceful-living-1280.webp 1280w, /images/home/peaceful-living.webp 2704w" sizes="(max-width: 767px) calc(100vw - 32px), calc(100vw - 64px)" alt="Landscaped roundabout and neighbourhood in Jawalakhel, Lalitpur" width="2704" height="910" loading="lazy" decoding="async" />
        <p className="peaceful-closing">At the City’s Core</p>
        <div className="peaceful-contact">
          <Link to="/contact/" className="site-text-link">Contact <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
