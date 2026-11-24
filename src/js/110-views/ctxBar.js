/* "I am at:" on Next (#500): the contexts something open is waiting in, one
   chip each. One tap shows only what you can do there; the same tap again
   shows all. The choice is kept on this device (next.at), so Next opens where
   you said you are. GTD's first engage filter, in one tap. */
function ctxBar(ctxs, ctx) {
  if (!ctxs.length) return null;
  const pick = k => {
    const to = ctx === k ? null : k;
    PREF.set("next.at", to || "");
    if (!to) NEXT_GUESS_OFF = hourKey();
    go("next", {ctxFilter: to});
  };
  return el("div", {class: "ctxbar", role: "group", "aria-label": "Where you are"},
    el("span", {class: "ctxbar-say"}, "I am at:"),
    ...ctxs.map(k => el("button", {class: "fchip ctxchip" + (ctx === k ? " on" : ""), "aria-pressed": String(ctx === k),
      title: ctx === k ? "Show every context" : "Only what can be done at " + contextLabel(k), onclick: () => pick(k)},
      contextLabel(k))),
    ctx && ctx !== CTX_NONE ? el("button", {class: "textbtn", onclick: () => pick(ctx)}, "Show all") : null);
}
