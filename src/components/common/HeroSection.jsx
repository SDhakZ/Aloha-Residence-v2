import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { layoutConfig } from "../../config/layoutConfig";

export default function HeroSection({
  title,
  description,
  image,
  backgroundColor = "#E4DAB6",
  backgroundTexture = "/white.png",
}) {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <div
      ref={containerRef}
      className={`md:${layoutConfig.padding.md} py-0 md:py-8 relative h-full md:h-[82svh] w-full overflow-hidden`}
      style={{
        backgroundColor,
        backgroundImage: `url("${backgroundTexture}")`,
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
            className="text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed font-display text-heading"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-base text-body font-light leading-relaxed max-w-md"
          >
            {description}
          </motion.p>
        </motion.div>

        {/* Right Section - Image */}
        <div className="flex justify-center md:justify-end h-60 md:h-full w-full overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            fetchPriority="high"
            loading="eager"
            initial={!isMobile ? { opacity: 0, scale: 1.1 } : { opacity: 1 }}
            animate={!isMobile ? { opacity: 1, scale: 1 } : { opacity: 1 }}
            transition={
              !isMobile ? { duration: 0.8, delay: 0.2 } : { duration: 0 }
            }
            style={!isMobile ? { y: imageY } : {}}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
