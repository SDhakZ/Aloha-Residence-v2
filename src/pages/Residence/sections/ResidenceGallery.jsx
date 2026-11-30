import GalleryCarousel from "../../../components/common/GalleryCarousel";

const images = [
  { url: "/images/residence/gallery/bedroom-1.webp", alt: "Bedroom" },
  { url: "/images/residence/gallery/bedroom-2.webp", alt: "Bedroom" },
  { url: "/images/residence/gallery/living-room-1.webp", alt: "Living room" },
  { url: "/images/residence/gallery/living-room-2.webp", alt: "Living room" },
  { url: "/images/residence/gallery/dining-area.webp", alt: "Dining area" },
  { url: "/images/residence/gallery/bedroom-3.webp", alt: "Bedroom" },
];

export default function ResidenceGallery() {
  return (
    <section className="residence-gallery section-space" aria-labelledby="residence-gallery-title">
      <div className="site-container">
        <div className="section-heading">
          <h2 id="residence-gallery-title">Residence gallery</h2>
          <p>Explore the luxury and elegance of our exclusive residences.</p>
        </div>
        <GalleryCarousel images={images} label="Residence photographs" />
      </div>
    </section>
  );
}
