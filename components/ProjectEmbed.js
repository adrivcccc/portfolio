import { lockInPdf, memsReport, memsSimulator, thesisPoster } from "../lib/content";
import { EMBOSSED_HELLO, embossFilter } from "./stampMark";

const heartNote = `<svg class="heart-svg stamp-emboss" viewBox="0 0 512 512" aria-hidden="true">
  <defs>
    ${embossFilter({ ...EMBOSSED_HELLO, blur: 10 }, { id: "heart-emboss", relief: 1.6 })}
  </defs>
  <path fill="#ffffff" filter="url(#heart-emboss)" d="M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z" />
</svg>`;

export default function ProjectEmbed({ kind }) {
  if (kind === "cleo") {
    return (
      <div className="cleo-preview">
        <div className="phone-frame">
          <iframe
            src="https://cleo-health.lovable.app"
            title="Here you can see a small preview of Cleo!"
            loading="lazy"
            allowFullScreen
          />
        </div>
        <div className="heart-note">
          <span dangerouslySetInnerHTML={{ __html: heartNote }} />
          <p>
            <strong>Try it out!</strong> This is a live embed so you can click around and scroll &lt;3.
          </p>
        </div>
      </div>
    );
  }

  if (kind === "poster") {
    return (
      <div className="document-frame">
        <iframe
          src={`${thesisPoster}#toolbar=0&navpanes=0&scrollbar=0`}
          title="Master's Thesis Poster Preview"
          loading="lazy"
        />
      </div>
    );
  }

  if (kind === "lock-in") {
    return (
      <div className="document-frame">
        <iframe
          src={`${lockInPdf}#toolbar=0&navpanes=0&scrollbar=0`}
          title="Lock-in Amplifier Preview"
          loading="lazy"
        />
      </div>
    );
  }

  if (kind === "mems") {
    return (
      <div className="embed-stack">
        <div className="document-frame">
          <iframe src={memsSimulator} title="Interactive MEMS suspension simulator" loading="lazy" />
        </div>
        <p className="card-links">
          <a href={memsSimulator} target="_blank" rel="noopener noreferrer">
            Open simulator in a full tab ↗
          </a>
          {" · "}
          <a href={memsReport} target="_blank" rel="noopener noreferrer">
            Report
          </a>
        </p>
      </div>
    );
  }

  return null;
}
