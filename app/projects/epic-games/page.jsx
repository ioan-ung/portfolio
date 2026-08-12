import Link from "next/link";
import Image from "next/image";
import { getRepo } from "@/lib/github";
import { site } from "@/lib/site";

export const metadata = {
  title:
    "EpicGames — Game Shop Web App (React + Redux + Stripe) | Ioan Ungureanu",
  description:
    "A full-stack game shop web application built with React 18, Redux Toolkit, Material UI, and Stripe checkout. Django backend with user authentication and preference tracking.",
};

export default async function EpicGames() {
  const repo = await getRepo("EpicGames");
  const repoUrl = repo?.html_url ?? `${site.githubUrl}/EpicGames`;

  return (
    <div className="container" style={{ paddingTop: 64 }}>
      <h1>EpicGames — a game shop web app</h1>
      <p>
        A game shop web application inspired by the Epic Games Store, built
        with a React frontend and a Django backend. Browse games, view
        details, sign in, track preferences, and check out with Stripe.
      </p>

      <section className="screenshots" style={{ marginTop: 32 }}>
        <Image
          src="/epicgames-screenshot-1.png"
          alt="EpicGames app — homepage showing the game listing"
          width={1709}
          height={817}
          style={{ width: "100%", height: "auto", borderRadius: 12 }}
          priority
        />
        <Image
          src="/epicgames-screenshot-2.png"
          alt="EpicGames app — game detail and authentication view"
          width={530}
          height={904}
          style={{
            width: "100%",
            maxWidth: 420,
            height: "auto",
            borderRadius: 12,
            marginTop: 24,
          }}
        />
      </section>

      <section style={{ marginTop: 48 }}>
        <h2>What it does</h2>
        <p>Browse and discover games from a listing page with detail popups.</p>
        <p>Sign up, sign in, and update your profile.</p>
        <p>
          User preference tracking — the app learns which game tags you
          interact with and stores them for personalized recommendations.
        </p>
        <p>
          Stripe checkout integration — complete the purchase flow with a
          payment page and success confirmation.
        </p>
      </section>

      <section>
        <h2>How it&apos;s built</h2>
        <p>
          The <strong>frontend</strong> is a React 18 app (Create React App)
          with React Router for navigation and Redux Toolkit for global state
          management. Material UI handles the component library and styling,
          while Axios manages all HTTP calls to the backend API.
        </p>
        <p>
          The <strong>backend</strong> is a Django REST API (served as a git
          submodule) handling authentication, game data, user preferences,
          and Stripe webhook/payment endpoints. The CRA dev server proxies
          API calls to <code>127.0.0.1:8000</code> for seamless local
          development.
        </p>
      </section>

      <section>
        <h2>Tech stack</h2>
        <dl className="skills">
          <dt>frontend</dt>
          <dd>React 18, Redux Toolkit, React Router, Material UI, Axios</dd>
          <dt>payments</dt>
          <dd>Stripe (@stripe/stripe-js)</dd>
          <dt>backend</dt>
          <dd>Django (REST API, served as git submodule)</dd>
          <dt>tooling</dt>
          <dd>Create React App, npm, Git submodules</dd>
        </dl>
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
