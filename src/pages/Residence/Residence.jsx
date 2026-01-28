import React from "react";
import Hero from "./sections/Hero";
import QuietLuxury from "./sections/QuietLuxury";
import LightSpaceCalm from "./sections/LightSpaceCalm";
import PenthouseCollection from "./sections/PenthouseCollection";
import ResidenceGallery from "./sections/ResidenceGallery";
import NavigationGrid from "../../components/common/NavigationGrid";

export default function Residence() {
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
      "Discover luxury penthouses and premium residential spaces at Aloha Residence. Experience quiet luxury with sophisticated design and high-end amenities.",
    priceRange: "Luxury",
  };

  return (
    <>
      <head>
        <title>Luxury Penthouse & Premium Residences | Aloha Residence</title>
        <meta
          name="description"
          content="Discover luxury penthouses and premium residential spaces at Aloha Residence. Experience quiet luxury with sophisticated design, high-end finishes, and exclusive amenities."
        />
        <meta
          name="keywords"
          content="luxury penthouse, luxury residence, premium residential spaces, luxury apartments, quiet luxury living, luxury flats, aloha residence"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Aloha Residence" />
        <meta
          property="og:title"
          content="Luxury Penthouse & Residences | Aloha Residence"
        />
        <meta
          property="og:description"
          content="Explore luxury penthouses and premium residences with quiet luxury living at Aloha Residence. High-end finishes and sophisticated design."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta
          property="og:url"
          content="https://aloharesidence.net/residence"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Luxury Penthouse & Residences | Aloha Residence"
        />
        <meta
          name="twitter:description"
          content="Explore luxury penthouses and premium residences with quiet luxury living at Aloha Residence."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="canonical" href="https://aloharesidence.net/residence" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </head>
      <Hero />
      <QuietLuxury />
      <LightSpaceCalm />
      <ResidenceGallery />
      <PenthouseCollection />
      <NavigationGrid excludePage="residence" />
    </>
  );
}
