import React from "react";
import GalleryCarousel from "../../../components/common/GalleryCarousel";

export default function HomeGallery() {
  const residenceImages = [
    {
      path: "Home/4.webp",
      alt: "Living room",
    },
    {
      path: "Home/1.webp",
      alt: "Bedroom",
    },
    {
      path: "Home/2.webp",
      alt: "Bedroom",
    },
    {
      path: "Home/3.webp",
      alt: "Living room",
    },
  ];

  return (
    <section className="py-14 md:py-24 bg-[#24180C] border-t border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryCarousel
          images={residenceImages}
          autoPlay={false}
          autoPlayDelay={5000}
          showDots={true}
          showArrows={true}
        />
      </div>
    </section>
  );
}
