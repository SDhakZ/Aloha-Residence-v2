import React from "react";
import Hero from "./sections/Hero";
import AmenitiesGrid from "./sections/AmenitiesGrid";
import AmenitiesFeatures from "./sections/AmenitiesFeatures";
import NavigationGrid from "../../components/common/NavigationGrid";
import SEO from "@/components/seo/SEO";

export default function Amenities() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Aloha Residence",
    url: "https://aloharesidence.net",
    telephone: "",
    address: {
      "@type": "PostalAddress",
      addressCountry: "NP",
    },
    description:
      "Explore world-class amenities and luxury facilities at Aloha Residence. Featuring premium leisure spaces, wellness centers, and exclusive resident features.",
    priceRange: "Luxury",
  };

  return (
    <>
      <SEO
        title="Luxury Amenities & Facilities | Aloha Residence"
        description="Explore world-class amenities and luxury facilities at Aloha Residence. Premium leisure spaces, wellness centers, and exclusive resident features designed for sophisticated living."
        keywords="luxury amenities, residential facilities, wellness centers, leisure spaces, luxury residence amenities, aloha residence"
        ogImage="/og-image.png"
        ogTitle="Luxury Amenities & Facilities | Aloha Residence"
        ogDescription="Discover world-class amenities and luxury facilities at Aloha Residence. Premium leisure and wellness spaces for exclusive residents."
        canonical="https://aloharesidence.net/amenities"
        schemaMarkup={schemaMarkup}
      />
      <Hero />
      <AmenitiesGrid />
      <AmenitiesFeatures />
      <NavigationGrid excludePage="amenities" />
    </>
  );
}
