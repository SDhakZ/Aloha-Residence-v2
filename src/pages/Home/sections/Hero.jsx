import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { layoutConfig } from "../../../config/layoutConfig";

export default function Hero() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  // Always call hooks (required by React rules)
  // Then conditionally set the values
  const buildingYAnimated = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const backgroundYAnimated = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const buildiningScaleAnimated = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.1],
  );
  const backgroundScaleAnimated = useTransform(
    scrollYProgress,
    [0, 1],
    [1.1, 1],
  );

  // Use animated values on desktop, static values on mobile
  const buildingY = isMobile ? 0 : buildingYAnimated;
  const backgroundY = isMobile ? 0 : backgroundYAnimated;
  const buildiningScale = isMobile ? 1 : buildiningScaleAnimated;
  const backgroundScale = isMobile ? 1 : backgroundScaleAnimated;
  return (
    <section className={`sm:px-8 sm:mt-8`} ref={containerRef}>
      <div
        className={`${layoutConfig.padding.md} relative w-full h-[50svh] sm:h-[82svh] overflow-hidden `}
      >
        {/* Background Layer */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: backgroundY, scale: backgroundScale }}
        >
          <img
            src="/images/home/hero-background-mobile.webp"
            alt="Sky background"
            title="Aloha Residence Hero Background"
            className="w-full h-full object-cover md:hidden"
            fetchPriority="high"
            loading="eager"
          />
          <img
            src="/images/home/hero-background.webp"
            alt="Sky background"
            title="Aloha Residence Hero Background"
            className="hidden w-full h-full object-cover object-center sm:block"
            fetchPriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20"></div>
        </motion.div>

        {/* Building Layer - Animated */}
        <motion.div
          className="absolute bottom-0 sm:-bottom-20 right-0 z-10 w-full h-[90%]"
          style={{ y: buildingY, scale: buildiningScale }}
        >
          <img
            src="/images/home/hero-building-mobile.webp"
            alt="Building"
            title="Luxury Building Architecture"
            className="w-full h-full object-contain object-bottom sm:hidden"
            fetchPriority="high"
            loading="eager"
          />
          <img
            src="/images/home/hero-building.webp"
            alt="Building"
            title="Luxury Building Architecture"
            className="hidden w-full h-full object-contain object-bottom sm:block"
            fetchPriority="high"
            loading="eager"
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-relaxed">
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
