import { Link } from "react-router-dom";

export default function LightSpaceCalm() {
  return (
    <section className="residence-statement site-container section-space" aria-labelledby="calm-title">
      <h2 id="calm-title">Light. Space. Calm.</h2>
      <p>Clean lines, a neutral palette, and thoughtful lighting deliver an effortless sense of comfort. Separate living and sleeping zones make unwinding—and hosting—equally easy.</p>
      <Link to="/contact/" className="site-text-link">Enquire about a residence <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
