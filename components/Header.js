import { readFileSync } from "fs";
import path from "path";
import Link from "next/link";
import { EMBOSSED_HELLO, iconEmbossMarkup } from "./stampMark";

const horseshoe = iconEmbossMarkup(
  readFileSync(path.join(process.cwd(), "app/fonts/horseshoe.svg"), "utf8"),
  EMBOSSED_HELLO,
  { filterId: "logo-emboss" },
);

export default function Header({ current }) {
  return (
    <header className="site-header">
      <Link href="/" className="logo" aria-label="Adriana Vasquez">
        <span dangerouslySetInnerHTML={{ __html: horseshoe }} />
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
