import { BriefcaseBusiness, Sparkles, Workflow } from "lucide-react";
import content from "../data/projects.json";
import { SectionHeading } from "./SectionHeading";
import type { ProjectItem } from "../types";

const icons = {
  sparkles: Sparkles,
  workflow: Workflow,
  briefcase: BriefcaseBusiness,
};

export function Projects() {
  const projects = content.projects;
  return (
    <section className="section-wrap projects-section" id="projects">
      <SectionHeading
        kicker={projects.kicker}
        heading={projects.heading}
        accent={projects.headingAccent}
        intro={projects.intro}
      />
      <div className="project-list">
        {projects.items.map((project: ProjectItem) => {
          const Icon = icons[project.icon as keyof typeof icons];
          return (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-type">{project.type}</div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-details">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <p className="project-note">{project.note}</p>
              </div>
              <div className="project-icon">
                <Icon size={27} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
