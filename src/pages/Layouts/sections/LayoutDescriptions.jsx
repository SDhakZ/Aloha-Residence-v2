import { Link } from "react-router-dom";
import { layoutsData } from "../../../config/apartmentLayouts";

export default function LayoutDescriptions() {
  return (
    <section className="site-container section-space layout-comparison" aria-labelledby="compare-plans-title">
      <h2 id="compare-plans-title">Compare apartment layouts</h2>
      <p>Explore the layout options below. <Link to="/contact/">Contact us</Link> to discuss current availability.</p>
      <div className="comparison-table-wrap">
        <table>
          <caption className="sr-only">Bedroom counts and floor-plan options at Aloha Residence</caption>
          <thead><tr><th scope="col">Layout</th><th scope="col">Bedrooms</th><th scope="col">Floor plan</th></tr></thead>
          <tbody>{layoutsData.map((layout) => (
            <tr key={layout.slug}><th scope="row"><a href={`#${layout.slug}`}>{layout.name}</a></th><td>{layout.bedrooms}</td><td><a href={layout.imageLarge} target="_blank" rel="noopener noreferrer">View plan<span className="sr-only"> for {layout.name} in a new tab</span></a></td></tr>
          ))}</tbody>
        </table>
      </div>
      <div className="layout-descriptions">
        {layoutsData.map((layout) => (
          <details id={layout.slug} key={layout.slug} className="feature-detail">
            <summary><h3>{layout.name}</h3><span aria-hidden="true">+</span></summary>
            <div className="feature-body"><p>{layout.description}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
