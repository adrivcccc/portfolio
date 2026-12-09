/**
 * The shelf light from Fragments (shelfHardcover.js), in the same directions.
 * +x is right, +y is up, +z is toward the viewer. The key is upper left.
 * Flat paper keeps --paper; only a tilted normal gets brighter or darker.
 */
export const paperLight = {
  key: {
    color: [1, 0.968627, 0.941176],
    intensity: 3.1,
    position: [-2.4, 3.4, 2.2],
  },
  fill: {
    color: [0.952941, 0.933333, 0.901961],
    intensity: 0.55,
    position: [2.2, 0.6, 2.4],
  },
  ambient: {
    color: [1, 0.980392, 0.956863],
    intensity: 0.38,
  },
};

export function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

/** SVG feDistantLight angles. 0° azimuth is to the right, 90° is up. */
export function distantLight(position) {
  const [x, y, z] = normalize(position);
  return {
    azimuth: (Math.atan2(y, x) * 180) / Math.PI,
    elevation: (Math.asin(Math.min(1, Math.max(-1, z))) * 180) / Math.PI,
  };
}

const flatFacing = (dir) => Math.max(normalize(dir)[2], 0);

/** Scale the three lights so a flat sheet lands at mid gray in the emboss filter. */
export function embossLightScale() {
  const { key, fill, ambient } = paperLight;
  const flat =
    key.intensity * flatFacing(key.position) +
    fill.intensity * flatFacing(fill.position) +
    ambient.intensity;
  return 0.5 / flat;
}

/** Keep a flat face at mid gray when the key moves. Only the slopes should change. */
export function embossBodyIntercept(keyElevation, kdKey, kdFill, fillElevation, ambient, gain) {
  const facing = (deg) => Math.max(0, Math.sin((deg * Math.PI) / 180));
  const flat = kdKey * facing(keyElevation) + kdFill * facing(fillElevation) + ambient;
  return 0.5 - gain * flat;
}
