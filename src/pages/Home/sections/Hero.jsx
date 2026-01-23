import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { layoutConfig } from "../../../config/layoutConfig";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  const buildingY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section className={`${layoutConfig.padding.md} mt-8`} ref={containerRef}>
      <div
        className={`${layoutConfig.padding.md} relative w-full h-[60svh] sm:h-[80svh] overflow-hidden rounded-lg`}
      >
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-background-mobile.webp"
            alt="Sky background"
            className="w-full h-full object-cover sm:hidden"
          />
          <img
            src="/images/hero-background.webp"
            alt="Sky background"
            className="hidden w-full h-full object-contain object-top sm:block"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20"></div>
        </div>

        {/* Building Layer - Animated */}
        <motion.div
          className="absolute bottom-0 sm:-bottom-20 right-0 z-10 w-full h-[90%]"
          style={{ y: buildingY }}
        >
          <img
            src="/images/hero-building-mobile.webp"
            alt="Building"
            className="w-full h-full object-contain object-top sm:hidden"
          />
          <img
            src="/images/hero-building.webp"
            alt="Building"
            className="hidden w-full h-full object-contain object-bottom sm:block"
          />
        </motion.div>

        {/* Content Layer */}
        <div className={`relative z-20 h-full flex items-start pt-20`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <h1
              className="font-display font-bold text-white leading-relaxed"
              style={{ fontSize: "clamp(1.5rem, 4.5vw, 4.3rem)" }}
            >
              SUPERIOR LIVING
              <br />
              <span className="relative inline-block">
                EXPERIENCE
                <motion.div
                  className="absolute bottom-2 left-0 h-1 bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                />
              </span>
            </h1>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
