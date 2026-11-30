import { Link } from "react-router-dom";

const options = [
  { id: "residence", label: "Explore the residences", image: "/images/navigation/residence.webp", href: "/residence/" },
  { id: "amenities", label: "Discover the amenities", image: "/images/navigation/amenities.webp", href: "/amenities/" },
  { id: "layouts", label: "View the floor plans", image: "/images/navigation/layouts.webp", href: "/layouts/" },
];

export default function NavigationGrid({ excludePage }) {
  return (
    <nav className="related-navigation site-container section-space" aria-label="Continue exploring Aloha Residence">
      {options.filter((option) => option.id !== excludePage).map((option) => (
        <Link to={option.href} key={option.id}>
          <img src={option.image} alt="" width="800" height="500" loading="lazy" decoding="async" />
          <span>{option.label}<span aria-hidden="true">↗</span></span>
        </Link>
      ))}
    </nav>
  );
}
