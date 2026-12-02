import content from "../data/skills.json";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  const skills = content.skills;
  return (
    <section className="skills-section" id="skills">
      <div className="section-wrap">
        <SectionHeading
          kicker={skills.kicker}
          heading={skills.heading}
          accent={skills.headingAccent}
          intro={skills.intro}
        />
        <div className="skills-grid">
          {skills.groups.map((group) => (
            <div className="skill-card" key={group.group}>
              <h3>{group.group}</h3>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
