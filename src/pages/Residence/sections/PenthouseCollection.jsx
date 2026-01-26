import { motion } from "motion/react";
import CTAButton from "../../../components/common/CTAButton";
import { layoutConfig } from "@/config/layoutConfig";
export default function PenthouseCollection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`w-full py-16 md:py-24 bg-[#3A301E] ${layoutConfig.padding}`}
    >
      <div className="max-w-300 mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl leading-relaxed lg:text-6xl font-light font-display text-white tracking-wider">
            PENTHOUSE COLLECTION
          </h2>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12 md:mb-16 max-w-xl md:max-w-3xl mx-auto"
        >
          <p className="text-base text-white/90 font-light leading-relaxed">
            Spanning two sunlit levels, the penthouse separates life
            beautifully: an expansive lower floor for living and entertaining,
            and a private upper floor for quiet bedrooms and a serene primary
            suite. A sculptural stair links the spaces while broad windows frame
            skyline views—delivering the rare feel of a standalone home in the
            sky.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12 px-6 md:px-20 md:mb-16 overflow-hidden"
          whileHover={{ scale: 1.01 }}
        >
          {/* Mobile Image */}
          <img
            src="/images/residence/penthouse-mobile.webp"
            alt="Penthouse Collection"
            title="Luxury Penthouse Collection"
            className="w-full h-full md:hidden lg:h-72 object-cover cursor-pointer"
          />
          {/* Desktop Image */}
          <img
            src="/images/residence/penthouse.webp"
            alt="Penthouse Collection"
            title="Luxury Penthouse Collection"
            className="hidden w-full h-full md:block lg:h-72 md:object-cover cursor-pointer"
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <CTAButton
            className="text-white/80 hover:text-white "
            text="ENQUIRE NOW"
            href="/contact"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
