import React from "react";
import Hero from "./sections/Hero";
import AmenitiesGrid from "./sections/AmenitiesGrid";
import AmenitiesFeatures from "./sections/AmenitiesFeatures";
import NavigationGrid from "../../components/common/NavigationGrid";

export default function Amenities() {
  return (
    <div>
      <Hero />
      <AmenitiesGrid />
      <AmenitiesFeatures />
      <NavigationGrid excludePage="amenities" />
    </div>
  );
}
