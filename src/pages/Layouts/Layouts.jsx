import React from "react";
import LayoutViewer from "./sections/LayoutViewer";
import LayoutInfo from "./sections/LayoutInfo";
import NavigationGrid from "@/components/common/NavigationGrid";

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
      <head>
        <title>Luxury Apartment Layouts & Floor Plans | Aloha Residence</title>
        <meta
          name="description"
          content="Explore our luxury apartment layouts and floor plans at Aloha Residence. Premium residential spaces with sophisticated design. View detailed layout information and virtual tours."
        />
        <meta
          name="keywords"
          content="apartment layouts, floor plans, luxury residences, residential spaces, premium flats, apartment floor plans, aloha residence layouts"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Aloha Residence" />
        <meta
          property="og:title"
          content="Luxury Apartment Layouts | Aloha Residence"
        />
        <meta
          property="og:description"
          content="Discover premium apartment layouts and floor plans at Aloha Residence. Explore sophisticated residential spaces with high-end finishes."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:url" content="https://aloharesidence.net/layouts" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Luxury Apartment Layouts | Aloha Residence"
        />
        <meta
          name="twitter:description"
          content="Discover premium apartment layouts and floor plans at Aloha Residence. Explore sophisticated residential spaces with high-end finishes."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="canonical" href="https://aloharesidence.net/layouts" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </head>
      <LayoutViewer />
      <LayoutInfo />
      <NavigationGrid excludePage="layouts" />
    </>
  );
}
