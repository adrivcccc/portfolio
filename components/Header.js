import Link from "next/link";

export default function Header({ current }) {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        <img src="/imgs/potrito.png" alt="Adriana Vasquez" />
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
        <Link
          href="/contact"
          className={current === "contact" ? "is-current" : undefined}
          aria-current={current === "contact" ? "page" : undefined}
        >
          Contact
        </Link>
        
      </nav>
    </header>
  );
}
