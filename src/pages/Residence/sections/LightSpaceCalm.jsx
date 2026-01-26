import { motion } from "motion/react";
import { layoutConfig } from "@/config/layoutConfig";
import CTAButton from "@/components/common/CTAButton";

export default function LightSpaceCalm() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`w-full ${layoutConfig.padding.md} bg[url(./texture.png)] flex items-center py-20 md:h-[80svh] bg-white`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Center Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl leading-relaxed md:text-6xl lg:text-7xl font-light font-display text-heading tracking-tight ">
            LIGHT. SPACE. CALM.
            <br />
          </h2>
        </motion.div>

        {/* Description Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center  max-w-2xl mx-auto"
        >
          <p className="text-base md:text-lg text-body font-light leading-relaxed">
            Clean Lines, A Neutral Palette, And Thoughtful Lighting Deliver An
            Effortless Sense Of Comfort, Separate Living And Sleeping Zones Make
            Unwinding—And Hosting—Equally Easy.
          </p>
        </motion.div>
        <CTAButton className="text-heading w-full flex justify-center text-center mt-4" />
      </div>
    </motion.section>
  );
}
