import ContactLine from "../components/ContactLine";
import Header from "../components/Header";
import { terrainHeight, terrainPath, terrainWidth } from "../components/homeTerrain";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page page-home">
      <Header home />
      <section className="hero">
        <div className="intro">
          <h1>Adriana Vásquez</h1>
          <p className="location">Oaxaca, Mexico · Based in London</p>
          <p className="lede">
            Hey there, I’m Adriana. I have a background in Physics and recently completed a Master’s
            degree at Imperial College London, where I pivoted into Electrical Engineering.
          </p>
          <p>
            I love museums, parks, restaurants, climbing, and spending time outdoors. I’m obsessed with
            animals and nature, and my long-term goal is to own a farm.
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
          <path fill="#f3e8cb" d={terrainPath} />
        </svg>
        <img src="/imgs/wild-horses-transparent-2.png" alt="Horses running across a desert plain" />
      </figure>
    </main>
  );
}
