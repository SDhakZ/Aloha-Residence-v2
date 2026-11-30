import PropertyImage from "../../../components/common/PropertyImage";

const amenities = [
    {
      id: "garden",
      title: "Garden",
      description:
        "Set at the heart of the residence, the courtyard features a manicured lawn framed by a checker-paver path with subtle in-ground lights, indirect wall lighting and a covered walkway keep it welcoming and secure after dark—perfect for morning yoga, a quiet read, or small evening gatherings.",
      image: "/images/amenities/garden.webp",
    },
    {
      id: "parking",
      title: "Secure parking",
      description:
        "Set within a broad, well-lit forecourt, our on-site parking offers a covered drop-off at the lobby, generous turning space on durable pavers, and smooth access to entrances—making arrivals effortless. With 24/7 security oversight and ample guest parking, residents and guests enjoy safe, convenient parking day or night.",
      image: "/images/amenities/secure-parking.webp",
    },
    {
      id: "gym",
      title: "Gym",
      description:
        "The gym is a bright, well-ventilated space with a balanced mix of cardio machines, strength-training stations, free weights, and an open mat area for stretching or yoga. Rubberized floors, full-length mirrors, and calm lighting support focused sessions, while easy access from the lifts makes fitting in a workout effortless.",
      image: "/images/amenities/gym.webp",
    },
  ];

export default function AmenitiesGrid() {
  return (
    <section className="site-container section-space shared-amenities" aria-label="Shared amenities">
      {amenities.map((amenity) => (
        <article className="amenity-row" key={amenity.id}>
          <PropertyImage src={amenity.image} alt={`${amenity.title} at Aloha Residence`} width={amenity.id === "gym" ? 1666 : amenity.id === "parking" ? 1646 : 1644} height={898} />
          <div><h2>{amenity.title}</h2><p>{amenity.description}</p></div>
        </article>
      ))}
    </section>
  );
}
