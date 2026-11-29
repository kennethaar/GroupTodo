/* The round: one part at a time (P22). The part is lit first, to look at,
   then its words come beside it; Next moves straight on. Esc or Close ends
   it, → and ← step. Each step finds its part again, so a redraw under it
   does not lose its place. */
let ROUND_RUN = null;
function roundPlay(id) {
  roundStop();
  const parts = roundParts(id);
  if (!parts.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ring = el("div", {id: "roundRing", "aria-hidden": "true"});
  const bub = el("div", {id: "roundBub", class: "hide", role: "dialog", "aria-label": "Show me round"});
  document.body.append(ring, bub);
  const run = ROUND_RUN = {i: 0, ring, bub, timer: 0};
  run.place = () => {
    const t = helpFind(parts[run.i][0]);
    if (!t) return;
    const r = t.getBoundingClientRect(), pad = 6;
    Object.assign(ring.style, {left: r.left - pad + "px", top: r.top - pad + "px",
      width: r.width + 2 * pad + "px", height: r.height + 2 * pad + "px"});
    const below = r.bottom + 160 < innerHeight;
    bub.style.left = Math.max(8, Math.min(innerWidth - 300, r.left)) + "px";
    bub.style.top = (below ? r.bottom + 14 : Math.max(8, r.top - 14 - bub.offsetHeight)) + "px";
  };
  run.key = e => {
    if (ROUND_RUN !== run) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); roundStop(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(run.i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(run.i - 1); }
  };
  document.addEventListener("keydown", run.key, true);
  window.addEventListener("resize", run.place);
  document.addEventListener("scroll", run.place, true);
  function step(n) {
    if (n >= parts.length) { roundStop(); return; }
    if (n < 0) return;
    run.i = n;
    helpFind(parts[n][0])?.scrollIntoView?.({block: "nearest"});
    bub.classList.add("hide");
    run.place();
    clearTimeout(run.timer);
    run.timer = setTimeout(() => {
      if (ROUND_RUN !== run) return;
      bub.replaceChildren(el("div", {class: "cnt"}, (n + 1) + " of " + parts.length),
        el("div", {class: "say"}, parts[n][1]),
        el("div", {class: "acts"},
          el("button", {class: "btn sm ghost", type: "button", onclick: roundStop}, "Close"),
          el("button", {class: "btn sm primary", type: "button", onclick: () => step(n + 1)}, n === parts.length - 1 ? "Done" : "Next")));
      bub.classList.remove("hide");
      run.place();
      bub.querySelector(".btn.primary").focus();
    }, still ? 0 : 450);
  }
  step(0);
}
function roundStop() {
  const r = ROUND_RUN;
  if (!r) return;
  ROUND_RUN = null;
  clearTimeout(r.timer);
  r.ring.remove(); r.bub.remove();
  document.removeEventListener("keydown", r.key, true);
  window.removeEventListener("resize", r.place);
  document.removeEventListener("scroll", r.place, true);
}
