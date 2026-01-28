import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function NavigationGrid({ excludePage }) {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Define all navigation options
  const allOptions = [
    {
      id: "residence",
      label: "VIEW RESIDENCE",
      image: "./images/navigation/residence.webp",
      href: "/residence",
      title: "Explore Luxury Residences & Penthouses",
    },
    {
      id: "amenities",
      label: "VIEW AMENITIES",
      image: "./images/navigation/amenities.webp",
      href: "/amenities",
      title: "Discover World-Class Amenities & Facilities",
    },
    {
      id: "layouts",
      label: "VIEW LAYOUTS",
      image: "./images/navigation/layouts.webp",
      href: "/layouts",
      title: "View Apartment Layouts & Floor Plans",
    },
  ];

  // Filter out the current page and get 2 remaining options
  const displayOptions = allOptions.filter(
    (option) => option.id !== excludePage,
  );

  return (
    <section
      className="w-full py-16 md:py-10 bg-[#E4DAB6] relative"
      style={{
        backgroundImage: 'url("/white-paper-texture.webp")',
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
        backgroundBlendMode: "overlay",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0  md:h-auto">
        {displayOptions.map((option, index) => {
          const oppositeIndex = 1 - index; // Get the opposite index (0->1, 1->0)
          const showImageInThisBox = hoveredIndex === oppositeIndex; // Show image if opposite is hovered
          const hideTextInThisBox = hoveredIndex === oppositeIndex; // Hide text only in opposite box when it's hovered

          return (
            <motion.div
              key={option.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => navigate(option.href)}
              className={`relative h-50 md:h-80 lg:h-96 overflow-hidden cursor-pointer group ${
                index === 0 ? "md:border-r-2 border-b-2 border-gray-100" : ""
              }`}
              role="link"
              tabIndex={0}
              title={option.title}
            >
              {/* Background Image - Shows in opposite box when hovered (desktop only) */}
              {!isMobile && (
                <motion.img
                  src={displayOptions[oppositeIndex].image}
                  alt={displayOptions[oppositeIndex].label}
                  title={displayOptions[oppositeIndex].title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showImageInThisBox ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{
                  opacity: showImageInThisBox ? 0.3 : 0.3,
                }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-black/30"
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center group gap-6">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: hideTextInThisBox ? 0 : 1,
                    y: hideTextInThisBox ? -10 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-xl md:text-xl lg:text-2xl font-light font-display text-heading group-hover:text-green-900 transition-colors duration-400 text-center px-4"
                >
                  {option.label}
                </motion.h2>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
