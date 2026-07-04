import Link from "next/link";
import HeroGridGlow from "@/components/HeroGridGlow";
import ProjectCard from "@/components/ProjectCard";
import { getRepo } from "@/lib/github";
import { site } from "@/lib/site";

export default async function Home() {
  const [orat, api] = await Promise.all([
    getRepo("elab-o-rat"),
    getRepo("claude_api"),
  ]);

  return (
    <>
      <section className="hero">
        <HeroGridGlow />
        <div className="container hero-content">
          <p className="prompt">
            <span className="host">ioan@tuiasi</span>:~$ whoami
            <span className="cursor" />
          </p>
          <h1>Ioan Ungureanu</h1>
          <p className="subhead">
            Computer engineering student at TUIASI, Iași — comfortable on both
            sides of the stack. I&apos;ve built a RISC-V processor in Verilog,
            a 2D game in Java, and an AI assistant running on the Claude API.
          </p>
          <div className="actions">
            <Link href="/projects" className="btn">
              View projects
            </Link>
            <a href={site.cvPath} className="btn btn-secondary" download>
              Download resume
            </a>
          </div>
        </div>
      </section>

      <section className="container">
        <h2>From logic gates to APIs</h2>
        <p>
          I&apos;m Ioan (Ungureanu Ioan, if you&apos;re searching
          Romanian-style), a second-year Computer Engineering student at the
          Faculty of Automatic Control and Computer Engineering, TUIASI.
        </p>
        <p>
          What connects my projects is the level I work at: I like
          understanding <em>why</em> systems behave the way they do, not just
          which syntax makes them run. That&apos;s taken me from writing a
          multicycle processor&apos;s control path in Verilog, to implementing
          GoF design patterns in a Java game, to wiring an Express + PostgreSQL
          backend to a large language model.
        </p>
        <p>
          I&apos;m looking for an internship or junior role where that range is
          useful — embedded, backend, or anywhere in between.
        </p>
      </section>

      <section className="container">
        <h2>Tech stack</h2>
        <dl className="skills">
          <dt>languages</dt>
          <dd>Java, C++, Python, Kotlin, SQL, Verilog</dd>
          <dt>backend</dt>
          <dd>Node.js, Express 5, PostgreSQL, JDBC</dd>
          <dt>embedded &amp; hardware</dt>
          <dd>bare-metal C++, S32K144 MCU, PID control, Vivado</dd>
          <dt>web &amp; tools</dt>
          <dd>Next.js, Vercel, Git, Claude API</dd>
        </dl>
      </section>

      <section className="container-wide">
        <h2 style={{ maxWidth: "var(--w-text)", margin: "0 auto 24px" }}>
          Featured projects
        </h2>
        <div className="cards">
          <ProjectCard
            title="Claudiu — AI Text Assistant"
            stack="Node.js · Express 5 · PostgreSQL · Claude API · Vercel"
            repo={api}
            detailHref="/projects/ai-assistant"
            liveUrl={site.demoUrl}
          >
            Full-stack AI assistant in Romanian: Express 5 + PostgreSQL
            backend, Claude API, saved conversations, model switching.
          </ProjectCard>
          <ProjectCard
            title="O'Rat — Java 2D Puzzle Game"
            stack="Java · AWT/Swing · MariaDB · GoF patterns"
            repo={orat}
            detailHref="/projects/o-rat"
          >
            Three-level puzzle game built on GoF design patterns, with gameplay
            GIFs to prove it.
          </ProjectCard>
          <ProjectCard
            title="Multicycle RISC-V Processor"
            stack="Verilog · Vivado · RISC-V ISA"
            detailHref="/projects#risc-v"
          >
            A working processor in Verilog: FSM control path, datapath, custom
            instructions.
          </ProjectCard>
        </div>
        <p style={{ marginTop: 24, textAlign: "center" }}>
          <Link href="/projects" className="btn btn-secondary">
            All projects
          </Link>
        </p>
      </section>
    </>
  );
}
