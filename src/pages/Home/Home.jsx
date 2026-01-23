import { layoutConfig } from "../../config/layoutConfig";
import Hero from "./sections/Hero";

export default function Home() {
  return (
    <div className="min-h-[200vh]">
      <Hero />
      {/* Other sections will go here */}
    </div>
  );
}
