/* A colour as the browser gives it back (#543): rgb(), rgba(), or color(srgb …)
   from a color-mix(). {c: "#rrggbb", a: 0–1}, or null when it does not show. */
function slideExportColor(s) {
  s = s || "";
  let m = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\)/.exec(s), rgb, a;
  if (m) { rgb = [m[1], m[2], m[3]].map(Number); a = m[4]; }
  else if ((m = /color\(srgb\s+([-\d.e]+)\s+([-\d.e]+)\s+([-\d.e]+)(?:\s*\/\s*([\d.]+%?))?\)/.exec(s))) {
    rgb = [m[1], m[2], m[3]].map(v => Math.max(0, Math.min(255, +v * 255))); a = m[4];
  } else return null;
  const alpha = a == null ? 1 : a.endsWith("%") ? parseFloat(a) / 100 : +a;
  if (alpha < 0.01) return null;
  return {c: "#" + rgb.map(v => Math.round(v).toString(16).padStart(2, "0")).join(""), a: Math.round(alpha * 100) / 100};
}
