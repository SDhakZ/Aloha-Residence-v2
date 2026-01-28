import { motion } from "motion/react";
import { Image } from "@imagekit/react";

export default function LivingSpace() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 md:h-[90svh] text-heading">
        {/* Left side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-8 sm:px-12 md:px-16 py-12 md:py-0 bg-white"
        >
          <h2 className="text-2xl md:text-5xl font-light mb-6 font-display leading-relaxed">
            Refined Living Spaces
          </h2>
          <p className="text-body text-lg leading-relaxed max-w-md">
            Experience thoughtfully designed interiors that balance comfort and
            elegance. Spacious living areas, warm lighting, and carefully
            curated details create an inviting environment that feels both
            refined and effortlessly livable.
          </p>
        </motion.div>

        {/* Right side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className=" md:block overflow-hidden"
        >
          <Image
            src="Home/living-space.webp"
            alt="Living Space"
            title="Modern Living Space Design"
            className="w-full h-full object-cover"
            width={1450}
            height={1418}
            transformation={[
              {
                quality: 100,
                format: "auto",
                progressive: true,
              },
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}
