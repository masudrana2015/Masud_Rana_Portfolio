import { ArrowDown, ArrowRight, Code2, MapPin } from "lucide-react";
import content from "../data/site.json";

export function Hero() {
  const { site, hero } = content;
  const visual = hero.visual;
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> {hero.eyebrow}
        </div>
        <h1>
          {hero.title}
          <br />
          <span>{hero.titleAccent}</span>
        </h1>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {hero.primaryAction} <ArrowRight size={16} />
          </a>
          <a className="text-link" href="#about">
            {hero.secondaryAction} <ArrowDown size={15} />
          </a>
        </div>
        <div className="hero-meta">
          <span>
            <MapPin size={15} /> {site.location}
          </span>
          <span>
            <Code2 size={15} /> {hero.technologyLine}
          </span>
        </div>
      </div>
      <div className="hero-visual" aria-label={visual.ariaLabel}>
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-card card-back">
          <div className="fake-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="code-line short" />
          <div className="code-line long" />
          <div className="code-line medium" />
          <div className="code-line long muted" />
          <div className="code-line short" />
        </div>
        <div className="visual-card card-front">
          <div className="card-heading">
            <span className="terminal-icon">
              <Code2 size={17} />
            </span>
            <span>{visual.heading}</span>
            <span className="live-pill">{visual.status}</span>
          </div>
          <div className="terminal-code">
            <p>
              <b>{visual.ideaPrefix}</b> <em>{visual.ideaValue}</em>
            </p>
            <p>
              <b>{visual.solutionPrefix}</b> <em>{visual.solutionValue}</em>
            </p>
            <p className="terminal-comment">{visual.comment}</p>
            <p className="terminal-result">
              <span>✓</span> {visual.result}
            </p>
          </div>
        </div>
        <div className="floating-chip chip-react">
          <span className="chip-symbol">⚛</span> {visual.reactLabel}
        </div>
        <div className="floating-chip chip-ts">
          {visual.typescriptPrefix}&nbsp; {visual.typescriptLabel}
        </div>
        <div className="sparkle sparkle-a">✳</div>
        <div className="sparkle sparkle-b">✦</div>
      </div>
    </section>
  );
}
