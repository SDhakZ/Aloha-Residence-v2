import { Link } from "react-router-dom";

const categories = [
  { title: "Residences", description: "Residences that reflect your active and inspired lifestyle.", image: "residence", alt: "Furnished living and dining spaces at Aloha Residence", href: "/residence/" },
  { title: "Amenities", description: "World-class amenities designed for modern living and leisure.", image: "amenities", alt: "Aloha Residence building and landscaped outdoor spaces", href: "/amenities/" },
  { title: "Floor plans", description: "Contemporary design that blends luxury with functionality.", image: "layouts", alt: "Open living space with a separate dining area", href: "/layouts/" },
];

export default function Categories() {
  return (
    <section className="site-container home-explore section-space" aria-labelledby="explore-title">
      <div className="section-heading">
        <h2 id="explore-title">Discover Aloha Residence</h2>
        <p>Comfort, considered in every detail.</p>
      </div>
      <div className="explore-grid">
        {categories.map((category) => (
          <Link to={category.href} className="explore-link" key={category.href}>
            <div className="explore-image">
              <img src={`/images/home/${category.image}.webp`} srcSet={`/images/home/responsive/${category.image}-480.webp 480w, /images/home/${category.image}.webp 960w`} sizes="(max-width: 767px) 32vw, 30vw" alt={category.alt} width="960" height="1508" loading="lazy" decoding="async" />
            </div>
            <div className="explore-copy">
              <h3>{category.title}<span aria-hidden="true">↗</span></h3>
              <p>{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
