import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { layoutConfig } from "../../../config/layoutConfig";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <div
      ref={containerRef}
      className={`md:${layoutConfig.padding.md} py-0 md:py-8 bg-[#E4DAB6] relative h-[60svh] md:h-[82svh] w-full overflow-hidden`}
      style={{
        backgroundImage: 'url("/white.png")',
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-full">
        {/* Left Section - Title and Description */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`${layoutConfig.padding.md} md:p-0 gap-6 flex flex-col py-14 md:py-20 md:justify-between h-full w-full`}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl md:text-5xl lg:text-5xl font-light font-display text-heading"
          >
            RESIDENCE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-base text-body font-light leading-relaxed max-w-md"
          >
            Experience refined living in a fully furnished apartment featuring a
            separate living room, spacious and elegantly designed interiors, and
            private balconies in every residence.
          </motion.p>
        </motion.div>

        {/* Right Section - Image */}
        <div
          className={`flex justify-center md:justify-end h-full w-full overflow-hidden`}
        >
          <motion.img
            src="/images/residence/residence-hero.webp"
            alt="Residence Hero"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ y: imageY }}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
