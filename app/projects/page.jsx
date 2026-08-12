import ProjectCard from "@/components/ProjectCard";
import { getRepo, getOtherRepos, formatUpdated } from "@/lib/github";
import { site } from "@/lib/site";

export const metadata = {
  title: "Projects — Ioan Ungureanu | Full-Stack Web Developer",
  description:
    "Web development and software projects by Ioan Ungureanu: a full-stack AI assistant on the Claude API, a Next.js portfolio site, a from-scratch RAG engine, a Java 2D game built on design patterns, and academic embedded work.",
};

export default async function Projects() {
  const [epic, api, leetcode, portfolio, rag, orat, others] = await Promise.all([
    getRepo("EpicGames"),
    getRepo("claude_api"),
    getRepo("LeetCode-Solutions"),
    getRepo("portfolio"),
    getRepo("RAG-core"),
    getRepo("elab-o-rat"),
    getOtherRepos(),
  ]);

  return (
    <div className="container-wide" style={{ paddingTop: 64 }}>
      <div className="container" style={{ padding: 0, marginBottom: 40 }}>
        <h1>Projects</h1>
        <p>
          Full-stack web apps, developer tools, and software built to learn by
          doing. Every project links to the code — from a React &amp; Redux game
          shop and a Node.js + Claude assistant to algorithmic solutions and
          retrieval-augmented generation engines.
        </p>
      </div>

      <section className="cards">
        <ProjectCard
          title="EpicGames — Game Shop Web App"
          stack="React · Redux Toolkit · MUI · Stripe · REST API"
          repo={epic}
          detailHref="/projects/epic-games"
        >
          A game shop web application built with React, Redux Toolkit, and
          Material UI. Features game discovery, detail popups, authentication,
          user preferences, and Stripe checkout integration.
        </ProjectCard>

        <ProjectCard
          title="Claudiu — AI Text Assistant"
          stack="Node.js · Express 5 · PostgreSQL · Claude API · Vercel"
          repo={api}
          detailHref="/projects/ai-assistant"
          liveUrl={site.demoUrl}
        >
          A Romanian-language AI assistant built on the Claude API. Express 5 +
          PostgreSQL backend that persists conversations; switch between
          Claude models mid-chat. Live demo available.
        </ProjectCard>

        <ProjectCard
          title="LeetCode Solutions &amp; Algorithms"
          stack="Python · Data Structures &amp; Algorithms · Problem Solving"
          repo={leetcode}
        >
          Structured implementations and solutions for LeetCode algorithmic
          problems: dynamic programming, binary search, two pointers,
          cycle detection, DFS/BFS, and greedy algorithms.
        </ProjectCard>

        <ProjectCard
          title="This Portfolio Site"
          stack="Next.js · React · Vercel · GitHub API · SSR"
          repo={portfolio}
        >
          The site you&apos;re on — Next.js App Router, server-side rendering,
          live GitHub repo data via API, responsive design, and continuous
          deployment on Vercel.
        </ProjectCard>

        <ProjectCard
          title="RAG-core — Retrieval-Augmented Generation from scratch"
          stack="Python"
          repo={rag}
        >
          A from-scratch RAG implementation in Python — no framework
          shortcuts: document chunking, embeddings, retrieval, and generation
          wired together by hand to understand how the pieces actually fit.
        </ProjectCard>

        <ProjectCard
          title="O'Rat — Java 2D Puzzle Game"
          stack="Java · AWT/Swing · MariaDB · GoF patterns"
          repo={orat}
          detailHref="/projects/o-rat"
        >
          A three-level 2D puzzle game (AWT/Swing) built as a study in GoF
          design patterns — Singleton, Flyweight, Abstract Factory — with
          MariaDB persistence. Built with a teammate; gameplay GIFs on the
          project page.
        </ProjectCard>
      </section>

      <section style={{ marginTop: 64 }}>
        <h2>Academic &amp; Embedded</h2>
        <p className="meta" style={{ marginBottom: 20 }}>
          Projects built during university courses — hardware, embedded
          systems, and low-level programming.
        </p>
        <div className="cards">
          <ProjectCard
            id="risc-v"
            title="Multicycle RISC-V Processor"
            stack="Verilog · Vivado · RISC-V ISA"
          >
            A multicycle RISC-V processor implemented in Verilog: FSM-based
            control path, full datapath (ALU, register file, unified memory),
            and custom instructions added end-to-end — from opcode decoding to
            new FSM states. Simulated and verified in Vivado.
          </ProjectCard>

          <ProjectCard
            title="NXP Cup — Autonomous Line-Following Car"
            stack="C++ (bare-metal) · S32K144 · PID · Pixy camera"
          >
            Competition entry: an autonomous car on an S32K144 MCU, programmed
            in bare-metal C++ with PID control and a Pixy camera for line
            detection. Built with a teammate for the NXP Cup.
          </ProjectCard>
        </div>
      </section>

      {others.length > 0 && (
        <section style={{ marginTop: 64 }}>
          <h2>More on GitHub</h2>
          <div className="cards">
            {others.map((r) => (
              <article className="card" key={r.name}>
                <h3>
                  <a href={r.html_url}>{r.name}</a>
                </h3>
                {r.description && <p>{r.description}</p>}
                <p className="meta">
                  {r.language && <>{r.language} · </>}updated{" "}
                  {formatUpdated(r.pushed_at)}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

