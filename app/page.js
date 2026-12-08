import { readFileSync } from "fs";
import path from "path";
import Header from "../components/Header";
import { terrainHeight, terrainPath, terrainWidth } from "../components/homeTerrain";
import { EMBOSSED_HELLO, stampMarkup } from "../components/stampMark";

export default function HomePage() {
  const wordmark = readFileSync(path.join(process.cwd(), "app/fonts/hello-world-stamped.svg"), "utf8");
  const embossed = stampMarkup(wordmark, "emboss", EMBOSSED_HELLO, { decorative: true });

  return (
    <main className="page page-home">
      <Header />
      <section className="hero">
        <div className="intro">
          <h1 className="home-emboss">
            <span className="visually-hidden">Hello World,</span>
            <span className="home-emboss-mark" dangerouslySetInnerHTML={{ __html: embossed }} />
          </h1>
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
        </div>
      </section>
      <figure className="home-landscape">
        <div className="home-landscape-art">
          <svg
            className="home-terrain"
            viewBox={`0 0 ${terrainWidth} ${terrainHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path fill="var(--paper)" d={terrainPath} />
          </svg>
          <img src="/imgs/forest-horse.png" alt="Horses running across a desert plain" />
        </div>
      </figure>
    </main>
  );
}
