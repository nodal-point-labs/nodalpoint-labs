import { site } from "@/content/site";

export function Footer() {
  return (
    <footer>
      <div className="foot-row mono">
        <span>© {new Date().getFullYear()} {site.full}</span>
        <span>{site.footer.tagline}</span>
        <a href="#top">{site.footer.top}</a>
      </div>
      <div className="wordmark" aria-hidden="true">{site.name}<span>{site.suffix}</span></div>
    </footer>
  );
}
