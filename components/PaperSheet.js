"use client";

import { useEffect, useRef } from "react";
import { distantLight, embossBodyIntercept, normalize, paperLight } from "./paperLight";

const VERT = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform vec3 u_color;
uniform float u_strength;
uniform float u_fiber;
uniform float u_mottle;
uniform float u_speck;
uniform float u_scale;
uniform float u_bump;
uniform vec3 u_keyDir;
uniform vec3 u_fillDir;
uniform vec3 u_keyColor;
uniform vec3 u_fillColor;
uniform vec3 u_ambColor;
uniform float u_keyI;
uniform float u_fillI;
uniform float u_ambI;
uniform vec3 u_flash;
uniform float u_reach;
uniform float u_follow;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float pulp(vec2 p) {
  float fine = fbm(p * 1.6 + 40.0);
  float grit = fbm(p * 3.4 + vec2(12.0, 4.0));
  float along = fbm(vec2(p.x * 0.04, p.y * 0.55));
  float across = fbm(vec2(p.x * 0.42, p.y * 0.05) + 19.0);
  return fine * 0.55 + grit * 0.35 + along * 0.28 + across * 0.22;
}

vec3 lit(vec3 n) {
  float key = max(dot(n, u_keyDir), 0.0);
  float fill = max(dot(n, u_fillDir), 0.0);
  return u_ambColor * u_ambI + u_keyColor * u_keyI * key + u_fillColor * u_fillI * fill;
}

