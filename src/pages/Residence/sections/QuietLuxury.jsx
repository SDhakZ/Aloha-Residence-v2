import { motion } from "motion/react";
import { layoutConfig } from "@/config/layoutConfig";
export default function QuietLuxury() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`w-full ${layoutConfig.padding.md} py-16 md:py-24 bg-[#F4F5F1]`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-2 items-center">
          {/* Left: Content */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className={` md:px-0`}
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl text-center md:text-left md:text-3xl font-light font-display text-heading mb-6"
              >
                Quiet Luxury
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base text-center md:text-left text-body font-light leading-relaxed max-w-lg"
              >
                A light-filled master and a separate lounge, finished in warm
                wood tones and soft lighting—made for unhurried mornings and
                calm evenings.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="/images/residence/quiet-luxury-lounge.webp"
                alt="Quiet Luxury - Lounge"
                title="Luxury Lounge Interior"
                className="w-full h-46 md:h-61 object-cover cursor-pointer"
              />
            </motion.div>
          </div>
          {/* Right: Images Grid */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`${layoutConfig.padding.md} h-full md:px-0 overflow-hidden`}
            whileHover={{ scale: 1.02 }}
          >
            <img
              src="/images/residence/quiet-luxury-bedroom.webp"
              alt="Quiet Luxury - Master Bedroom"
              title="Luxury Master Bedroom Design"
              className="w-full h-full object-cover cursor-pointer"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
