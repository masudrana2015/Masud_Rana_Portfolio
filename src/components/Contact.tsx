import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import siteContent from "../data/site.json";
import contactContent from "../data/contact.json";

export function Contact() {
  const { site } = siteContent;
  const { contact } = contactContent;
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <div>
          <div className="section-kicker">{contact.kicker}</div>
          <h2>
            {contact.heading}
            <br />
            <span>{contact.headingAccent}</span>
          </h2>
          <p>{contact.intro}</p>
        </div>
        <div className="contact-card">
          <span className="contact-label">{contact.label}</span>
          <a href={`mailto:${site.email}`}>
            <Mail size={18} /> {site.email} <ArrowUpRight size={16} />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            <Github size={18} /> {site.githubLabel} <ArrowUpRight size={16} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> {site.linkedinLabel}{" "}
            <ArrowUpRight size={16} />
          </a>
          <p className="contact-hint">{contact.hint}</p>
        </div>
      </div>
    </section>
  );
}
