import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { getRepo } from "@/lib/github";
import { site } from "@/lib/site";

export default async function Home() {
  const [epic, leetcode, orat] = await Promise.all([
    getRepo("EpicGames"),
    getRepo("LeetCode-Solutions"),
    getRepo("elab-o-rat"),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <p className="prompt">
            <span className="host">ioan@tuiasi</span>:~$ whoami
            <span className="cursor" />
          </p>
          <h1>Ioan Ungureanu</h1>
          <p className="subhead">
            Computer engineering student at TUIASI (III year), Iași — focused on
            full-stack web development with a DevOps mindset. I build web apps
            with Node.js, Express, PostgreSQL and React/Next.js, deploy on
            Vercel, and I&apos;m comfortable with Git, Linux, and
            containerization basics. Looking for my first web development role.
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
        <h2>Tech stack</h2>
        <dl className="skills">
          <dt>frontend</dt>
          <dd>React, Next.js, HTML, CSS, JavaScript</dd>
          <dt>backend</dt>
          <dd>Node.js, Java, Python</dd>
          <dt>devops &amp; tools</dt>
          <dd>Git, Vercel, Docker (basics), Linux, CI/CD concepts</dd>
          <dt>also familiar with</dt>
          <dd>C++, Kotlin, SQL, Verilog</dd>
        </dl>
      </section>

      <section className="container-wide">
        <h2 style={{ maxWidth: "var(--w-text)", margin: "0 auto 24px" }}>
          Featured projects
        </h2>
        <div className="cards">
          <ProjectCard
            title="EpicGames — Game Shop Web App"
            stack="React · Redux Toolkit · MUI · Stripe · REST API"
            repo={epic}
            detailHref="/projects/epic-games"
          >
            Game shop web application built with React, Redux, Material UI,
            and Stripe checkout integration for payments.
          </ProjectCard>
          <ProjectCard
            title="LeetCode Solutions &amp; Algorithms"
            stack="Python · Data Structures &amp; Algorithms · Problem Solving"
            repo={leetcode}
          >
            Structured implementations and solutions for LeetCode algorithmic
            challenges: dynamic programming, binary search, two pointers,
            trees, and graph traversals.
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

