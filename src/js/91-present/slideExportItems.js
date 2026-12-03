/* One slide as it stands now, read for Impress (#543): every coloured box,
   every block of words, every drawing and picture, in the order they are
   painted, with where it is (px on the 1920×1080 slide) and how see-through.
   `ids` names each element the same way at every click, so the same thing
   is known again on the next click. Nothing on the slide is changed. */
function slideExportItems(slide, ids) {
  const win = slide.ownerDocument.defaultView, items = [];
  const base = slide.getBoundingClientRect();
  const cs = (n, p) => win.getComputedStyle(n, p || null);
  const idOf = n => { if (!ids.has(n)) ids.set(n, ids.size + 1); return ids.get(n); };
  const rnd = v => Math.round(v * 10) / 10;
  const box = r => ({x: rnd(r.left - base.left), y: rnd(r.top - base.top), w: rnd(r.width), h: rnd(r.height)});
  const cut = (r, c) => {
    const x = Math.max(r.x, c.x), y = Math.max(r.y, c.y);
    const w = Math.min(r.x + r.w, c.x + c.w) - x, h = Math.min(r.y + r.h, c.y + c.h) - y;
    return w > 0.5 && h > 0.5 ? {x: rnd(x), y: rnd(y), w: rnd(w), h: rnd(h)} : null;
  };
  const color = slideExportColor;
  const font = st => {
    const first = (st.fontFamily || "").split(",")[0].trim().replace(/^["']|["']$/g, "");
    return SLIDE_EXPORT_OWN_FONTS.test(first) ? "" : first;
  };
  const inline = st => st.display === "inline" || st.display === "contents";
  const part = n => n.closest?.("[data-bid]")?.dataset.bid || "";
  // A length in a clip-path: px, %, or calc() of them, as Chrome gives it back.
  const len = (s, ref) => {
    s = s.trim();
    if (s.startsWith("calc(")) {
      let t = 0, sign = 1;
      for (const tok of s.slice(5, -1).split(/\s+/)) {
        if (tok === "+") sign = 1; else if (tok === "-") sign = -1;
        else t += sign * len(tok, ref);
      }
      return t;
    }
    return s.endsWith("%") ? parseFloat(s) / 100 * ref : parseFloat(s) || 0;
  };
  const poly = (st, r) => {
    const m = /^polygon\((.*)\)$/.exec(st.clipPath || "");
    if (!m) return null;
    return m[1].split(/,(?![^(]*\))/).map(pt => {
      const [a, b] = pt.trim().split(/\s+(?![^(]*\))/);
      return [rnd(len(a, r.w)), rnd(len(b, r.h))];
    });
  };
  // The fill, border and corners of a box, if it shows any.
  const paint = (st, r, op, clip, n, pseudo) => {
    let fill = color(st.backgroundColor);
    const g = /linear-gradient\((.*)\)/.exec(st.backgroundImage || "");
    let grad = null;
    /* A gradient: its first and last colour, see-through as they are, and
       where along the box it runs (a shade over a map, #488). Straight across
       or down, the solid ends become boxes of their own, as the page shows. */
    if (g) {
      const bits = g[1].split(/,(?![^(]*\))/).map(x => x.trim());
      const dir = {"to right": 90, "to left": 270, "to bottom": 180, "to top": 0}[bits[0]] ?? (/^(-?[\d.]+)deg$/.exec(bits[0]) || [])[1];
      const stops = bits.slice(dir == null ? 0 : 1).map(b => {
        const m = /^((?:rgba?|color)\([^)]*\))\s*([\d.]+%)?/.exec(b);
        if (!m) return null;
        const raw = /color\(srgb\s+([-\d.e]+)\s+([-\d.e]+)\s+([-\d.e]+)/.exec(m[1]) || /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(m[1]);
        const c = color(m[1]);
        // A see-through stop keeps the colour it names, so the fade goes to nothing, not to black.
        const hex = raw ? "#" + [raw[1], raw[2], raw[3]].map(v => Math.round(/color/.test(m[1]) ? +v * 255 : +v).toString(16).padStart(2, "0")).join("") : "#000000";
        return {c: c ? c.c : hex, a: c ? c.a : 0, at: m[2] ? parseFloat(m[2]) / 100 : null};
      }).filter(Boolean);
      if (stops.length >= 2) {
        const a = stops[0], b = stops.at(-1);
        grad = {a: {c: a.c, a: a.a}, b: {c: b.c, a: b.a}, deg: dir == null ? 180 : +dir, p0: a.at ?? 0, p1: b.at ?? 1};
      } else if (stops.length === 1 && stops[0].a && !fill) fill = {c: stops[0].c, a: stops[0].a};
    }
    if (grad && !fill && [0, 90, 180, 270].includes(((grad.deg % 360) + 360) % 360) && (grad.p0 > 0.001 || grad.p1 < 0.999)) {
      const d = ((grad.deg % 360) + 360) % 360, across = d === 90 || d === 270, back = d === 270 || d === 0;
      const len = across ? r.w : r.h;
      const piece = (f0, f1, look) => {
        if (f1 - f0 < 0.001) return;
        const [s0, s1] = back ? [1 - f1, 1 - f0] : [f0, f1];
        const pr = across ? {x: r.x + s0 * len, y: r.y, w: (s1 - s0) * len, h: r.h} : {x: r.x, y: r.y + s0 * len, w: r.w, h: (s1 - s0) * len};
        const pc = cut(pr, clip);
        if (pc) items.push({t: "rect", key: idOf(n) + (pseudo || "") + "g" + f0, part: part(n), ...pc, fill: null, grad: null, r: 0, poly: null, line: null, ...look, op});
      };
      if (grad.a.a) piece(0, grad.p0, {fill: grad.a});
      piece(grad.p0, grad.p1, {grad: {...grad, p0: 0, p1: 1}});
      if (grad.b.a) piece(grad.p1, 1, {fill: grad.b});
      grad = null;
      if (!(parseFloat(st.borderTopWidth) || parseFloat(st.borderLeftWidth))) return;
    }
    const sides = ["Top", "Right", "Bottom", "Left"].map(k => ({w: parseFloat(st["border" + k + "Width"]) || 0,
      c: st["border" + k + "Style"] === "none" ? null : color(st["border" + k + "Color"]), dash: st["border" + k + "Style"]}));
    const same = sides.every(s => s.w === sides[0].w && s.c?.c === sides[0].c?.c && s.dash === sides[0].dash);
    const shape = poly(st, r);
    const rad = (() => {
      const v = st.borderTopLeftRadius || "0";
      return v.endsWith("%") ? parseFloat(v) / 100 * Math.min(r.w, r.h) : parseFloat(v) || 0;
    })();
    const c = cut(r, clip);
    if (!c) return;
    const key = idOf(n) + (pseudo || "");
    if (fill || grad || (same && sides[0].w && sides[0].c))
      items.push({t: rad >= Math.min(r.w, r.h) / 2 - 0.5 && Math.abs(r.w - r.h) < 1 ? "ellipse" : "rect", key, part: part(n), ...c,
        fill, grad, r: rnd(Math.min(rad, Math.min(r.w, r.h) / 2)), poly: shape,
        line: same && sides[0].w && sides[0].c ? {...sides[0].c, w: sides[0].w, dash: sides[0].dash} : null, op});
    if (!same) sides.forEach((s, i) => {
      if (!s.w || !s.c) return;
      const half = s.w / 2;
      const [x1, y1, x2, y2] = [[r.x, r.y + half, r.x + r.w, r.y + half], [r.x + r.w - half, r.y, r.x + r.w - half, r.y + r.h],
        [r.x, r.y + r.h - half, r.x + r.w, r.y + r.h - half], [r.x + half, r.y, r.x + half, r.y + r.h]][i];
      items.push({t: "line", key: key + "b" + i, part: part(n), x1: rnd(x1), y1: rnd(y1), x2: rnd(x2), y2: rnd(y2), ...s.c, w: s.w, dash: s.dash, op});
    });
  };
  // The words of one block, as runs with their own look; <br> starts a new line.
  // `inl`: n is a mark inside the words (bold, a highlight), whose background is the words' own.
  const runs = (n, out, deco, op, inl = false) => {
    const st = cs(n);
    const d = new Set([...deco, ...(st.textDecorationLine || "").split(" ").filter(x => x && x !== "none")]);
    const look = s => {
      const c = color(s.color) || {c: "#000000", a: 1};
      return {b: (+s.fontWeight || 400) >= 600, i: s.fontStyle !== "normal", u: d.has("underline"), st: d.has("line-through"),
        c: c.c, ca: rnd(c.a * op * 100) / 100, px: rnd(parseFloat(s.fontSize)), f: font(s), bg: inl ? color(s.backgroundColor)?.c || null : null,
        up: s.textTransform === "uppercase"};
    };
    const pseudoText = p => {
      const ps = cs(n, p), m = /^"(.*)"$/.exec(ps.content || "");
      return m && ps.display !== "none" && ps.position !== "absolute" && ps.position !== "fixed" && m[1] ? {s: m[1], ...look(ps)} : null;
    };
    const before = pseudoText("::before");
    if (before) out.push(before);
    for (const k of n.childNodes) {
      if (k.nodeType === 3) { if (k.data) out.push({s: k.data, ...look(st), node: k}); continue; }
      if (k.nodeType !== 1) continue;
      if (k.tagName === "BR") { out.push({br: true}); continue; }
      const ks = cs(k);
      if (ks.display === "none") continue;
      if (inline(ks) && !/^(IMG|SVG|svg|VIDEO|IFRAME|CANVAS)$/.test(k.tagName)) runs(k, out, d, op * (+ks.opacity || 1), true);
    }
    const after = pseudoText("::after");
    if (after) out.push(after);
    return out;
  };
  const hasWords = n => [...n.childNodes].some(k => k.nodeType === 3 ? /\S/.test(k.data)
    : k.nodeType === 1 && k.tagName !== "BR" && inline(cs(k)) && hasWords(k))
    || ["::before", "::after"].some(p => { const ps = cs(n, p); return /^".+"$/.test(ps.content || "") && ps.position !== "absolute"; });
  const words = (n, st, r, op, clip) => {
    const list = runs(n, [], new Set(), 1);
    // Spaces as the page shows them: runs of them are one, none at the ends.
    const pre = /^pre/.test(st.whiteSpace);
    if (!pre) for (const x of list) if (x.s) x.s = x.s.replace(/[ \t\n\r\f]+/g, " ");
    const real = list.filter(x => x.s);
    if (!pre && real.length) { real[0].s = real[0].s.replace(/^ /, ""); real.at(-1).s = real.at(-1).s.replace(/ $/, ""); }
    // Where the words stand: the rectangles of their lines.
    const rects = [];
    for (const x of list) if (x.node) {
      const rg = n.ownerDocument.createRange();
      rg.selectNodeContents(x.node);
      for (const q of rg.getClientRects()) if (q.width > 0) rects.push(q);
    }
    for (const x of list) delete x.node;
    const paras = [[]];
    for (const x of list) { if (x.br) paras.push([]); else if (x.s) { if (x.up) x.s = x.s.toUpperCase(); delete x.up; paras.at(-1).push(x); } }
    if (!paras.some(p => p.length)) return;
    const fs = parseFloat(st.fontSize) || 16;
    let L = rects.length ? Math.min(...rects.map(q => q.left)) : r.left, R = rects.length ? Math.max(...rects.map(q => q.right)) : r.right;
    const T = rects.length ? Math.min(...rects.map(q => q.top)) : r.top, B = rects.length ? Math.max(...rects.map(q => q.bottom)) : r.bottom;
    const lh = st.lineHeight === "normal" ? (rects[0]?.height || fs * 1.2) : parseFloat(st.lineHeight);
    const pl = parseFloat(st.paddingLeft) + parseFloat(st.borderLeftWidth), pr = parseFloat(st.paddingRight) + parseFloat(st.borderRightWidth);
    const cl = r.left + pl, cr = r.right - pr;
    const align = /center/.test(st.textAlign) ? "center" : /right|end/.test(st.textAlign) ? "end" : "start";
    const flex = /flex|grid/.test(st.display);
    // Room for a font a little wider than this browser's: the box grows, never the words' place.
    const tw = R - L, room = Math.max(tw * 1.12, flex ? tw : cr - cl);
    if (align === "center") { const m = (L + R) / 2; L = m - room / 2; R = m + room / 2; }
    else if (align === "end") { L = R - room; }
    else { L = flex ? L : Math.min(L, cl); R = L + room; }
    const top = T - Math.max(0, (lh - (rects[0]?.height || lh)) / 2);
    let list2 = null;
    // A list's bullet or number, in its own column to the left of the words.
    if (st.display === "list-item" && st.listStyleType !== "none") {
      const ul = n.parentElement, ind = ul ? parseFloat(cs(ul).paddingLeft) || fs : fs;
      const ms = cs(n, "::marker"), num = /decimal/.test(st.listStyleType);
      const at = num ? [...ul.children].filter(k => cs(k).display === "list-item").indexOf(n) + (ul.start || 1) : 0;
      const ch = num ? at + "." : {disc: "•", circle: "◦", square: "▪"}[st.listStyleType] || "•";
      list2 = {ch, ind: rnd(ind), c: color(ms.color)?.c || color(st.color)?.c, px: rnd(parseFloat(ms.fontSize) || fs)};
      L -= ind;
    }
    const vert = /vertical/.test(st.writingMode);
    const frame = {x: rnd(L - base.left), y: rnd(top - base.top), w: rnd(R - L), h: rnd(Math.max(B - top, lh))};
    if (!cut(frame, clip)) return;
    items.push({t: "text", key: idOf(n), part: part(n), ...frame, align, lh: rnd(lh), list: list2,
      rot: vert ? (/rotate\(180deg\)|matrix\(-1/.test(st.transform) ? 90 : 270) : 0,
      paras: paras.filter(p => p.length).map(p => p.map(({s, ...look}) => ({s, ...look}))), op});
  };
  // A drawing (#433, #482): one picture for what is always there, one for each part that lights.
  const svg = (n, r, op, clip) => {
    const parts = [...n.querySelectorAll("[data-bid], .part")].filter(p => !p.parentElement.closest("[data-bid], .part") || !n.contains(p.parentElement.closest("[data-bid], .part")));
    const layers = [{only: null, op}, ...parts.map(p => {
      let o = 1;
      for (let a = p; a && a !== n; a = a.parentElement) o *= +cs(a).opacity;
      return {only: p, op: op * o};
    })];
    const rect = box(r);
    if (!cut(rect, clip)) return;
    for (const L of layers) {
      if (L.op < 0.01) continue;
      const text = slideExportSvg(n, L.only, parts, rect, cs, font);
      if (!text) continue;
      items.push({t: "svg", key: idOf(n) + (L.only ? "p" + idOf(L.only) : ""), part: L.only ? part(L.only) : part(n), ...rect, svg: text, op: rnd(L.op * 100) / 100});
    }
  };
  const pic = (n, st, r, op, clip) => {
    if (!n.complete || !n.naturalWidth) { items.missing = (items.missing || 0) + 1; return; }
    const nw = n.naturalWidth, nh = n.naturalHeight;
    let shown = box(r), src = {x: 0, y: 0, w: nw, h: nh};
    const fit = st.objectFit;
    const [px, py] = (st.objectPosition || "50% 50%").split(" ").map(v => v.endsWith("%") ? parseFloat(v) / 100 : 0.5);
    if (fit === "cover") {
      const k = Math.max(shown.w / nw, shown.h / nh), sw = shown.w / k, sh = shown.h / k;
      src = {x: (nw - sw) * px, y: (nh - sh) * py, w: sw, h: sh};
    } else if (fit === "contain" || fit === "scale-down") {
      let k = Math.min(shown.w / nw, shown.h / nh);
      if (fit === "scale-down") k = Math.min(1, k);
      const w = nw * k, h = nh * k;
      shown = {x: shown.x + (shown.w - w) * px, y: shown.y + (shown.h - h) * py, w, h};
    }
    const c = cut(shown, clip);
    if (!c) return;
    // What the slide's edge or a box cuts off, cut off the picture too.
    const kx = src.w / shown.w, ky = src.h / shown.h;
    src = {x: src.x + (c.x - shown.x) * kx, y: src.y + (c.y - shown.y) * ky, w: c.w * kx, h: c.h * ky};
    items.push({t: "pic", key: idOf(n), part: part(n), ...c, img: n, src: Object.fromEntries(Object.entries(src).map(([k, v]) => [k, rnd(v)])),
      radius: rnd(parseFloat(st.borderTopLeftRadius) || 0), op});
  };
  const walk = (n, op, clip) => {
    const st = cs(n);
    if (st.display === "none") return;
    op *= +st.opacity;
    if (op < 0.01) return;
    const r = n.getBoundingClientRect(), shown = st.visibility !== "hidden";
    if (n.tagName === "svg" || n instanceof win.SVGSVGElement) { if (shown) svg(n, r, op, clip); return; }
    if (n.tagName === "IMG") { if (shown) pic(n, st, r, op, clip); return; }
    if (/^(VIDEO|IFRAME|CANVAS|SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName)) return;
    if (st.display !== "contents" && !inline(st) && shown) paint(st, box(r), op, clip, n);
    // A ::before or ::after placed on its own: a line (a timeline's), a shade over a picture, or a mark.
    for (const p of ["::before", "::after"]) {
      const ps = cs(n, p);
      if (ps.content === "none" || ps.display === "none" || !/absolute|fixed/.test(ps.position)) continue;
      const pr = n.getBoundingClientRect(), bl = parseFloat(st.borderLeftWidth) || 0, bt = parseFloat(st.borderTopWidth) || 0;
      let x = parseFloat(ps.left), y = parseFloat(ps.top), w = parseFloat(ps.width), h = parseFloat(ps.height);
      if (!isFinite(x) || !isFinite(y)) continue;
      if (!isFinite(w)) w = pr.width - bl - (parseFloat(st.borderRightWidth) || 0) - x - (parseFloat(ps.right) || 0);
      else if (ps.boxSizing !== "border-box") w += ["Left", "Right"].reduce((t, k) => t + (parseFloat(ps["padding" + k]) || 0) + (parseFloat(ps["border" + k + "Width"]) || 0), 0);
      if (!isFinite(h)) h = pr.height - bt - (parseFloat(st.borderBottomWidth) || 0) - y - (parseFloat(ps.bottom) || 0);
      else if (ps.boxSizing !== "border-box") h += ["Top", "Bottom"].reduce((t, k) => t + (parseFloat(ps["padding" + k]) || 0) + (parseFloat(ps["border" + k + "Width"]) || 0), 0);
      const pop = op * (+ps.opacity), m = /^"(.+)"$/.exec(ps.content);
      if (pop < 0.01) continue;
      const pb = {left: pr.left + bl + x, top: pr.top + bt + y, width: w, height: h, right: pr.left + bl + x + w, bottom: pr.top + bt + y + h};
      if (m) {
        const c = color(ps.color) || {c: "#000000", a: 1}, px = parseFloat(ps.fontSize);
        items.push({t: "text", key: idOf(n) + p, part: part(n), ...box({...pb, width: Math.max(w, px * m[1].length * 0.8)}), align: "start",
          lh: rnd(parseFloat(ps.lineHeight) || px * 1.2), list: null, rot: 0,
          paras: [[{s: m[1], b: (+ps.fontWeight || 400) >= 600, i: false, u: false, st: false, c: c.c, ca: c.a, px: rnd(px), f: font(ps), bg: null}]], op: pop});
      } else paint(ps, box(pb), pop, clip, n, p);
    }
    if (shown && !inline(st) && hasWords(n)) words(n, st, r, op, clip);
    let inner = clip;
    if (st.overflow !== "visible" && st.display !== "contents") inner = cut(box(r), clip) || {x: 0, y: 0, w: 0, h: 0};
    for (const k of n.children) walk(k, op, inner);
  };
  const st0 = cs(slide);
  walk(slide, 1 / (+st0.opacity || 1), {x: 0, y: 0, w: rnd(base.width), h: rnd(base.height)});
  return items;
}
