import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import LayoutViewer from "../Layouts/sections/LayoutViewer";
import LogoBanner from "@/components/common/LogoBanner";
import HomeGallery from "./sections/HomeGallery";

export default function Home() {
  return (
    <div className="min-h-[200vh]">
      <Hero />
      <Categories />
      <LogoBanner />
      <LivingSpace />
      <PeacefulLiving />
      <LayoutViewer />

      {/* Other sections will go here */}
    </div>
  );
}
