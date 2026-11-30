import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-scene">
        <picture className="hero-sky">
          <source media="(max-width: 639px)" srcSet="/images/home/hero-background-mobile.webp" />
          <img src="/images/home/hero-background.webp" alt="" width="2752" height="1416" fetchPriority="high" />
        </picture>
        <picture className="hero-building">
          <source media="(max-width: 639px)" srcSet="/images/home/hero-building-mobile.webp" />
          <img src="/images/home/hero-building.webp" alt="Aloha Residence apartments and private balconies at sunset" width="2750" height="1266" fetchPriority="high" />
        </picture>
        <div className="hero-shade" />
        <div className="site-container hero-content">
          <p className="hero-location">Jawalakhel, Lalitpur</p>
          <h1 id="home-title">Superior living <br />experience.</h1>
        </div>
      </div>
      <div className="hero-caption">
        <div className="site-container hero-caption-inner">
          <p>Furnished apartments for serviced stays and long-term rentals in Jawalakhel, Lalitpur.</p>
          <Link to="/residence/" className="site-text-link">Explore the residences <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
