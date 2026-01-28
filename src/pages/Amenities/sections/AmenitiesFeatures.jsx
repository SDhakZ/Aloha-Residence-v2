import { motion } from "framer-motion";
import { useState } from "react";
import { layoutConfig } from "@/config/layoutConfig";

const amenities = [
  {
    title: "Living Space",
    desc: "Fully furnished living areas designed for comfort, openness, and everyday relaxation.",
    image: "/images/amenities/living-room.webp",
  },
  {
    title: "Kitchen",
    desc: "Modern kitchen equipped with full stove, refrigerator, microwave, toaster, electric hotpot, and complete cookware including pans, cutlery, crockery and glassware.",
    image: "/images/amenities/kitchen.webp",
  },
  {
    title: "Bedroom",
    desc: "Calm and spacious bedrooms designed for rest, privacy, and comfort.",
    image: "/images/amenities/bedroom.webp",
  },
  {
    title: "Bathroom",
    desc: "Well-appointed bathrooms with clean finishes and modern fittings.",
    image: "/images/amenities/bathroom.webp",
  },
  {
    title: "Additional",
    desc: "Cable TV, DVD player, telephone, high-speed internet, iron with ironing board, vacuum cleaner, and private balconies with natural lighting.",
    image: "/images/amenities/additional.webp",
  },
];

export default function AmenitiesFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className={`${layoutConfig.padding.md} relative bg-[#F6F6F6] py-15 md:py-20`}
      aria-labelledby="amenities-title"
    >
      <h2
        id="amenities-title"
        className="text-xl md:text-3xl mb-20 text-center font-display leading-relaxed"
      >
        Amenities & Features
      </h2>

      <div className="max-w-7xl mx-auto px-6">
        {/* Mobile Card Layout */}
        <div className="lg:hidden grid grid-cols-1 gap-6">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col bg-white overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Image */}
              <figure className="w-full h-64 overflow-hidden m-0">
                <motion.img
                  src={item.image}
                  alt={`${item.title} amenity in Aloha Residence`}
                  title={item.title}
                  className="w-full h-full object-contain"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </figure>

              {/* Content */}
              <div className="pl-6 pr-6 py-6 border-b-4 border-amber-400">
                <motion.h3
                  className="text-xl font-light font-display text-heading mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  className="text-base text-body font-light leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  {item.desc}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop Scrolling Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-10 items-start">
          {/* Sticky Image */}
          <figure className="sticky top-1/3 w-full flex items-center justify-center m-0">
            <motion.img
              key={amenities[activeIndex].image}
              src={amenities[activeIndex].image}
              alt={`${amenities[activeIndex].title} amenity in Aloha Residence`}
              title={amenities[activeIndex].title}
              className="w-full h-auto max-w-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </figure>

          {/* Scroll Content */}
          <div className="space-y-40">
            {amenities.map((item, index) => (
              <motion.div
                key={index}
                onViewportEnter={() => setActiveIndex(index)}
                viewport={{ margin: "-30% 0px -30% 0px" }}
                className="pl-12 pr-10 border-l-4 border-accent-green bg-white min-h-80 flex flex-col justify-center"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.h3
                  className="text-2xl font-light font-display text-heading mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  {item.title}
                </motion.h3>
                <motion.p
                  className="text-lg text-body font-light leading-relaxed max-w-lg"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  {item.desc}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
