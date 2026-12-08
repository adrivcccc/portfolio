const BLUE = "#093987";

export const EMBOSSED_HELLO = { blur: 2.8, lift: 0.52, shadow: 0.18 };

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

function embossFilter({ blur, lift, shadow }) {
  const slope = blur.toFixed(2);
  const exponent = Math.max(0.5, 1.85 - blur * 0.5).toFixed(2);
  const shadowBlur = Math.max(0.25, blur * 0.55).toFixed(2);
  const dx = (1.1 + blur * 1.15).toFixed(2);
  const dy = (1.3 + blur * 1.3).toFixed(2);
  return `
  <filter id="paper-emboss" x="-14%" y="-40%" width="128%" height="180%" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="${slope}" result="height" />
    <feComponentTransfer in="height" result="body">
      <feFuncA type="gamma" amplitude="1" exponent="${exponent}" />
    </feComponentTransfer>

    <feOffset in="shape" dx="${dx}" dy="${dy}" result="low" />
    <feGaussianBlur in="low" stdDeviation="${shadowBlur}" result="lowBlur" />
    <feComposite in="lowBlur" in2="shape" operator="out" result="lowOut" />
    <feFlood flood-color="black" flood-opacity="${shadow.toFixed(2)}" result="lowInk" />
    <feComposite in="lowInk" in2="lowOut" operator="in" result="shade" />

    <feFlood flood-color="white" flood-opacity="${(lift * 0.54).toFixed(2)}" result="faceInk" />
    <feComposite in="faceInk" in2="body" operator="in" result="face" />

    <feMerge>
      <feMergeNode in="shade" />
      <feMergeNode in="face" />
    </feMerge>
  </filter>
`;
}

export function stampMarkup(svg, mode, tune, { decorative = false } = {}) {
  const { trace, holes } = splitPaths(svg);
  const ink = mode === "ink";
  const edge = `
    <filter id="stamp-edge" x="-6%" y="-18%" width="112%" height="136%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed="5" stitchTiles="stitch" result="edge" />
      <feDisplacementMap in="SourceGraphic" in2="edge" scale="0.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>`;
  const label = decorative
    ? `aria-hidden="true"`
    : `role="img" aria-label="${ink ? "Hello World stamped in blue ink" : "Hello World embossed in the paper"}"`;
  return `<svg class="stamp-mark" viewBox="0 0 980 276" width="100%" overflow="visible" ${label}>
  <defs>
    ${ink ? edge : embossFilter(tune)}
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
