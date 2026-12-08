import ContactLine from "../components/ContactLine";
import Header from "../components/Header";
import { terrainHeight, terrainPath, terrainWidth } from "../components/homeTerrain";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page page-home">
      <Header />
      <section className="hero">
        <div className="intro">
          <h1>Hello World,</h1>
          <p className="lede">
            I’m Adriana, a phycisist and electrical engineer based in London.
          </p>
          <p>
            I engineer chips for trading, build software to improve how people experience reading online,
            design AI and ML models, and run my own baking business.
          </p>  
          <p>
            I'm intensly interested in the world around me and am a builder at my core.
            I love art and nature and therefore care a lot about introducing beauty and simplicity into everything I create.
          </p>
          <ContactLine />
          <div className="cta-row">
            <Link className="cta" href="/projects">
              Projects →
            </Link>
            <Link className="cta" href="/about">
              About / CV →
            </Link>
          </div>
        </div>
      </section>
      <figure className="home-landscape">
        <svg
          className="home-terrain"
          viewBox={`0 0 ${terrainWidth} ${terrainHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path fill="var(--paper)" d={terrainPath} />
        </svg>
        <img src="/imgs/wild-horses-transparent.png" alt="Horses running across a desert plain" />
      </figure>
    </main>
  );
}
