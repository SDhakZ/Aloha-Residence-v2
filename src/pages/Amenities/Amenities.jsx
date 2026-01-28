import React from "react";
import Hero from "./sections/Hero";
import AmenitiesGrid from "./sections/AmenitiesGrid";
import AmenitiesFeatures from "./sections/AmenitiesFeatures";
import NavigationGrid from "../../components/common/NavigationGrid";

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
      <head>
        <title>Luxury Amenities & Facilities | Aloha Residence</title>
        <meta
          name="description"
          content="Explore world-class amenities and luxury facilities at Aloha Residence. Premium leisure spaces, wellness centers, and exclusive resident features designed for sophisticated living."
        />
        <meta
          name="keywords"
          content="luxury amenities, residential facilities, wellness centers, leisure spaces, luxury residence amenities, aloha residence"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Aloha Residence" />
        <meta
          property="og:title"
          content="Luxury Amenities & Facilities | Aloha Residence"
        />
        <meta
          property="og:description"
          content="Discover world-class amenities and luxury facilities at Aloha Residence. Premium leisure and wellness spaces for exclusive residents."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta
          property="og:url"
          content="https://aloharesidence.net/amenities"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Luxury Amenities & Facilities | Aloha Residence"
        />
        <meta
          name="twitter:description"
          content="Discover world-class amenities and luxury facilities at Aloha Residence. Premium leisure and wellness spaces for exclusive residents."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="canonical" href="https://aloharesidence.net/amenities" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </head>
      <Hero />
      <AmenitiesGrid />
      <AmenitiesFeatures />
      <NavigationGrid excludePage="amenities" />
    </>
  );
}
