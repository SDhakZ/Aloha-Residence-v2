import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import Layouts from "../Layouts/Layouts";
import LogoBanner from "@/components/common/LogoBanner";

export default function Home() {
  return (
    <div className="min-h-[200vh]">
      <Hero />
      <Categories />
      <LogoBanner />
      <LivingSpace />
      <PeacefulLiving />
      <Layouts />

      {/* Other sections will go here */}
    </div>
  );
}
