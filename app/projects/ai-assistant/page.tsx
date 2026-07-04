import type { Metadata } from "next";
import Link from "next/link";
import { getRepo } from "@/lib/github";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Claudiu — AI Assistant on the Claude API (Node.js + PostgreSQL) | Ioan Ungureanu",
  description:
    "A full-stack, Romanian-language AI text assistant: Express 5 and PostgreSQL backend, Claude API integration, persistent conversations and model switching. Live demo with password access.",
};

export default async function AiAssistant() {
  const repo = await getRepo("claude_api");
  const repoUrl = repo?.html_url ?? `${site.githubUrl}/claude_api`;

  return (
    <div className="container" style={{ paddingTop: 64 }}>
      <h1>Claudiu — a full-stack AI assistant on the Claude API</h1>
      <p>
        Claudiu is a Romanian-language AI text assistant I built end-to-end: a
        Node.js backend that talks to the Claude API, a PostgreSQL database
        that remembers your conversations, and a clean chat interface deployed
        on Vercel.
      </p>

      <section style={{ marginTop: 48 }}>
        <h2>What it does</h2>
        <p>Chat with Claude in Romanian, with conversations saved and restorable.</p>
        <p>Switch between Claude models (Sonnet, Opus, Haiku) mid-session.</p>
        <p>Password-gated access to keep API usage under control.</p>
      </section>

      <section>
        <h2>How it&apos;s built</h2>
        <p>
          The backend is an Express 5 REST API over PostgreSQL: conversations
          and messages as relational data, full CRUD, with the Claude API
          called server-side so keys never reach the browser. The same API
          design works for any resource — the AI assistant is the proof it
          holds up in production.
        </p>
      </section>

      <section>
        <h2>Try it</h2>
        <p>
          Live demo: <a href={site.demoUrl}>claudiu.vercel.app</a> — password:{" "}
          <code>{site.demoPassword}</code>{" "}
          <span className="meta">
            (gated so the API budget survives the internet)
          </span>
        </p>
      </section>

      <section>
        <div className="actions">
          <a href={repoUrl} className="btn">
            View the code on GitHub
          </a>
          <Link href="/projects" className="btn btn-secondary">
            More projects
          </Link>
        </div>
      </section>
    </div>
  );
}
