import { ArrowUpRight } from "lucide-react";
import content from "../data/site.json";

export function Header() {
  const { site, navigation } = content;
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label={`${site.name} home`}>
        <span className="brand-mark">{site.initials}</span>
        <span>{site.name}</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href={`mailto:${site.email}`}>
        {site.contactCta} <ArrowUpRight size={15} />
      </a>
    </header>
  );
}
