/* A drawing on a slide as an SVG file of its own (#543): the page's styles
   written onto each shape, since the file has no stylesheet. With `only`,
   just that part (with what holds it); without, everything but the parts,
   which come as pictures of their own so each can light on its click.
   null when nothing is left to draw. */
function slideExportSvg(svg, only, parts, rect, cs, font) {
  const PROPS = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray",
    "stroke-linecap", "stroke-linejoin", "opacity", "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline", "visibility"];
  const copy = svg.cloneNode(true);
  /* A stroke that keeps its width however the drawing is stretched (a chart's
     line): Impress stretches it, so it is drawn thinner by as much. */
  const vb = svg.viewBox?.baseVal, sx = vb && vb.width ? rect.w / vb.width : 1, sy = vb && vb.height ? rect.h / vb.height : 1;
  const stretch = svg.getAttribute("preserveAspectRatio") === "none" ? Math.sqrt(sx * sy) : Math.min(sx, sy);
  const a = [svg, ...svg.querySelectorAll("*")], b = [copy, ...copy.querySelectorAll("*")];
  const keep = new Set(), gone = [];
  if (only) for (let x = only; x && x !== svg.parentNode; x = x.parentNode) keep.add(x);
  a.forEach((n, i) => {
    const c = b[i], st = cs(n);
    if (st.display === "none") { gone.push(c); return; }
    const fixed = st.vectorEffect === "non-scaling-stroke" || n.getAttribute("vector-effect") === "non-scaling-stroke";
    let style = PROPS.map(p => {
      let v = st.getPropertyValue(p);
      // The part's own see-through is the click's, not the drawing's.
      if (p === "opacity" && keep.has(n)) v = "1";
      if (p === "stroke-width" && fixed && stretch) v = (parseFloat(v) || 1) / stretch + "px";
      // A file's SVG knows rgb() only: a color-mix() comes as rgb() and its see-through.
      if ((p === "fill" || p === "stroke") && /color\(/.test(v)) {
        const c = slideExportColor(v);
        if (!c) return `${p}:none`;
        return `${p}:${c.c};${p}-opacity:${c.a * (parseFloat(st.getPropertyValue(p + "-opacity")) || 1)}`;
      }
      if ((p === "fill-opacity" || p === "stroke-opacity") && /color\(/.test(st.getPropertyValue(p.split("-")[0]))) return "";
      return v ? `${p}:${v}` : "";
    }).filter(Boolean).join(";");
    if (n.tagName === "text" || n.tagName === "tspan") {
      const f = font(st);
      style += `;font-family:${f ? `'${f}'` : "'Noto Sans'"},sans-serif`;
    }
    c.setAttribute("style", style);
    c.removeAttribute("class");
    c.removeAttribute("vector-effect");
    if (n.tagName === "defs" || n.closest("defs")) return;
    const inPart = parts.some(p => p === n || p.contains(n));
    if (only ? !(keep.has(n) || only.contains(n)) : inPart && parts.includes(n)) gone.push(c);
  });
  for (const c of gone) c.remove();
  if (!copy.querySelector("path,line,polyline,polygon,rect,circle,ellipse,text,image,use")) return null;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", rect.w);
  copy.setAttribute("height", rect.h);
  if (!copy.getAttribute("viewBox")) copy.setAttribute("viewBox", `0 0 ${rect.w} ${rect.h}`);
  return new XMLSerializer().serializeToString(copy);
}
