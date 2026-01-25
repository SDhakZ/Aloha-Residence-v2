import React from "react";
import Hero from "./sections/Hero";
import QuietLuxury from "./sections/QuietLuxury";
import LightSpaceCalm from "./sections/LightSpaceCalm";
import PenthouseCollection from "./sections/PenthouseCollection";
import NavigationGrid from "../../components/common/NavigationGrid";

export default function Residence() {
  return (
    <div>
      <Hero />
      <QuietLuxury />
      <LightSpaceCalm />
      <PenthouseCollection />
      <NavigationGrid excludePage="residence" />
    </div>
  );
}
