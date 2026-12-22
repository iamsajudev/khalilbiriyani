export default function CateringLoading({
  includeHero = false,
}: {
  includeHero?: boolean;
}) {
  return (
    <div
      className={`catering-loading${includeHero ? " catering-loading-with-hero" : ""}`}
      aria-label="Loading catering menu"
      aria-busy="true"
    >
      {includeHero && (
        <div className="catering-loading-hero" aria-hidden="true">
          <div className="catering-loading-hero-content">
            <span className="catering-loading-hero-line" />
            <span className="catering-loading-hero-title" />
          </div>
        </div>
      )}

      <section className="catering-loading-content">
        <div className="catering-loading-status" role="status">
          <span className="catering-loading-spinner" aria-hidden="true" />
          <span>Preparing your catering menu</span>
        </div>

        <div className="catering-loading-toolbar" aria-hidden="true">
          <div className="catering-loading-pills">
            <span className="catering-loading-pill" />
            <span className="catering-loading-pill" />
            <span className="catering-loading-pill" />
            <span className="catering-loading-pill" />
          </div>
          <span className="catering-loading-search" />
        </div>

        <div className="catering-loading-layout" aria-hidden="true">
          <aside className="catering-loading-sidebar">
            <span className="catering-loading-line catering-loading-line-title" />
            <span className="catering-loading-line" />
            <span className="catering-loading-line catering-loading-line-short" />
            <span className="catering-loading-line catering-loading-line-title" />
            <span className="catering-loading-line" />
            <span className="catering-loading-line catering-loading-line-short" />
          </aside>

          <div className="catering-loading-grid">
            {Array.from({ length: 6 }, (_, index) => (
              <article className="catering-loading-card" key={index}>
                <span className="catering-loading-card-image" />
                <div className="catering-loading-card-body">
                  <span className="catering-loading-line catering-loading-line-title" />
                  <span className="catering-loading-line" />
                  <span className="catering-loading-line catering-loading-line-short" />
                  <span className="catering-loading-card-price" />
                  <div className="catering-loading-variants">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
