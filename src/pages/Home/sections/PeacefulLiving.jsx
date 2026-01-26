import { motion } from "motion/react";
import { Image } from "@imagekit/react";

export default function PeacefulLiving() {
  return (
    <section className="w-full bg-[#1f3a32] py-14 md:py-22">
      <div className=" mx-auto px-4 md:px-8">
        {/* TOP HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center font-display text-2xl sm:text-3xl md:text-4xl md:text-[60px] text-white uppercase tracking-tight -mb-4 md:-mb-8 mt-5 md:mt-8 z-10 relative"
        >
          Peaceful Living
        </motion.h2>

        {/* IMAGE */}
        <div className="relative z-0">
          <Image
            src="Home/peaceful-living.webp"
            alt="Peaceful Living at the City's Core"
            title="Peaceful Living Environment"
            width={2704}
            height={910}
            className="w-full h-50 sm:h-96 md:h-auto object-cover"
            transformation={[
              {
                quality: 80,
                format: "auto",
              },
            ]}
          />
        </div>

        {/* BOTTOM HEADING */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center font-display text-2xl md:text-4xl sm:text-3xl leading-snug  md:text-[60px] text-white uppercase tracking-tight -mt-2 md:-mt-6 z-10 relative"
        >
          At The City's Core
        </motion.p>

        {/* CTA */}
        <div className="flex justify-center mt-10">
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            className="inline-flex font-light items-center gap-2 uppercase tracking-[0.25em] text-white/90  pb-2 text-sm md:text-sm"
          >
            Contact <span>→</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
