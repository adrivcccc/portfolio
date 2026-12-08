import { distantLight, embossLightScale, paperLight } from "./paperLight";

const BLUE = "#093987";

export const EMBOSSED_HELLO = { blur: 2.8, lift: 0.9, shadow: 0.19 };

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
  const key = distantLight(paperLight.key.position);
  const fill = distantLight(paperLight.fill.position);
  const scale = embossLightScale();
  const bevel = Math.max(0.3, blur).toFixed(2);
  // Raised lettering in Fragments tilts the normal by about 0.83. Lift 0.52 lands there.
  const surface = ((lift / 0.52) * 2.4).toFixed(2);
  const gain = Math.min(2.5, Math.max(0, shadow / 0.18));
  const intercept = (0.5 * (1 - gain)).toFixed(4);
  const kdKey = (paperLight.key.intensity * scale).toFixed(3);
  const kdFill = (paperLight.fill.intensity * scale).toFixed(3);
  const ambient = (paperLight.ambient.intensity * scale).toFixed(3);
  return `
  <filter id="paper-emboss" x="-20%" y="-40%" width="140%" height="180%" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="${bevel}" result="height" />
    <feDiffuseLighting in="height" surfaceScale="${surface}" diffuseConstant="${kdKey}" lighting-color="#ffffff" result="keyLit">
      <feDistantLight azimuth="${key.azimuth.toFixed(2)}" elevation="${key.elevation.toFixed(2)}" />
    </feDiffuseLighting>
    <feDiffuseLighting in="height" surfaceScale="${surface}" diffuseConstant="${kdFill}" lighting-color="#ffffff" result="fillLit">
      <feDistantLight azimuth="${fill.azimuth.toFixed(2)}" elevation="${fill.elevation.toFixed(2)}" />
    </feDiffuseLighting>
    <feFlood flood-color="#ffffff" result="ambFlood" />
    <feComponentTransfer in="ambFlood" result="amb">
      <feFuncR type="linear" slope="0" intercept="${ambient}" />
      <feFuncG type="linear" slope="0" intercept="${ambient}" />
      <feFuncB type="linear" slope="0" intercept="${ambient}" />
    </feComponentTransfer>
    <feComposite in="keyLit" in2="fillLit" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="both" />
    <feComposite in="both" in2="amb" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="lit" />
    <feComponentTransfer in="lit" result="relief">
      <feFuncR type="linear" slope="${gain.toFixed(3)}" intercept="${intercept}" />
      <feFuncG type="linear" slope="${gain.toFixed(3)}" intercept="${intercept}" />
      <feFuncB type="linear" slope="${gain.toFixed(3)}" intercept="${intercept}" />
    </feComponentTransfer>
    <feComposite in="relief" in2="height" operator="in" result="onLetter" />
    <feMerge>
      <feMergeNode in="onLetter" />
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
  const finish = ink ? "stamp-ink" : "stamp-emboss";
  return `<svg class="stamp-mark ${finish}" viewBox="0 0 980 276" width="100%" overflow="visible" ${label}>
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
