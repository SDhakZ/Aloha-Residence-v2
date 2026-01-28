import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { Image } from "@imagekit/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "../../styles/swiper-custom.css";

/**
 * Luxurious Gallery Carousel Component
 * Uses Swiper + ImageKit for automatic image optimization
 * @param {Array} images - Array of image objects with { path, url, alt, title }
 * @param {String} title - Optional section title
 * @param {Boolean} autoPlay - Enable auto-play (default: true)
 * @param {Number} autoPlayDelay - Delay in ms (default: 5000)
 * @param {Boolean} showDots - Show dot indicators (default: true)
 * @param {Boolean} showArrows - Show navigation arrows (default: true)
 */
function GalleryCarousel({ images = [], autoPlay = false, showArrows = true }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-125 bg-white text-white font-body text-lg">
        No images available
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-0">
      <div className="relative max-w-3xl mx-auto">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          spaceBetween={0}
          slidesPerView={1}
          navigation={
            showArrows
              ? {
                  nextEl: ".gallery-arrow-next",
                  prevEl: ".gallery-arrow-prev",
                }
              : false
          }
          autoplay={autoPlay}
          speed={800}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="w-full aspect-5/3 bg-white  gallery-viewport"
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={index}
              className="relative w-full h-full flex items-center justify-center"
            >
              <Image
                src={image.path || image.url}
                alt={image.alt || `Gallery image ${index + 1}`}
                title={image.alt || `Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 "
                loading="lazy"
                width={1936}
                height={1296}
                transformation={[
                  {
                    width: 1936,
                    height: 1296,
                    quality: 100,
                    format: "auto",
                    progressive: true,
                  },
                ]}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        {showArrows && images.length > 1 && (
          <div className="flex justify-between items-center gap-6 mt-6">
            <button
              className="gallery-arrow-prev cursor-pointer w-10 h-10 bg-transparent  text-white rounded-full flex items-center justify-center transition-all duration-300  "
              aria-label="Previous slide"
            >
              <svg
                width="64"
                height="16"
                viewBox="0 0 64 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="8" y1="8" x2="64" y2="8" />
                <polyline points="16 2 8 8 16 14" />
              </svg>
            </button>
            <button
              className="gallery-arrow-next cursor-pointer w-10 h-10 bg-transparent  text-white flex items-center justify-center transition-all duration-300  "
              aria-label="Next slide"
            >
              <svg
                width="64"
                height="16"
                viewBox="0 0 64 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="0" y1="8" x2="56" y2="8" />
                <polyline points="48 2 56 8 48 14" />
              </svg>
            </button>
          </div>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="flex justify-center -mt-8 px-4">
            <span className="font-serif text-sm tracking-widest text-gray-100">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default GalleryCarousel;
