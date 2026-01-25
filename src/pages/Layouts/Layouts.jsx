import React from "react";
import LayoutViewer from "./sections/LayoutViewer";
import LayoutInfo from "./sections/LayoutInfo";
import NavigationGrid from "@/components/common/NavigationGrid";

export default function Layouts() {
  return (
    <>
      <LayoutViewer />
      <LayoutInfo />
      <NavigationGrid excludePage="layouts" />
    </>
  );
}
