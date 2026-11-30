import React from "react";
import LayoutViewer from "./sections/LayoutViewer";
import LayoutDescriptions from "./sections/LayoutDescriptions";
import LayoutInfo from "./sections/LayoutInfo";
import NavigationGrid from "@/components/common/NavigationGrid";
import SEO from "../../components/seo/SEO";

export default function Layouts() {
  return (
    <>
      <SEO page="/layouts/" />
      <LayoutViewer />
      <LayoutDescriptions />
      <LayoutInfo />
      <NavigationGrid excludePage="layouts" />
    </>
  );
}
