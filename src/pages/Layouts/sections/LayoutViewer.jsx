import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "../../../components/ui/dialog";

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
    },
  ];

export default function LayoutViewer({ standalone = true }) {
  const [selectedLayout, setSelectedLayout] = useState(0);
  const current = layoutsData[selectedLayout];
  const DetailHeading = standalone ? "h2" : "h3";
  const goToPrevious = () => setSelectedLayout((index) => (index + layoutsData.length - 1) % layoutsData.length);
  const goToNext = () => setSelectedLayout((index) => (index + 1) % layoutsData.length);

  const controls = (
    <div className="plan-controls">
      <button type="button" onClick={goToPrevious} aria-label="Previous floor plan"><ArrowLeft size={18} aria-hidden="true" /><span>Previous</span></button>
      <span className="plan-count">{selectedLayout + 1} / {layoutsData.length}</span>
      <button type="button" onClick={goToNext} aria-label="Next floor plan"><span>Next</span><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );

  return (
    <section className="floor-plan-section section-space" aria-label="Apartment floor plans">
      <div className="site-container">
        {standalone ? (
          <div className="plan-banner">
            <img src="/images/layouts/layouts-header.webp" alt="Living and dining areas in an Aloha residence" width="1600" height="600" fetchPriority="high" />
            <h1>Apartment floor plans</h1>
          </div>
        ) : (
          <div className="section-heading">
            <h2>A space for the way you live</h2>
            <Link className="site-text-link" to="/layouts">Explore all floor plans <span aria-hidden="true">↗</span></Link>
          </div>
        )}
        <div className="plan-options" role="group" aria-label="Choose a floor plan">
          {layoutsData.map((layout, index) => (
            <button type="button" key={layout.id} aria-pressed={selectedLayout === index} onClick={() => setSelectedLayout(index)} aria-label={layout.name}>
              {layout.abvName}
            </button>
          ))}
        </div>
        <div className="plan-grid">
          <div className="plan-description" aria-live="polite" aria-atomic="true">
            <DetailHeading>{current.name}</DetailHeading>
            <p>{current.description}</p>
            <Link to="/contact" className="site-button">Enquire about this residence</Link>
          </div>
          <Dialog>
            <div className="plan-preview">
              <DialogTrigger asChild>
                <button type="button" className="plan-zoom" aria-label={`Enlarge ${current.name} floor plan`}>
                  <img src={current.image} alt={`${current.name} floor plan showing the room arrangement and verandahs`} width="1000" height="700" loading="lazy" decoding="async" />
                  <span><Maximize2 size={16} aria-hidden="true" /> Enlarge floor plan</span>
                </button>
              </DialogTrigger>
              {controls}
            </div>
            <DialogContent className="plan-dialog">
              <DialogTitle>{current.name}</DialogTitle>
              <DialogDescription>Detailed floor plan. Use Previous and Next to compare residences.</DialogDescription>
              <a className="plan-original" href={current.imageLarge} target="_blank" rel="noopener noreferrer">Open full-size image <span className="sr-only">in a new tab</span></a>
              <img src={current.imageLarge} alt={`${current.name} detailed floor plan`} />
              {controls}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
