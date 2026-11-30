export default function LayoutInfo() {
  return (
    <section className="site-container section-space layout-details" aria-label="Building floor plans">
      <div className="layout-detail-row">
        <a href="/images/layouts/floor-plan-overview.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the first, second and third floor plans at full size">
          <img src="/images/layouts/floor-plan-overview.webp" width="1260" height="1173" alt="First, second and third floor plan showing the arrangement of apartments" loading="lazy" decoding="async" />
        </a>
        <div>
          <h2>First, second and third floor plan</h2>
          <p>Discover the comprehensive floor plans across all levels of Aloha Residence. Each floor is meticulously designed to maximize space, natural light, and comfortable living for residents.</p>
          <a href="/images/layouts/floor-plan-overview.webp" target="_blank" rel="noopener noreferrer" className="site-text-link">Open the full floor plan <span className="sr-only">in a new tab</span><span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="layout-detail-row">
        <div><h2>Top view of Aloha Residence</h2></div>
        <a href="/images/layouts/top-view.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the top view of Aloha Residence at full size">
          <img src="/images/layouts/top-view.webp" width="1356" height="1400" alt="Top view showing the layout of Aloha Residence" loading="lazy" decoding="async" />
        </a>
      </div>
    </section>
  );
}
