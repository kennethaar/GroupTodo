/* The deck for GroupToDo-Exporter.html (#543): each slide of the file with
   its shapes, and for each shape how see-through it is at the slide's start
   and after each click (0 = not there). The slides are laid out at 1920×1080
   in a frame no one sees, with the page's styles and the area's slides.css,
   so the file looks as the talk does. Pictures come shrunk to about twice
   their shown size (never bigger than they are) in their own format, and
   each drawing with a PNG copy beside it. `progress(i, n)` hears each slide.
   `fonts` are the files the exporter carries ({"NotoSans-Bold.ttf": bytes}):
   a deck in the computer's own font is laid out in Noto Sans, as the file
   shows it, so no line breaks where it did not. */
async function slideExportDeck(path, root = null, progress = () => {}, fonts = {}) {
  const {runs, left, broken} = slideExportRuns(path, root);
  const frame = el("iframe", {"aria-hidden": "true", tabindex: "-1",
    style: `position:fixed;left:-30000px;top:0;width:${SLIDE_EXPORT_W}px;height:${SLIDE_EXPORT_H}px;border:0;opacity:0;pointer-events:none`});
  document.body.append(frame);
  try {
    const win = frame.contentWindow, d = frame.contentDocument;
    d.open(); d.write("<!DOCTYPE html><html><head></head><body></body></html>"); d.close();
    d.head.append(...[...document.querySelectorAll("head style, head link[rel=stylesheet]")].map(n => d.importNode(n, true)));
    for (const {name, value} of document.documentElement.attributes) d.documentElement.setAttribute(name, value);
    for (const {name, value} of document.body.attributes) d.body.setAttribute(name, value);
    // Each click as it ends: nothing on its way.
    d.head.append(el("style", {}, "*,*::before,*::after{transition:none!important;animation:none!important}"));
    const own = [...(LOADED.get(V.space)?.css || new Map())].filter(([p]) => isSlidesCssPath(p)).map(([, t]) => t).join("\n");
    const deck = el("div", {id: "deck"});
    if (own) deck.append(el("style", {class: "deckcss"}, own));
    d.body.append(deck);
    let dst = win.getComputedStyle(deck);
    let first = (dst.fontFamily || "").split(",")[0].trim().replace(/^["']|["']$/g, "");
    if (SLIDE_EXPORT_OWN_FONTS.test(first) && Object.keys(fonts).length) {
      for (const [name, bytes] of Object.entries(fonts)) {
        const face = new win.FontFace("Noto Sans", bytes, {weight: /bold/i.test(name) ? "700" : "400"});
        try { await face.load(); d.fonts.add(face); } catch (e) { /* the computer's own font, then */ }
      }
      deck.style.setProperty("--slide-font", '"Noto Sans", sans-serif');
      dst = win.getComputedStyle(deck);
    }
    const out = {title: root ? slideWords(root) : pageTitle(path), w: SLIDE_EXPORT_W, h: SLIDE_EXPORT_H,
      font: SLIDE_EXPORT_OWN_FONTS.test(first) ? "Noto Sans" : first, bg: dst.backgroundColor, ink: dst.color,
      slides: [], pics: [], left, broken};
    const pics = new Map(), ids = new Map();
    for (const [i, run] of runs.entries()) {
      progress(i, runs.length);
      const slide = slideSection(run.s);
      deck.append(slide);
      resolveAssets(slide);
      await slideExportLoaded(slide);
      const states = [];
      for (let k = run.k0; k <= run.k1; k++) {
        // Laid out from scratch each click: the title glides only in the talk.
        delete slide.dataset.lay;
        slideBullets(slide, {s: run.s, k}, false);
        states.push(slideExportItems(slide, ids));
      }
      slide.remove();
      // One shape per thing that looks the same; how see-through it is at each click.
      const shapes = new Map();
      let missing = 0;
      states.forEach((list, at) => {
        missing = Math.max(missing, list.missing || 0);
        for (const it of list) {
          const {op, img, ...look} = it;
          const sig = JSON.stringify(look);
          if (!shapes.has(sig)) shapes.set(sig, {...look, img, show: states.map(() => 0)});
          shapes.get(sig).show[at] = Math.round(Math.min(1, op) * 100) / 100;
        }
      });
      const list = [];
      for (const sh of shapes.values()) {
        if (sh.t === "pic") {
          const key = sh.img.currentSrc + "|" + JSON.stringify(sh.src) + "|" + Math.round(sh.w) + "x" + Math.round(sh.h);
          if (!pics.has(key)) pics.set(key, await slideExportPic(sh.img, sh.src, sh.w, sh.h));
          const p = pics.get(key);
          if (!p) continue;
          if (!out.pics.includes(p)) out.pics.push(p);
          sh.pic = out.pics.indexOf(p);
        }
        if (sh.t === "svg") sh.png = await slideExportPng(sh.svg, sh.w, sh.h);
        delete sh.img;
        delete sh.key;
        list.push(sh);
      }
      out.slides.push({shapes: list, clicks: run.k1 - run.k0, move: run.move, hidden: run.hidden,
        notes: run.s.notes || "", missing, layout: run.s.layout, title: run.s.title});
    }
    progress(runs.length, runs.length);
    return out;
  } finally {
    frame.remove();
  }
}
