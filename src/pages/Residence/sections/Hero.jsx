import React from "react";
import { layoutConfig } from "../../../config/layoutConfig";

export default function Hero() {
  return (
    <div
      className={`md:${layoutConfig.padding.md} py-0 md:py-8 bg-[#E4DAB6] relative h-[60svh] md:h-[82svh] w-full overflow-hidden`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-full">
        {/* Left Section - Title and Description */}
        <div
          className={`${layoutConfig.padding.md} md:p-0 gap-6 flex flex-col py-14 md:py-20 md:justify-between h-full w-full`}
        >
          <h1 className="text-3xl md:text-5xl lg:text-5xl font-light font-display   text-heading">
            RESIDENCE
          </h1>
          <p className="text-base md:text-base text-body font-light leading-relaxed max-w-md">
            Experience refined living in a fully furnished apartment featuring a
            separate living room, spacious and elegantly designed interiors, and
            private balconies in every residence.
          </p>
        </div>

        {/* Right Section - Image */}
        <div
          className={` flex justify-center md:justify-end h-full w-full overflow-hidden`}
        >
          <img
            src="/images/residence-hero.webp"
            alt="Residence Hero"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
