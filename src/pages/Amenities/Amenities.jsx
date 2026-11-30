import PropertyAnswers from "../../components/common/PropertyAnswers";
import React from "react";
import Hero from "./sections/Hero";
import AmenitiesGrid from "./sections/AmenitiesGrid";
import AmenitiesFeatures from "./sections/AmenitiesFeatures";
import NavigationGrid from "../../components/common/NavigationGrid";
import SEO from "../../components/seo/SEO";

export default function Amenities() {
  return (
    <>
      <SEO page="/amenities/" />
      <Hero />
      <AmenitiesGrid />
      <AmenitiesFeatures />
      <PropertyAnswers page="amenities" />
      <NavigationGrid excludePage="amenities" />
    </>
  );
}
