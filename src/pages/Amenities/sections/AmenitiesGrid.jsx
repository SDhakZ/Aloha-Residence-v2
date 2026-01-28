import { motion } from "motion/react";
import { layoutConfig } from "../../../config/layoutConfig";

export default function AmenitiesGrid() {
  const amenities = [
    {
      id: "garden",
      title: "GARDEN",
      description:
        "Set at the heart of the residence, the courtyard features a manicured lawn framed by a checker-paver path with subtle in-ground lights, indirect wall lighting and a covered walkway keep it welcoming and secure after dark—perfect for morning yoga, a quiet read, or small evening gatherings.",
      image: "/images/amenities/garden.webp",
    },
    {
      id: "parking",
      title: "SECURE PARKING",
      description:
        "Set within a broad, well-lit forecourt, our on-site parking offers a covered drop-off at the lobby, generous turning space on durable pavers, and smooth access to entrances—making arrivals effortless. With 24/7 security oversight and ample guest parking, residents and guests enjoy safe, convenient parking day or night.",
      image: "/images/amenities/secure-parking.webp",
    },
    {
      id: "gym",
      title: "GYM",
      description:
        "The gym is a bright, well-ventilated space with a balanced mix of cardio machines, strength-training stations, free weights, and an open mat area for stretching or yoga. Rubberized floors, full-length mirrors, and calm lighting support focused sessions, while easy access from the lifts makes fitting in a workout effortless.",
      image: "/images/amenities/gym.webp",
    },
  ];

  return (
    <section
      className={`w-full ${layoutConfig.padding.md} py-16 md:py-24 bg-white`}
    >
      <div className="max-w-6xl mx-auto">
        {amenities.map((amenity, index) => (
          <motion.div
            key={amenity.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24 last:mb-0"
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 + 0.1 }}
              className="overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={amenity.image}
                alt={amenity.title}
                title={amenity.title}
                className="w-full h-64 md:h-80 object-cover cursor-pointer"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 + 0.15 }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                className="text-lg md:text-xl font-light font-display text-heading mb-4"
              >
                {amenity.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                className="text-base md:text-lg text-body font-light leading-relaxed"
              >
                {amenity.description}
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
