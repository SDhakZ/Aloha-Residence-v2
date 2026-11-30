import PropertyAnswers from "../../components/common/PropertyAnswers";
import React from "react";
import Hero from "./sections/Hero";
import QuietLuxury from "./sections/QuietLuxury";
import LightSpaceCalm from "./sections/LightSpaceCalm";
import PenthouseCollection from "./sections/PenthouseCollection";
import ResidenceGallery from "./sections/ResidenceGallery";
import NavigationGrid from "../../components/common/NavigationGrid";
import SEO from "../../components/seo/SEO";

export default function Residence() {
  return (
    <>
      <SEO page="/residence/" />
      <Hero />
      <QuietLuxury />
      <LightSpaceCalm />
      <ResidenceGallery />
      <PenthouseCollection />
      <PropertyAnswers page="residence" />
      <NavigationGrid excludePage="residence" />
    </>
  );
}
