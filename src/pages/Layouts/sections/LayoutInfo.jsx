import React from "react";
import { motion } from "framer-motion";
import { layoutConfig } from "@/config/layoutConfig";

export default function LayoutInfo() {
  return (
    <section className={`${layoutConfig.padding.md} bg-white py-16 md:py-20`}>
      <div className="max-w-5xl mx-auto">
        {/* First Section: Floor Plan & Title */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-20 items-center">
          {/* Left: Floor Plan Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <img
              src="/images/layouts/floor-plan-overview.webp"
              alt="First, Second and Third Floor Plan"
              title="Detailed Floor Plans"
              className="w-full h-auto rounded object-contain"
            />
          </motion.div>

          {/* Right: Title and Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-center order-1 lg:order-2"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl font-display font-light text-heading mb-6 leading-relaxed tracking-tight"
            >
              FIRST, SECOND AND THIRD FLOOR PLAN
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base md:text-lg text-body font-light leading-relaxed mb-8"
            >
              Discover the comprehensive floor plans across all levels of Aloha
              Residence. Each floor is meticulously designed to maximize space,
              natural light, and comfortable living for residents.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              href="#"
              className="inline-block text-sm font-light text-gray-600 transition-colors hover:text-gray-900 w-fit"
            >
              Explore Full Plans →
            </motion.a>
          </motion.div>
        </div>

        {/* Second Section: Top View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl md:text-2xl lg:text-3xl font-display font-light text-heading leading-relaxed tracking-tight"
            >
              TOP VIEW OF ALOHA RESIDENCE
            </motion.h3>
          </motion.div>

          {/* Right: Top View Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <img
              src="/images/layouts/top-view.webp"
              alt="Top View of Aloha Residence"
              title="Aerial Top View Layout"
              className="w-full h-auto rounded object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
