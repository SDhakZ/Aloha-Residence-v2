import PropertyImage from "../../../components/common/PropertyImage";

export default function QuietLuxury() {
  return (
    <section className="quiet-luxury section-space" aria-labelledby="quiet-title">
      <div className="site-container quiet-grid">
        <div className="quiet-copy">
          <h2 id="quiet-title">Quiet luxury</h2>
          <p>A light-filled master and a separate lounge, finished in warm wood tones and soft lighting—made for unhurried mornings and calm evenings.</p>
        </div>
        <PropertyImage className="quiet-lounge" src="/images/residence/quiet-luxury-lounge.webp" alt="Separate lounge furnished in warm wood tones" width={1398} height={490} />
        <PropertyImage className="quiet-bedroom" src="/images/residence/quiet-luxury-bedroom.webp" alt="Light-filled master bedroom at Aloha Residence" width={1246} height={834} />
      </div>
    </section>
  );
}
