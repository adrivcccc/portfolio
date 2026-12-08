"use client";

import { useEffect, useRef } from "react";
import { normalize, paperLight } from "./paperLight";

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
  gl_FragColor = vec4(clamp(albedo * ratio, 0.0, 1.0), 1.0);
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
    const keyDir = normalize(paperLight.key.position);
    const fillDir = normalize(paperLight.fill.position);
    let last = "";

    const draw = () => {
      const tune = readTune();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      const key = `${width}x${height}:${tune.color.join(",")}:${tune.strength}:${tune.tooth}:${tune.fiber}:${tune.mottle}:${tune.speck}:${tune.scale}`;
      if (key === last) return;
      last = key;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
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
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const slope = Math.min(Math.max(tune.tooth, 0), 0.85);
      document.querySelectorAll("#paper-ink feFuncR, #paper-ink feFuncG, #paper-ink feFuncB").forEach((fn) => {
        fn.setAttribute("slope", String(slope));
        fn.setAttribute("intercept", String(1 - slope));
      });
      const turbulence = document.querySelector("#paper-ink feTurbulence");
      if (turbulence) turbulence.setAttribute("baseFrequency", String(0.85 / Math.max(tune.scale, 0.25)));
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    const timer = window.setInterval(draw, 400);

    return () => {
      window.clearInterval(timer);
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
