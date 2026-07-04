import { site, curatedRepos } from "./site";

const API = "https://api.github.com";
const REVALIDATE = 3600; // refresh GitHub data at most hourly

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
}

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return h;
}

/** Live metadata for one repo. Returns null on any failure — pages must render without it. */
export async function getRepo(name: string): Promise<Repo | null> {
  try {
    const res = await fetch(`${API}/repos/${site.githubUser}/${name}`, {
      headers: headers(),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as Repo;
  } catch {
    return null;
  }
}

/** All public, non-fork repos that don't already have hand-written cards. */
export async function getOtherRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      `${API}/users/${site.githubUser}/repos?per_page=100&sort=updated`,
      { headers: headers(), next: { revalidate: REVALIDATE } }
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as Repo[];
    return repos.filter((r) => !r.fork && !curatedRepos.includes(r.name));
  } catch {
    return [];
  }
}

export function formatUpdated(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
}
