import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function GalleryCarousel({ images = [], showArrows = true, showDots = true, label = "Photo gallery" }) {
  const track = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  if (!images.length) return <p>No photographs are available yet.</p>;

  function goTo(index) {
    const next = (index + images.length) % images.length;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollTo({ left: next * track.current.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <div className="photo-gallery" role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className="photo-track" tabIndex={0} aria-label="Photographs. Swipe or use the left and right arrow keys to browse."
        onScroll={(event) => setActiveIndex(Math.min(images.length - 1, Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth)))}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}>
        {images.map((image, index) => {
          const src = image.url || `https://ik.imagekit.io/mdyfxguru/${image.path}?tr=w-1440,q-82,f-webp`;
          return (
            <figure className="photo-slide" key={src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${images.length}: ${image.alt}`}>
              <img src={src} srcSet={image.url?.startsWith("/images/residence/gallery/") ? `${src.replace("/gallery/", "/gallery/responsive/").replace(".webp", "-640.webp")} 640w, ${src} 1440w` : undefined} sizes="(max-width: 767px) 92vw, 1000px" alt={image.alt || `Residence photograph ${index + 1}`} width="1440" height="960" loading="lazy" decoding="async" />
            </figure>
          );
        })}
      </div>
      <div className="photo-controls">
        {showArrows && <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous photograph"><ArrowLeft size={20} aria-hidden="true" /><span>Previous</span></button>}
        <p aria-live="polite" aria-atomic="true">{images[activeIndex]?.alt} <span>{activeIndex + 1} / {images.length}</span></p>
        {showArrows && <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next photograph"><span>Next</span><ArrowRight size={20} aria-hidden="true" /></button>}
      </div>
      {showDots && images.length > 1 && <div className="photo-dots" role="group" aria-label="Choose a photograph">
        {images.map((image, index) => <button type="button" key={index} aria-label={`Show photograph ${index + 1}: ${image.alt}`} aria-pressed={activeIndex === index} onClick={() => goTo(index)}><span /></button>)}
      </div>}
    </div>
  );
}
