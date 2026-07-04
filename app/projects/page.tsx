import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { getRepo, getOtherRepos, formatUpdated } from "@/lib/github";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects — Ioan Ungureanu | Java, Verilog, Node.js, AI",
  description:
    "Hardware and software projects by Ioan Ungureanu: a Java 2D game built on design patterns, an AI assistant on the Claude API, a RISC-V processor in Verilog, and a from-scratch RAG implementation.",
};

export default async function Projects() {
  const [orat, api, rag, others] = await Promise.all([
    getRepo("elab-o-rat"),
    getRepo("claude_api"),
    getRepo("RAG-core"),
    getOtherRepos(),
  ]);

  return (
    <div className="container-wide" style={{ paddingTop: 64 }}>
      <div className="container" style={{ padding: 0, marginBottom: 40 }}>
        <h1>Projects</h1>
        <p>
          Hardware and software, side by side: Java design patterns, a Verilog
          processor, a Node.js + Claude API assistant, and a
          retrieval-augmented generation engine built from scratch. Every
          project links to the code.
        </p>
      </div>

      <section className="cards">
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
          title="RAG-core — Retrieval-Augmented Generation from scratch"
          stack="Python"
          repo={rag}
        >
          A from-scratch RAG implementation in Python — no framework
          shortcuts: document chunking, embeddings, retrieval, and generation
          wired together by hand to understand how the pieces actually fit.
        </ProjectCard>

        <ProjectCard
          title="NXP Cup — Autonomous Line-Following Car"
          stack="C++ (bare-metal) · S32K144 · PID · Pixy camera"
        >
          Competition entry: an autonomous car on an S32K144 MCU, programmed
          in bare-metal C++ with PID control and a Pixy camera for line
          detection. Built with a teammate for the NXP Cup.
        </ProjectCard>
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
