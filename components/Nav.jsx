import Link from "next/link";

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="wordmark">
          ioan.ungureanu
        </Link>
        <div className="nav-links">
          <Link href="/projects">projects</Link>
          <Link href="/contact">contact</Link>
        </div>
      </div>
    </nav>
  );
}
