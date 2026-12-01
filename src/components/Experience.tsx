import content from "../data/experience.json";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const experience = content.experience;
  return (
    <section className="experience-section" id="experience">
      <div className="section-wrap">
        <SectionHeading
          kicker={experience.kicker}
          heading={experience.heading}
          accent={experience.headingAccent}
          intro={experience.intro}
        />
        <div className="timeline">
          {experience.items.map((job) => (
            <article
              className="timeline-item"
              key={`${job.title}-${job.company}`}
            >
              <div className="timeline-date">{job.date}</div>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="job-top">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  <span className="job-type">{job.type || job.duration}</span>
                </div>
                <p>{job.description}</p>
                <ul>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {job.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
