import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Ioan Ungureanu",
  description:
    "Get in touch with Ioan Ungureanu — computer engineering student at TUIASI, Iași. Email, GitHub, LinkedIn and downloadable resume.",
};

export default function Contact() {
  return (
    <div className="container" style={{ paddingTop: 64 }}>
      <h1>Get in touch</h1>
      <p>
        Recruiting, collaborating, or just curious about a project — email
        works best.
      </p>

      <section style={{ marginTop: 40 }}>
        <dl className="skills">
          <dt>email</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
          <dt>github</dt>
          <dd>
            <a href={site.githubUrl}>github.com/{site.githubUser}</a>
          </dd>
          <dt>linkedin</dt>
          <dd>
            <a href={site.linkedinUrl}>LinkedIn profile</a>
          </dd>
          <dt>resume</dt>
          <dd>
            <a href={site.cvPath} download>
              Download PDF
            </a>
          </dd>
        </dl>
      </section>
    </div>
  );
}
