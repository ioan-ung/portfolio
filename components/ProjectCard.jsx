import Link from "next/link";
import { formatUpdated } from "@/lib/github";

export default function ProjectCard({
  title,
  children,
  stack,
  repo,
  detailHref,
  liveUrl,
  id,
}) {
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
