/* The rail on every screen of the weekly review (#508): its parts, a dot for
   each step, ticked when done, the one you are on lit, and the finish. A dot
   goes to its step: skipping about is free. cur: a step, "finish" or null. */
function reviewRail(cur) {
  const ticks = reviewTicks(), groups = reviewSteps();
  const key = cur && cur.key;
  let n = 0;
  return el("nav", {class: "rrail", "aria-label": "Weekly review steps"},
    ...groups.map(g => el("div", {class: "rrail-ph" + (g.steps.some(s => s.key === key) ? " on" : "")},
      el("small", {}, reviewPhaseName(g)),
      el("div", {class: "rrail-dots"}, ...g.steps.map(s => {
        const i = ++n, on = ticks.has(s.key), now = s.key === key;
        return el("button", {class: "rdot" + (on ? " done" : "") + (now ? " now" : ""), type: "button", title: s.text,
          "aria-label": "Step " + i + ": " + s.text + (on ? ", done" : ""), "aria-current": now ? "step" : null,
          onclick: () => goReviewStep(s)}, on && !now ? svgIcon(ICON_CHECK) : String(i));
      })))),
    el("div", {class: "rrail-ph" + (cur === "finish" ? " on" : "")}, el("small", {}, "Finish"),
      el("div", {class: "rrail-dots"}, el("button", {class: "rfin" + (cur === "finish" ? " now" : ""), type: "button",
        "aria-label": "Finish", title: "Finish", "aria-current": cur === "finish" ? "step" : null,
        onclick: () => goReviewStep(null)}, svgIcon(ICON_CHECK)))));
}
