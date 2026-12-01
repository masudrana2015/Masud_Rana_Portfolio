import content from "../data/site.json";

export function About() {
  const about = content.about;
  return (
    <section className="section-wrap about-section" id="about">
      <div className="section-kicker">{about.kicker}</div>
      <div className="about-grid">
        <div>
          <h2>
            {about.heading}
            <br />
            <span>{about.headingAccent}</span>
          </h2>
        </div>
        <div className="about-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-facts">
            {about.facts.map((fact) => (
              <div key={fact.title}>
                <strong>{fact.title}</strong>
                <span>{fact.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
