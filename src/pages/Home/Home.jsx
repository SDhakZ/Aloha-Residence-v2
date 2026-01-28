import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import LayoutViewer from "../Layouts/sections/LayoutViewer";
import LogoBanner from "@/components/common/LogoBanner";
import HomeGallery from "./sections/HomeGallery";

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
      <head>
        <title>Aloha Residence - Luxury Apartments</title>
        <meta
          name="description"
          content="Discover Aloha Residence - premium luxury apartments and penthouses in Kathmandu, Nepal. Sophisticated living spaces with world-class amenities and exclusive features."
        />
        <meta
          name="keywords"
          content="luxury apartments kathmandu, luxury penthouse nepal, premium residential spaces, luxury living, apartment with amenities, residence nepal"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Aloha Residence" />
        <meta
          property="og:title"
          content="Aloha Residence - Luxury Apartments"
        />
        <meta
          property="og:description"
          content="Premium luxury apartments and penthouses in Kathmandu. Experience sophisticated living with exclusive amenities and high-end finishes."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:url" content="https://aloharesidence.net" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aloha Residence - Luxury Apartments"
        />
        <meta
          name="twitter:description"
          content="Premium luxury apartments and penthouses in Kathmandu. Experience sophisticated living with exclusive amenities and high-end finishes."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="canonical" href="https://aloharesidence.net" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </head>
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
