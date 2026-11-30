import PropertyImage from "./PropertyImage";
import { Link } from "react-router-dom";

export default function HeroSection({ title, description, image, backgroundColor = "#e8e7df" }) {
  return (
    <section className="interior-hero" style={{ backgroundColor }}>
      <div className="interior-hero-copy">
        <h1>{title}</h1>
        <p>{description}</p>
        <Link to="/layouts/" className="site-text-link">Explore the floor plans <span aria-hidden="true">↗</span></Link>
      </div>
      <PropertyImage src={image} alt={title === "RESIDENCE" ? "Furnished apartment interiors at Aloha Residence" : "Shared spaces and amenities at Aloha Residence"} width={1260} height={1262} priority />
    </section>
  );
}
