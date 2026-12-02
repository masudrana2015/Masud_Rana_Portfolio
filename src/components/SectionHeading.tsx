interface Props {
  kicker: string;
  heading: string;
  accent: string;
  intro?: string;
}

export function SectionHeading({ kicker, heading, accent, intro }: Props) {
  return (
    <>
      <div className="section-kicker">{kicker}</div>
      <div className="section-heading-row">
        <h2>
          {heading}
          <br />
          <span>{accent}</span>
        </h2>
        {intro && <p>{intro}</p>}
      </div>
    </>
  );
}
