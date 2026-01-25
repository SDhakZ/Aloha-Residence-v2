import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { layoutConfig } from "../../config/layoutConfig";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Dialog, DialogContent } from "../../components/ui/dialog";
import Hero from "./sections/Hero";
import NavigationGrid from "../../components/common/NavigationGrid";

const Layouts = () => {
  const [selectedLayout, setSelectedLayout] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const layoutsData = [
    {
      id: 1,
      name: "Two-Bedroom (Type A)",
      abvName: "2 BHK (A)",
      type: "Type A",
      description:
        "A well-designed two-bedroom residence with open living, dining, and kitchen areas. The master suite with attached bath ensures privacy, while the second bedroom is ideal for family or guests. Dual verandahs bring fresh air and natural light, creating a balance of comfort and functionality.",
      image: "/images/layouts/type-a-floor-plan.webp",
      imageLarge: "/images/layouts/type-a-floor-plan-lg.webp",
      cta: "Inquire for 2 Bedroom Type A",
    },
    {
      id: 2,
      name: "Two-Bedroom (Type B)",
      abvName: "2 BHK (B)",
      type: "Type B",
      description:
        "A thoughtfully planned two-bedroom layout featuring generous living and dining spaces with a separate kitchen. The master bedroom offers an attached bath for added privacy, while the second bedroom suits guests or everyday living. Multiple verandahs enhance ventilation and daylight throughout the home.",
      image: "/images/layouts/type-b-floor-plan.webp",
      imageLarge: "/images/layouts/type-b-floor-plan-lg.webp",
      cta: "Inquire for 2 Bedroom Type B",
    },
    {
      id: 3,
      name: "Three-Bedroom",
      abvName: "3 BHK",
      type: "3 BHK",
      description:
        "A spacious three-bedroom residence designed around a central living and dining area with a well-defined kitchen. The master bedroom includes an attached bath, while the additional bedrooms provide flexibility for family or work-from-home needs. Wide verandahs promote natural airflow and a comfortable indoor-outdoor connection.",
      image: "/images/layouts/type-3bhk-floor-plan.webp",
      imageLarge: "/images/layouts/type-3bhk-floor-plan-lg.webp",
      cta: "Inquire for 3 Bedroom",
    },
    {
      id: 4,
      name: "Four-Bedroom Penthouse",
      abvName: "4 BHK",
      type: "4 BHK",
      description:
        "An expansive four-bedroom penthouse offering large living and dining areas complemented by a functional kitchen layout. The master suite and additional bedrooms are designed for privacy and comfort, with select rooms featuring attached baths. Multiple verandahs and open spaces allow abundant light, ventilation, and a refined sense of openness.",
      image: "/images/layouts/type-4bhk-floor-plan.webp",
      imageLarge: "/images/layouts/type-4bhk-floor-plan-lg.webp",
      cta: "Inquire for 4 Bedroom",
    },
  ];

  const current = layoutsData[selectedLayout];

  const goToPrevious = () => {
    setSelectedLayout((prev) =>
      prev === 0 ? layoutsData.length - 1 : prev - 1,
    );
  };

  const goToNext = () => {
    setSelectedLayout((prev) =>
      prev === layoutsData.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <>
      <Hero />
      <section className={`${layoutConfig.padding.md} bg-white py-6 md:py-8 `}>
        {/* Banner with Overlay */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full mb-12 overflow-x-hidden"
        >
          <img
            src="/images/layouts/layouts-header.webp"
            alt="Layouts Header"
            className="w-full h-56 md:h-100 overflow-x-clip object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-4xl font-display text-white tracking-wider"
            >
              LAYOUTS
            </motion.h1>
          </div>
        </motion.div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Navigation */}
          <motion.nav
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex lg:flex-col lg:w-64 h-min shrink-0 flex-row gap-2 bg-[#F5F5F1] p-2"
          >
            {layoutsData.map((layout, idx) => (
              <motion.button
                key={layout.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`border-b-4 lg:border-l-4 lg:border-b-0 w-full cursor-pointer px-2 md:px-5 py-4 text-center lg:text-left text-xs md:text-sm font-medium transition-all ${
                  selectedLayout === idx
                    ? " bg-[#E6E1D7] border-[#1f3a32] font-regular text-gray-900"
                    : "border-transparent bg-[#F2F0EB] text-gray-600  hover:bg-[#E6E1D7] hover:text-gray-900"
                }`}
                onClick={() => setSelectedLayout(idx)}
              >
                {window.innerWidth < 1024 ? layout.abvName : layout.name}
              </motion.button>
            ))}
          </motion.nav>

          {/* Middle: Info */}
          <motion.article
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            key={current.id}
            className="flex-1"
          >
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 text-base leading-loose font-display font-semibold uppercase tracking-wider text-heading"
            >
              {current.name}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-6 text-base leading-8 text-body"
            >
              {current.description}
            </motion.p>
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              whileHover={{ x: 4 }}
              className="inline-block  text-sm font-extralight text-gray-600 transition-colors "
            >
              {current.cta} →
            </motion.a>
          </motion.article>

          {/* Right: Image with Rotated Label */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex flex-2 flex-col items-center self-start"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                src={current.image}
                alt={current.type}
                className="w-full rounded object-contain cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setIsModalOpen(true)}
              />
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-between w-full mt-4 px-4">
              <motion.button
                onClick={goToPrevious}
                whileHover={{ scale: 1.05, x: -4 }}
                whileTap={{ scale: 0.95 }}
                className="group cursor-pointer flex items-center gap-2 transition-all"
                aria-label="Previous layout"
              >
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                <span className="text-xs tracking-widest font-light text-gray-900 whitespace-nowrap">
                  PREVIOUS
                </span>
              </motion.button>

              <motion.button
                onClick={goToNext}
                whileHover={{ scale: 1.05, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="group cursor-pointer flex items-center gap-2 transition-all"
                aria-label="Next layout"
              >
                <span className="text-xs tracking-widest font-light text-gray-900 whitespace-nowrap">
                  NEXT
                </span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Image Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="min-w-[90vw] h-[90vh] max-w-full max-h-full flex flex-col items-center justify-center p-0">
            <img
              src={current.imageLarge}
              alt={current.type}
              className="w-full h-full rounded object-contain"
            />

            {/* Navigation Arrows in Modal */}
            <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-8">
              <button
                onClick={goToPrevious}
                className="group cursor-pointer flex items-center gap-2 transition-all"
                aria-label="Previous layout"
              >
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1 text-black" />
                <span className="text-xs tracking-widest font-light text-black whitespace-nowrap">
                  PREVIOUS
                </span>
              </button>

              <button
                onClick={goToNext}
                className="group cursor-pointer flex items-center gap-2 transition-all"
                aria-label="Next layout"
              >
                <span className="text-xs tracking-widest font-light text-black whitespace-nowrap">
                  NEXT
                </span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 text-black" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </section>
      <NavigationGrid excludePage="layouts" />
    </>
  );
};

export default Layouts;
