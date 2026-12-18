/* Review mockup (#345): the real app with Today / New. Not part of the app. */
(() => {
  let V_ = "new", WHAT = "plan";
  const seed = () => {
    const P = (p, props, blocks = []) => putPage(p, {props, blocks});
    for (const n of ["Ingrid Solberg", "Tobias Brandt", "Maren Lie"]) P(join(DIRS.people, n + ".md"), {title: n});
    P(join(DIRS.orgs, "Fjordlys AS.md"), {title: "Fjordlys AS"});
    const path = join(DIRS.active, "New lighting in the workshop.md");
    V.pages.set(path, parsePage(["title:: New lighting in the workshop", "outcome:: Bright, quiet light over every bench", "",
      "- WAIT Ask [[p/Ingrid Solberg]] if the LUMEX lamps fit the rails", "- TODO Agree the delivery with Fjordlys",
      "  Ingrid wants them at Verkstedveien 14, 0580 Oslo. Offer: https://shop.fjordlys.no/offer/8841", "  Tobias Brandt, tobias@fjordlys.no, +47 912 34 567",
      "  The ORBITA lamps are the quiet ones", "  ```folded", "  The whole email thread", "  ```", "  - Measure the rails", "  - Ask Maren Lie about the colour of the light", ""].join("\n")));
    clearMemo(); return path;
  };
  const path = seed();
  const open = async () => {
    for (let i = 0; i < 5 && $("#modalRoot").firstChild; i++) closeModal();
    PLAN_DRAFT = {key: "", answer: ""}; AI_HIDE_KEYS = new Map();
    openPage(path); await new Promise(r => setTimeout(r, 60));
    const bl = getPage(path).blocks, src = planSourceOfLines(path, [bl[1]]); src.project = null;
    const A = V_ === "today" ? OLD : {openPlanWithAI, openSlidesWithAI, openAskAI};
    if (V_ === "today") { src.folded = 0; src.text = OLD.planSourceOfLines(path, [bl[1]]).text; }
    if (WHAT === "plan") A.openPlanWithAI(src);
    else if (WHAT === "slides") await A.openSlidesWithAI(src, bl[1].id);
    else A.openAskAI("Ingrid Solberg", [{space: V.space, path, block: bl[0]}]);
    draw();
  };
  const bar = document.createElement("div");
  const NOTE = {today: "Plan and Slides send every name and folded notes.", new: "Names are placeholders. Paste an answer with them to see them come back."};
  const btn = (t, on, go) => { const b = document.createElement("button"); b.textContent = t; b.onclick = go;
    b.style.cssText = "border:0;border-radius:8px;padding:8px 11px;font:600 13px system-ui;cursor:pointer;background:" + (on ? "#ffd54a;color:#222" : "#444;color:#fff"); return b; };
  function draw() {
    bar.replaceChildren();
    const r1 = document.createElement("div"), r2 = document.createElement("div"), n = document.createElement("div");
    for (const r of [r1, r2]) r.style.cssText = "display:flex;gap:6px;flex-wrap:wrap";
    for (const k of ["today", "new"]) r1.append(btn(k === "today" ? "Today" : "New", V_ === k, () => { V_ = k; open(); }));
    for (const [k, t] of [["plan", "Plan"], ["slides", "Slides"], ["ask", "Let AI write it"]]) r2.append(btn(t, WHAT === k, () => { WHAT = k; open(); }));
    r2.append(btn("▶ What's new", false, () => { while ($("#modalRoot").firstChild) closeModal(); newsShowOne("1.283.0#345"); }));
    n.textContent = NOTE[V_]; n.style.cssText = "font:13px system-ui;color:#fff";
    bar.append(r1, n, r2);
  }
  window.mock = (v, w) => { V_ = v; WHAT = w; return open(); };
  bar.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99990;background:#222e;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:7px;max-width:calc(100vw - 110px)";
  document.body.append(bar);
  draw(); open();
})();
