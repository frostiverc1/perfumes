// "oklch(94.5% 0.010 76)" to sRGB 0..1, or null if unreadable. Done in maths because
// canvas readback returns black in some browsers (unsupported syntax, privacy protection).
export function oklchToRgb(value) {
  const m = /^\s*oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/.exec(value);
  if (!m) return null;
  const L = m[2] ? m[1] / 100 : Number(m[1]);
  const h = (m[4] * Math.PI) / 180;
  const a = m[3] * Math.cos(h), b = m[3] * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mid = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * mid + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mid - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mid + 1.7076147010 * s,
  ].map((v) => Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)));
}
