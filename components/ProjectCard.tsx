import Link from "next/link";
import { Repo, formatUpdated } from "@/lib/github";

interface Props {
  title: string;
  children: React.ReactNode; // blurb, from COPY.md
  stack: string;
  repo?: Repo | null;
  detailHref?: string;
  liveUrl?: string;
  id?: string;
}

export default function ProjectCard({
  title,
  children,
  stack,
  repo,
  detailHref,
  liveUrl,
  id,
}: Props) {
  return (
    <article className="card" id={id}>
      <h3>{detailHref ? <Link href={detailHref}>{title}</Link> : title}</h3>
      <p>{children}</p>
      <p className="stack-line">{stack}</p>
      <p className="meta">
        {repo && (
          <>
            {repo.language} · updated {formatUpdated(repo.pushed_at)} ·{" "}
          </>
        )}
        {repo && <a href={repo.html_url}>Code</a>}
        {repo && liveUrl && " · "}
        {liveUrl && <a href={liveUrl}>Live demo</a>}
      </p>
    </article>
  );
}
