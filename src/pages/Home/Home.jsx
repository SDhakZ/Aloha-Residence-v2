import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import LayoutViewer from "../Layouts/sections/LayoutViewer";
import LogoBanner from "@/components/common/LogoBanner";
import HomeGallery from "./sections/HomeGallery";
import SEO from "@/components/seo/SEO";

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aloha Residence",
    url: "https://aloharesidence.net",
    telephone: "+97755522796",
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
    priceRange: "Luxury",
    image: "https://aloharesidence.net/og-image.png",
  };

  return (
    <>
      <SEO
        title="Aloha Residence - Luxury Apartments"
        description="Discover Aloha Residence - premium luxury apartments and penthouses in Kathmandu, Nepal. Sophisticated living spaces with world-class amenities and exclusive features."
        keywords="luxury apartments kathmandu, luxury penthouse nepal, premium residential spaces, luxury living, apartment with amenities, residence nepal"
        ogImage="/og-image.png"
        ogTitle="Aloha Residence - Luxury Apartments"
        ogDescription="Premium luxury apartments and penthouses in Kathmandu. Experience sophisticated living with exclusive amenities and high-end finishes."
        canonical="https://aloharesidence.net"
        schemaMarkup={schemaMarkup}
      />

      <div className="min-h-[200vh] overflow-hidden">
        <Hero />
        <Categories />
        <LogoBanner />
        <LivingSpace />
        <PeacefulLiving />
        <LayoutViewer />

        {/* Other sections will go here */}
      </div>
    </>
  );
}
