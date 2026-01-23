import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import Layouts from "../Layouts/Layouts";

export default function Home() {
  return (
    <div className="min-h-[200vh]">
      <Hero />
      <Categories />
      <LivingSpace />
      <PeacefulLiving />
      <Layouts />

      {/* Other sections will go here */}
    </div>
  );
}
