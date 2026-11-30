const amenities = [
  {
    title: "Living Space",
    desc: "Fully furnished living areas designed for comfort, openness, and everyday relaxation.",
  },
  {
    title: "Kitchen",
    desc: "Modern kitchen equipped with full stove, refrigerator, microwave, toaster, electric hotpot, and complete cookware including pans, cutlery, crockery and glassware.",
  },
  {
    title: "Bedroom",
    desc: "Calm and spacious bedrooms designed for rest, privacy, and comfort.",
  },
  {
    title: "Bathroom",
    desc: "Well-appointed bathrooms with clean finishes and modern fittings.",
  },
  {
    title: "Additional",
    desc: "Cable TV, DVD player, telephone, high-speed internet, iron with ironing board, vacuum cleaner, and private balconies with natural lighting.",
  },
];

export default function AmenitiesFeatures() {
  return (
    <section className="apartment-features section-space" aria-labelledby="amenities-title">
      <div className="site-container features-layout">
        <div className="features-intro"><h2 id="amenities-title">Amenities & features</h2><p>Fully furnished spaces, thoughtfully equipped for everyday living.</p></div>
        <div className="feature-list">
          {amenities.map((item, index) => (
            <details className="feature-detail" key={item.title} name="apartment-features" open={index === 0}>
              <summary><h3>{item.title}</h3><span aria-hidden="true">+</span></summary>
              <div className="feature-body">
                <p>{item.desc}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
