"use client";

import { useMemo, useState } from "react";
import { EMBOSSED_HELLO, stampMarkup } from "./stampMark";

export default function StampDraft({ svg }) {
  const [mode, setMode] = useState("emboss");
  const [blur, setBlur] = useState(EMBOSSED_HELLO.blur);
  const [lift, setLift] = useState(EMBOSSED_HELLO.lift);
  const [shadow, setShadow] = useState(EMBOSSED_HELLO.shadow);
  const markup = useMemo(
    () => stampMarkup(svg, mode, { blur, lift, shadow }),
    [svg, mode, blur, lift, shadow],
  );

  return (
    <main className="page stamp-draft">
      <div className="stamp-tools">
        <div className="stamp-switch" role="group" aria-label="Stamp finish">
          <button type="button" aria-pressed={mode === "ink"} onClick={() => setMode("ink")}>
            Ink
          </button>
          <button type="button" aria-pressed={mode === "emboss"} onClick={() => setMode("emboss")}>
            Emboss
          </button>
        </div>
        <div className="stamp-controls" aria-label="Emboss">
          <label>
            Blur
            <input
              type="range"
              min="0.3"
              max="2.8"
              step="0.05"
              value={blur}
              onChange={(event) => setBlur(Number(event.target.value))}
            />
            <span>{blur.toFixed(2)}</span>
          </label>
          <label>
            Lift
            <input
              type="range"
              min="0"
              max="0.8"
              step="0.02"
              value={lift}
              onChange={(event) => setLift(Number(event.target.value))}
            />
            <span>{lift.toFixed(2)}</span>
          </label>
          <label>
            Shadow
            <input
              type="range"
              min="0"
              max="0.6"
              step="0.02"
              value={shadow}
              onChange={(event) => setShadow(Number(event.target.value))}
            />
            <span>{shadow.toFixed(2)}</span>
          </label>
        </div>
      </div>
      <div
        className={mode === "ink" ? "stamp-sheet is-ink" : "stamp-sheet is-emboss"}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </main>
  );
}
