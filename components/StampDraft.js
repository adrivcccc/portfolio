"use client";

import { useMemo, useState } from "react";

const BLUE = "#093987";

function splitPaths(svg) {
  const paths = svg.match(/<path\b[^>]*fill="#[0-9A-Fa-f]{6}"[^>]*>[\s\S]*?<\/path>/g) || [];
  const trace = [];
  const holes = [];
  for (const path of paths) {
    const hex = path.match(/fill="#([0-9A-Fa-f]{6})"/)[1].toUpperCase();
    if (hex === "FEFEFE") continue;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (lum > 140) holes.push(path.replace(/fill="#[0-9A-Fa-f]{6}"/, 'fill="#000000"'));
    else trace.push(path.replace(/fill="#[0-9A-Fa-f]{6}"/, 'fill="#ffffff"'));
  }
  return { trace, holes };
}

const EMBOSSED = `
  <filter id="paper-emboss" x="-14%" y="-40%" width="128%" height="180%" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="2.4" result="height" />
    <feComponentTransfer in="height" result="body">
      <feFuncA type="gamma" amplitude="1" exponent="0.55" />
    </feComponentTransfer>

    <feOffset in="body" dx="5.5" dy="6.5" result="low" />
    <feGaussianBlur in="low" stdDeviation="1.6" result="lowBlur" />
    <feFlood flood-color="#5c5954" flood-opacity="0.38" result="lowInk" />
    <feComposite in="lowInk" in2="lowBlur" operator="in" result="shadow" />

    <feOffset in="body" dx="-1.4" dy="-1.6" result="raised" />
    <feFlood flood-color="#f3f1ea" flood-opacity="0.62" result="faceInk" />
    <feComposite in="faceInk" in2="raised" operator="in" result="face" />

    <feMerge>
      <feMergeNode in="shadow" />
      <feMergeNode in="face" />
    </feMerge>
  </filter>
`;

function stampMarkup(svg, mode) {
  const { trace, holes } = splitPaths(svg);
  const ink = mode === "ink";
  const edge = `
    <filter id="stamp-edge" x="-6%" y="-18%" width="112%" height="136%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed="5" stitchTiles="stitch" result="edge" />
      <feDisplacementMap in="SourceGraphic" in2="edge" scale="0.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>`;
  return `<svg class="stamp-mark" viewBox="0 0 980 276" width="100%" role="img" aria-label="${
    ink ? "Hello World stamped in blue ink" : "Hello World embossed in the paper"
  }">
  <defs>
    ${ink ? edge : EMBOSSED}
    ${
      ink
        ? `<mask id="stamp-shape" maskUnits="userSpaceOnUse" x="-40" y="-40" width="1060" height="360">
      <g filter="url(#stamp-edge)">
        ${trace.join("")}
        ${holes.join("")}
      </g>
    </mask>`
        : ""
    }
  </defs>
  ${
    ink
      ? `<rect x="-40" y="-40" width="1060" height="360" fill="${BLUE}" mask="url(#stamp-shape)" />`
      : `<g filter="url(#paper-emboss)">${trace.join("")}${holes.join("")}</g>`
  }
</svg>`;
}

export default function StampDraft({ svg }) {
  const [mode, setMode] = useState("ink");
  const markup = useMemo(() => stampMarkup(svg, mode), [svg, mode]);

  return (
    <main className="page stamp-draft">
      <div className="stamp-switch" role="group" aria-label="Stamp finish">
        <button type="button" aria-pressed={mode === "ink"} onClick={() => setMode("ink")}>
          Ink
        </button>
        <button type="button" aria-pressed={mode === "emboss"} onClick={() => setMode("emboss")}>
          Emboss
        </button>
      </div>
      <div
        className={mode === "ink" ? "stamp-sheet is-ink" : "stamp-sheet is-emboss"}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </main>
  );
}
