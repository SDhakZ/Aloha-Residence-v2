import { useState } from "react";
import { motion } from "motion/react";

export default function ExploreSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = [
    {
      title: "RESIDENCES",
      description:
        "Residences that reflect your active and inspired lifestyle.",
      image: "/images/home/residence.webp",
      bg: "#e6e3d4",
      href: "/residence",
    },
    {
      title: "AMENITIES",
      description:
        "World-class amenities designed for modern living and leisure.",
      image: "/images/home/amenities.webp",
      bg: "#B6CDB7",
      href: "/amenities",
    },
    {
      title: "LAYOUTS",
      description: "Contemporary design that blends luxury with functionality.",
      image: "/images/home/layouts.webp",
      bg: "#dcd7cc",
      href: "/layouts",
    },
  ];

  return (
    <section className="">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {categories.map((category, index) => {
            const isHovered = hoveredIndex === index;
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={index}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveIndex(isActive ? null : index)}
                animate={{
                  opacity: activeIndex !== null && !isActive ? 0.4 : 1,
                  backgroundColor: isActive ? category.bg : "transparent",
                }}
                transition={{ duration: 0.3 }}
                className={`relative border-b border-b-gray-400 sm:border-b-0 cursor-pointer overflow-hidden md:overflow-visible z-10`}
                style={{
                  minHeight: "100px",
                  height: isActive ? "auto" : "100px",
                  ...(!isActive &&
                    window.innerWidth >= 540 && { minHeight: "90svh" }),
                }}
              >
                {/* Hover image (background-style) */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    opacity: isHovered && !isActive ? 1 : isActive ? 0 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    title={category.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Light wash overlay (idle only) */}
                <motion.div
                  className="absolute inset-0 bg-white z-0 "
                  animate={{
                    opacity:
                      (isHovered || isActive) && window.innerWidth > 540
                        ? 0
                        : 0.9,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="relative z-10 h-full flex items-center sm:flex flex-col px-8 py-8 sm:px-12 sm:py-16 md:justify-start justify-center">
                  {/* Title */}
                  <motion.h3
                    animate={{
                      color: isActive
                        ? "#2C2C2C"
                        : index === 1 && isHovered && window.innerWidth >= 540
                          ? "#FFFFFF"
                          : "#1f2937",
                      transform:
                        isActive && window.innerWidth <= 540
                          ? "scale(2) translateY(10px)"
                          : isActive && window.innerWidth >= 540
                            ? "scale(1.3) translateY(25px)"
                            : "scale(1)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="uppercase sm:text-2xl sm:mt-2 text-center tracking-wide z-10"
                    style={{
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {category.title}
                  </motion.h3>

                  {/* Active content */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      height: isActive ? "auto" : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    className={`overflow-hidden ${isActive ? "" : "hidden"} mt-8 space-y-6`}
                  >
                    {/* Image with editorial aspect ratio */}
                    <div className="w-full aspect-square overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.title}
                        title={category.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed max-w-md">
                      {category.description}
                    </p>

                    <a
                      href={category.href}
                      className="inline-flex items-center gap-2 uppercase tracking-widest text-gray-900 border-b border-gray-900 pb-1 w-fit"
                    >
                      View <span>→</span>
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
