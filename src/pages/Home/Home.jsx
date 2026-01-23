import { layoutConfig } from "../../config/layoutConfig";
import Hero from "./sections/Hero";
import Categories from "./sections/Categories";

export default function Home() {
  return (
    <div className="min-h-[200vh]">
      <Hero />
      <Categories />
      {/* Other sections will go here */}
    </div>
  );
}
