import React from "react";
import LayoutViewer from "./sections/LayoutViewer";
import LayoutInfo from "./sections/LayoutInfo";
import NavigationGrid from "@/components/common/NavigationGrid";
import SEO from "../../components/seo/SEO";

export default function Layouts() {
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
      "Explore luxury apartment layouts and floor plans at Aloha Residence. Discover premium residential spaces with sophisticated design and high-end finishes.",
    priceRange: "Luxury",
  };

  return (
    <>
      <SEO
        title="Luxury Apartment Layouts & Floor Plans | Aloha Residence"
        description="Explore our luxury apartment layouts and floor plans at Aloha Residence. Premium residential spaces with sophisticated design. Compare two-, three- and four-bedroom floor plans."
        keywords="apartment layouts, floor plans, luxury residences, residential spaces, premium flats, apartment floor plans, aloha residence layouts"
        ogTitle="Luxury Apartment Layouts | Aloha Residence"
        ogDescription="Discover premium apartment layouts and floor plans at Aloha Residence. Explore sophisticated residential spaces with high-end finishes."
        ogImage="/og-image.png"
        canonical="https://aloharesidence.net/layouts"
        schemaMarkup={schemaMarkup}
      />
      <LayoutViewer />
      <LayoutInfo />
      <NavigationGrid excludePage="layouts" />
    </>
  );
}