void main() {
  vec2 p = gl_FragCoord.xy / max(u_scale, 0.25);
  float h = pulp(p);
  float hx = pulp(p + vec2(1.0, 0.0)) - pulp(p - vec2(1.0, 0.0));
  float hy = pulp(p + vec2(0.0, 1.0)) - pulp(p - vec2(0.0, 1.0));
  vec3 normal = normalize(vec3(-hx * u_bump, -hy * u_bump, 1.0));
  float cloud = fbm(p * 0.03 + 7.0);
  float n = u_fiber * (h - 0.7);
  n += u_mottle * 0.85 * (cloud - 0.5);
  float fleck = smoothstep(0.82, 1.0, hash(floor(p * 1.7)));
  n -= u_speck * 0.28 * fleck;
  vec3 albedo = u_color + n * u_strength * 0.2;
  vec3 ratio = lit(normal) / max(lit(vec3(0.0, 0.0, 1.0)), vec3(0.001));
  ratio = clamp(ratio, 0.85, 1.15);
  vec3 still = albedo * ratio;

  vec2 toLight = u_flash.xy - gl_FragCoord.xy;
  float horiz = length(toLight);
  float sigma = max(u_reach, 1.0);
  float pool = exp(-(horiz * horiz) / (2.0 * sigma * sigma));
  vec3 flash = albedo * mix(0.86, 1.0, pool) + vec3(0.03, 0.022, 0.012) * pool;
  gl_FragColor = vec4(clamp(mix(still, flash, u_follow), 0.0, 1.0), 1.0);
}
`;

function readTune() {
  const style = getComputedStyle(document.documentElement);
  const num = (name, fallback) => {
    const value = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };
  const paper = style.getPropertyValue("--paper").trim() || "#e2e1dc";
  const hex = paper.replace("#", "");
  const parts = hex.length === 3 ? hex.split("").map((c) => c + c) : [hex.slice(0, 2), hex.slice(2, 4), hex.slice(4, 6)];
  const color = parts.map((c) => parseInt(c, 16) / 255);
  return {
    color: color.every((c) => Number.isFinite(c)) ? color : [226 / 255, 225 / 255, 220 / 255],
    strength: num("--paper-strength", 1),
    tooth: num("--ink-tooth", 0.5),
    fiber: num("--paper-fiber", 0.9),
    mottle: num("--paper-mottle", 0.55),
    speck: num("--paper-speck", 0.4),
    scale: num("--paper-scale", 1.15),
  };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log || "shader");
  }
  return shader;
}

export default function PaperSheet() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let canvas = canvasRef.current;
    if (!canvas) return undefined;
    const attribs = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    };
    let gl = canvas.getContext("webgl", attribs);
    if (!gl || gl.isContextLost()) {
      const fresh = canvas.cloneNode(false);
      canvas.replaceWith(fresh);
      canvasRef.current = fresh;
      canvas = fresh;
      gl = canvas.getContext("webgl", attribs);
    }
    if (!gl || gl.isContextLost()) return undefined;

    let program;
    try {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || "link");
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    } catch {
      return undefined;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uColor = gl.getUniformLocation(program, "u_color");
    const uStrength = gl.getUniformLocation(program, "u_strength");
    const uFiber = gl.getUniformLocation(program, "u_fiber");
    const uMottle = gl.getUniformLocation(program, "u_mottle");
    const uSpeck = gl.getUniformLocation(program, "u_speck");
    const uScale = gl.getUniformLocation(program, "u_scale");
    const uBump = gl.getUniformLocation(program, "u_bump");
    const uKeyDir = gl.getUniformLocation(program, "u_keyDir");
    const uFillDir = gl.getUniformLocation(program, "u_fillDir");
    const uKeyColor = gl.getUniformLocation(program, "u_keyColor");
    const uFillColor = gl.getUniformLocation(program, "u_fillColor");
    const uAmbColor = gl.getUniformLocation(program, "u_ambColor");
    const uKeyI = gl.getUniformLocation(program, "u_keyI");
    const uFillI = gl.getUniformLocation(program, "u_fillI");
    const uAmbI = gl.getUniformLocation(program, "u_ambI");
    const uFlash = gl.getUniformLocation(program, "u_flash");
    const uReach = gl.getUniformLocation(program, "u_reach");
    const uFollow = gl.getUniformLocation(program, "u_follow");
    const keyDir = normalize(paperLight.key.position);
    const fillDir = normalize(paperLight.fill.position);
    const homeDir = normalize(paperLight.key.position);
    let last = "";
    let pointer = null;
    let follow = 0;
    let flashX = window.innerWidth * 0.22;
    let flashY = window.innerHeight * 0.18;
    let raf = 0;

    const applyLogoThickness = () => {
      const mark = document.querySelector(".logo-mark");
      const morph = document.getElementById("logo-thickness");
      if (!mark || !morph) return;
      const value = parseFloat(getComputedStyle(mark).getPropertyValue("--logo-thickness"));
      const amount = Number.isFinite(value) ? value : 0;
      const operator = amount < 0 ? "erode" : "dilate";
      const radius = String(Math.abs(amount));
      if (morph.getAttribute("operator") === operator && morph.getAttribute("radius") === radius) return;
      morph.setAttribute("operator", operator);
      morph.setAttribute("radius", radius);
      const group = mark.querySelector("[filter]");
      if (!group) return;
      const url = group.getAttribute("filter");
      group.setAttribute("filter", "none");
      group.setAttribute("filter", url);
    };

    const paint = (force) => {
      applyLogoThickness();
      const tune = readTune();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      const key = `${width}x${height}:${tune.color.join(",")}:${tune.strength}:${tune.tooth}:${tune.fiber}:${tune.mottle}:${tune.speck}:${tune.scale}`;
      if (!force && key === last && follow === 0) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const scaleX = canvas.width / Math.max(window.innerWidth, 1);
      const scaleY = canvas.height / Math.max(window.innerHeight, 1);
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform3f(uColor, tune.color[0], tune.color[1], tune.color[2]);
      gl.uniform1f(uStrength, tune.strength);
      gl.uniform1f(uFiber, tune.fiber);
      gl.uniform1f(uMottle, tune.mottle);
      gl.uniform1f(uSpeck, tune.speck);
      gl.uniform1f(uScale, tune.scale * dpr);
      gl.uniform1f(uBump, 0.22 * tune.fiber);
      gl.uniform3f(uKeyDir, keyDir[0], keyDir[1], keyDir[2]);
      gl.uniform3f(uFillDir, fillDir[0], fillDir[1], fillDir[2]);
      gl.uniform3f(uKeyColor, paperLight.key.color[0], paperLight.key.color[1], paperLight.key.color[2]);
      gl.uniform3f(uFillColor, paperLight.fill.color[0], paperLight.fill.color[1], paperLight.fill.color[2]);
      gl.uniform3f(uAmbColor, paperLight.ambient.color[0], paperLight.ambient.color[1], paperLight.ambient.color[2]);
      gl.uniform1f(uKeyI, paperLight.key.intensity);
      gl.uniform1f(uFillI, paperLight.fill.intensity);
      gl.uniform1f(uAmbI, paperLight.ambient.intensity);
      gl.uniform3f(uFlash, flashX * scaleX, (window.innerHeight - flashY) * scaleY, Math.min(window.innerWidth, window.innerHeight) * 0.45 * dpr);
      gl.uniform1f(uReach, Math.min(width, height) * 0.48);
      gl.uniform1f(uFollow, follow);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (key === last) return;
      last = key;
      const slope = Math.min(Math.max(tune.tooth, 0), 0.85);
      document.querySelectorAll("#paper-ink feFuncR, #paper-ink feFuncG, #paper-ink feFuncB").forEach((fn) => {
        fn.setAttribute("slope", String(slope));
        fn.setAttribute("intercept", String(1 - slope));
      });
      const turbulence = document.querySelector("#paper-ink feTurbulence");
      if (turbulence) turbulence.setAttribute("baseFrequency", String(0.85 / Math.max(tune.scale, 0.25)));
    };

    const aimEmboss = () => {
      document.querySelectorAll(".stamp-emboss .emboss-key").forEach((light) => {
        const mark = light.ownerSVGElement;
        if (!mark) return;
        const box = mark.getBoundingClientRect();
        const dx = flashX - (box.left + box.width / 2);
        const dy = box.top + box.height / 2 - flashY;
        const z = Math.min(window.innerWidth, window.innerHeight) * 0.45;
        const live = normalize([dx, dy, z]);
        const mixed = normalize([
          homeDir[0] * (1 - follow) + live[0] * follow,
          homeDir[1] * (1 - follow) + live[1] * follow,
          homeDir[2] * (1 - follow) + live[2] * follow,
        ]);
        const angles = distantLight(mixed);
        const nextAz = angles.azimuth.toFixed(2);
        const nextEl = angles.elevation.toFixed(2);
        const aimChanged = light.getAttribute("azimuth") !== nextAz || light.getAttribute("elevation") !== nextEl;
        if (aimChanged) {
          light.setAttribute("azimuth", nextAz);
          light.setAttribute("elevation", nextEl);
        }
        const filter = light.closest("filter");
        const fillLight = [...filter.querySelectorAll("feDistantLight")].find((node) => node !== light);
        const relief = filter.querySelector('feComponentTransfer[result="relief"]');
        const amb = filter.querySelector('feComponentTransfer[result="amb"] feFuncR');
        if (!fillLight || !relief || !amb) return;
        const gain = parseFloat(relief.querySelector("feFuncR").getAttribute("slope")) || 0;
        const intercept = embossBodyIntercept(
          angles.elevation,
          parseFloat(light.parentElement.getAttribute("diffuseConstant")) || 0,
          parseFloat(fillLight.parentElement.getAttribute("diffuseConstant")) || 0,
          parseFloat(fillLight.getAttribute("elevation")) || 0,
          parseFloat(amb.getAttribute("intercept")) || 0,
          gain,
        ).toFixed(4);
        let balanced = false;
        relief.querySelectorAll("feFuncR, feFuncG, feFuncB").forEach((fn) => {
          if (fn.getAttribute("intercept") === intercept) return;
          fn.setAttribute("intercept", intercept);
          balanced = true;
        });
        if (!aimChanged && !balanced) return;
        const group = mark.querySelector("[filter]");
        if (!group) return;
        const url = group.getAttribute("filter");
        group.setAttribute("filter", "none");
        group.setAttribute("filter", url);
      });
    };

    const tick = () => {
      raf = 0;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const targetFollow = !reduce && pointer ? 1 : 0;
      const aim = pointer || { x: window.innerWidth * 0.22, y: window.innerHeight * 0.18 };
      follow += (targetFollow - follow) * 0.16;
      flashX += (aim.x - flashX) * 0.22;
      flashY += (aim.y - flashY) * 0.22;
      if (Math.abs(targetFollow - follow) < 0.004) follow = targetFollow;
      paint(true);
      aimEmboss();
      const settled =
        follow === targetFollow && Math.hypot(aim.x - flashX, aim.y - flashY) < 0.6;
      if (!settled) raf = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };
    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    paint(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    const observer = new ResizeObserver(() => paint(follow > 0));
    observer.observe(canvas);
    const timer = window.setInterval(() => paint(follow > 0), 400);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="paper-sheet" aria-hidden="true" />
      <svg className="paper-ink-def" aria-hidden="true">
        <filter id="paper-ink" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" seed="3" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" result="gray" />
          <feComponentTransfer in="gray" result="tooth">
            <feFuncR type="linear" slope="0.5" intercept="0.5" />
            <feFuncG type="linear" slope="0.5" intercept="0.5" />
            <feFuncB type="linear" slope="0.5" intercept="0.5" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="tooth" mode="multiply" result="ink" />
          <feComposite in="ink" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
    </>
  );
}
