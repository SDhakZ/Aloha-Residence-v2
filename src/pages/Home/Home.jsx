import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import LayoutViewer from "../Layouts/sections/LayoutViewer";
import SEO from "../../components/seo/SEO";

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "Aloha Residence",
    url: "https://aloharesidence.net",
    email: "info@alohainn.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jawalakhel",
      addressLocality: "Lalitpur",
      postalCode: "7348",
      addressCountry: "NP",
    },
    description:
      "Aloha Residence - Premium luxury apartments and penthouses in Kathmandu, Nepal. Experience sophisticated living with world-class amenities.",
    image: "https://aloharesidence.net/og-image.png",
  };

  return (
    <>
      <SEO
        title="Luxury Apartments in Jawalakhel, Lalitpur | Aloha Residence"
        description="Explore fully furnished apartments and penthouses at Aloha Residence in Jawalakhel, Lalitpur. Discover private balconies, amenities and two- to four-bedroom floor plans."
        keywords="luxury apartments kathmandu, luxury penthouse nepal, premium residential spaces, luxury living, apartment with amenities, residence nepal"
        ogTitle="Aloha Residence - Luxury Apartments"
        ogDescription="Premium luxury apartments and penthouses in Kathmandu. Experience sophisticated living with exclusive amenities and high-end finishes."
        ogImage="/og-image.png"
        canonical="https://aloharesidence.net"
        schemaMarkup={schemaMarkup}
      />
      <div className="home-page">
        <Hero />
        <Categories />
        <LivingSpace />
        <PeacefulLiving />
        <LayoutViewer standalone={false} />

      </div>
    </>
  );
}
