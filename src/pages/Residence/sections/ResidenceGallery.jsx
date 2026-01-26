import React from "react";
import GalleryCarousel from "../../../components/common/GalleryCarousel";

export default function ResidenceGallery() {
  const residenceImages = [
    {
      path: "RoomGallery/1.webp",
      alt: "Bedroom",
    },
    {
      path: "RoomGallery/2.webp",
      alt: "Bedroom",
    },
    {
      path: "RoomGallery/3.webp",
      alt: "Living room",
    },
    {
      path: "RoomGallery/4.webp",
      alt: "Living room",
    },
    {
      path: "RoomGallery/5.webp",
      alt: "Dining area",
    },
    {
      path: "RoomGallery/6.webp",
      alt: "Bedroom",
    },
  ];

  return (
    <section className="py-14 md:py-24 bg-[#24180C] border-t border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display leading-relaxed text-xl md:text-5xl text-white mb-3 font-light tracking-wider">
            Residence Gallery
          </h2>
          <p className="font-body text-white text-base md:text-lg font-light tracking-wide max-w-md mx-auto leading-relaxed">
            Explore the luxury and elegance of our exclusive residences
          </p>
        </div>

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
