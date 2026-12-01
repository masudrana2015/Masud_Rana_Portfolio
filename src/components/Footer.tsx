import content from "../data/site.json";
const siteContent = content;

export function Footer() {
  const { site } = content;
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#home">
        <span className="brand-mark">{site.initials}</span>
        <span>{site.name}</span>
      </a>
      <span>{siteContent.footer}</span>
      <a href="#home">{site.backToTop}</a>
    </footer>
  );
}
