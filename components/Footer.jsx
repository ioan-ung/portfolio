import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner meta">
        <p>
          {site.name} · Full-Stack Web Developer · Computer Engineering @ TUIASI, Iași
        </p>
        <p>
          <a href={site.githubUrl}>GitHub</a> ·{" "}
          <a href={site.linkedinUrl}>LinkedIn</a> ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}
