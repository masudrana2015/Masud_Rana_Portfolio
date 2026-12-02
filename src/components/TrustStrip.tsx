import content from "../data/site.json";

export function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="section-wrap trust-inner">
        <span className="trust-label">{content.trustLabel}</span>
        {content.trustItems.map((item, index) => (
          <span className="trust-item" key={item}>
            {index > 0 && <i />}
            <b>{item}</b>
          </span>
        ))}
      </div>
    </section>
  );
}
