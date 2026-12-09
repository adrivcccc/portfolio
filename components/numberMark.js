import { readFileSync } from "fs";
import path from "path";
import { EMBOSSED_HELLO, embossFilter } from "./stampMark";

const ORDER = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function pathBox(d) {
  const nums = d.match(/-?\d+\.?\d*/g).map(Number);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < nums.length; i += 2) {
    const x = nums[i];
    const y = nums[i + 1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return { minX, maxX, minY, maxY };
}

function glyphsFrom(svg) {
  const paths = [...svg.matchAll(/<path\b([^>]*)\sd="([^"]*)"/g)].map((match) => {
    const sw = Number((match[1].match(/stroke-width="([\d.]+)"/) || [])[1]) || 12;
    const box = pathBox(match[2]);
    return {
      sw,
      ...box,
      markup: `<path fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="${sw}" d="${match[2].trim()}" />`,
    };
  });
  paths.sort((a, b) => a.minX - b.minX);
  const groups = [];
  for (const item of paths) {
    const last = groups[groups.length - 1];
    if (!last || item.minX > last.maxX + 48) {
      groups.push({ minX: item.minX, maxX: item.maxX, paths: [item] });
    } else {
      last.maxX = Math.max(last.maxX, item.maxX);
      last.minX = Math.min(last.minX, item.minX);
      last.paths.push(item);
    }
  }
  if (groups.length !== ORDER.length) {
    throw new Error(`numbers.svg has ${groups.length} digits, expected ${ORDER.length}`);
  }
  return Object.fromEntries(
    groups.map((group, index) => {
      const pad = Math.max(...group.paths.map((item) => item.sw)) / 2;
      return [
        ORDER[index],
        {
          minX: group.minX - pad,
          width: group.maxX - group.minX + pad * 2,
          paths: group.paths.map((item) => item.markup).join(""),
        },
      ];
    }),
  );
}

const glyphs = glyphsFrom(readFileSync(path.join(process.cwd(), "app/fonts/numbers.svg"), "utf8"));

export function numberEmbossMarkup(
  text,
  { id = "number-emboss", gap = 36, pad = 28, tune = EMBOSSED_HELLO, decorative = false } = {},
) {
  let cursor = pad;
  const placed = [];
  for (const char of String(text)) {
    const glyph = glyphs[char];
    if (!glyph) continue;
    placed.push(`<g transform="translate(${(cursor - glyph.minX).toFixed(2)} 0)">${glyph.paths}</g>`);
    cursor += glyph.width + gap;
  }
  const width = Math.max(cursor - gap + pad, pad);
  const label = decorative ? `aria-hidden="true"` : `role="img" aria-label="${text}"`;
  return `<svg class="number-mark stamp-emboss" viewBox="0 0 ${width.toFixed(0)} 232" ${label} overflow="visible">
  <defs>
    ${embossFilter(tune, { id, source: "alpha", region: "-4% -12% 108% 124%" })}
  </defs>
  <g filter="url(#${id})">${placed.join("")}</g>
</svg>`;
}

export function digitsEmbossMarkup(options = {}) {
  return numberEmbossMarkup(ORDER.join(""), { id: "digits-emboss", ...options });
}
