import type { Metadata } from "next";
import Link from "next/link";
import { getRepo } from "@/lib/github";

export const metadata: Metadata = {
  title: "O'Rat — Java 2D Game Built on Design Patterns | Ioan Ungureanu",
  description:
    "A three-level Java 2D puzzle game built to apply GoF design patterns in practice: Singleton, Flyweight and Abstract Factory, with MariaDB persistence. Gameplay GIFs and full source code.",
};

// Media from the repo README (github user-attachments CDN)
const media = {
  menu: "https://github.com/user-attachments/assets/16899878-0e61-4a8b-ba2e-8d9588b8cfa4",
  lvl1: "https://github.com/user-attachments/assets/e612c5be-7890-4963-9561-1ba1c51fb41b",
  lvl2: "https://github.com/user-attachments/assets/075f4d2c-1cb7-4ae2-8edc-ad2fe3c4d64d",
  lvl3: "https://github.com/user-attachments/assets/1440a4ae-8143-4e0b-b568-b1ab9cb68a30",
};

export default async function ORat() {
  const repo = await getRepo("elab-o-rat");
  const repoUrl = repo?.html_url ?? "https://github.com/ioan-ung/elab-o-rat";

  return (
    <div className="container" style={{ paddingTop: 64 }}>
      <h1>O&apos;Rat — a Java 2D game built on design patterns</h1>
      <p>
        O&apos;Rat is a three-level 2D puzzle game written in Java (AWT/Swing)
        — and an exercise in using GoF design patterns for real, not just on a
        whiteboard.
      </p>

      <section style={{ marginTop: 48 }}>
        <h2>The game</h2>
        <p>
          You guide a lab rat through three levels — Tutorial, Labyrinth,
          Laboratory — each introducing new mechanics. Game state persists to
          MariaDB, so progress survives restarts.
        </p>
        {/* eslint-disable @next/next/no-img-element */}
        <img src={media.menu} alt="O'Rat main menu" className="media" />
        <img src={media.lvl1} alt="Level 1 — Tutorial gameplay" className="media" />
        <img src={media.lvl2} alt="Level 2 — Labyrinth gameplay" className="media" />
        <img src={media.lvl3} alt="Level 3 — Laboratory gameplay" className="media" />
      </section>

      <section>
        <h2>The engineering</h2>
        <p>The point of the project was structure. Three patterns carry the codebase:</p>
        <p>
          <strong>Singleton</strong> — one game engine, one database
          connection, one asset manager.
        </p>
        <p>
          <strong>Flyweight</strong> — tile sprites shared across the map
          instead of duplicated per cell, keeping memory flat as levels grow.
        </p>
        <p>
          <strong>Abstract Factory</strong> — level construction behind a
          factory interface, so adding a fourth level means implementing a
          factory, not touching the engine.
        </p>
      </section>

      <section>
        <h2>Team</h2>
        <p>
          Built with a teammate for the PAOO (OOP) course at TUIASI; credits
          and the exact split are in the README.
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
