import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import LivingSpace from "./sections/LivingSpace";
import PeacefulLiving from "./sections/PeacefulLiving";
import LayoutViewer from "../Layouts/sections/LayoutViewer";
import SEO from "../../components/seo/SEO";

export default function Home() {
  return (
    <>
      <SEO page="/" />
      <div className="home-page">
        <Hero />
        <Categories />
        <LivingSpace />
        <PeacefulLiving />
        <LayoutViewer standalone={false} />

      </div>
    </>
  );
}
