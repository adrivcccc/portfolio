import Link from "next/link";

export default function Header({ current, home }) {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        {home ? <img src="/imgs/potrito.png" alt="Adriana Vasquez" /> : "AV"}
      </Link>
      <nav className="site-nav" aria-label="Primary">
        <Link
          href="/projects"
          className={current === "projects" ? "is-current" : undefined}
          aria-current={current === "projects" ? "page" : undefined}
        >
          Projects
        </Link>
        <Link
          href="/about"
          className={current === "about" ? "is-current" : undefined}
          aria-current={current === "about" ? "page" : undefined}
        >
          About
        </Link>
      </nav>
    </header>
  );
}
