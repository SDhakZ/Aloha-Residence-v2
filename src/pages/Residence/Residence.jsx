import React from "react";
import Hero from "./sections/Hero";
import QuietLuxury from "./sections/QuietLuxury";
import LightSpaceCalm from "./sections/LightSpaceCalm";
import PenthouseCollection from "./sections/PenthouseCollection";
import ResidenceGallery from "./sections/ResidenceGallery";
import NavigationGrid from "../../components/common/NavigationGrid";
import SEO from "../../components/seo/SEO";

export default function Residence() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "Aloha Residence",
    url: "https://aloharesidence.net",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jawalakhel",
      addressLocality: "Lalitpur",
      addressCountry: "NP",
    },
    description:
      "Discover luxury penthouses and premium residential spaces at Aloha Residence. Experience quiet luxury with sophisticated design and high-end amenities.",
  };

  return (
    <>
      <SEO
        title="Luxury Penthouse & Premium Residences | Aloha Residence"
        description="Discover luxury penthouses and premium residential spaces at Aloha Residence. Experience quiet luxury with sophisticated design, high-end finishes, and exclusive amenities."
        keywords="luxury penthouse, luxury residence, premium residential spaces, luxury apartments, quiet luxury living, luxury flats, aloha residence"
        ogTitle="Luxury Penthouse & Residences | Aloha Residence"
        ogDescription="Explore luxury penthouses and premium residences with quiet luxury living at Aloha Residence. High-end finishes and sophisticated design."
        ogImage="/og-image.png"
        canonical="https://aloharesidence.net/residence"
        schemaMarkup={schemaMarkup}
      />
      <Hero />
      <QuietLuxury />
      <LightSpaceCalm />
      <ResidenceGallery />
      <PenthouseCollection />
      <NavigationGrid excludePage="residence" />
    </>
  );
}
