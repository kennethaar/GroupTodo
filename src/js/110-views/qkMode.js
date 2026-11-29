/* All answers | Quick for a review step, remembered in pref (#532), as
   Clarify's clMode. */
function qkMode(pref, aria, then = null) {
  const quick = !!PREF.get(pref, "");
  const pick = on => { PREF.set(pref, on ? "1" : ""); CL.editing = null; if (then) then(on); else render(); };
  return el("div", {class: "vseg clmode", role: "group", "aria-label": aria},
    el("button", {"aria-pressed": String(!quick), onclick: () => pick(false)}, "All answers"),
    el("button", {"aria-pressed": String(quick), onclick: () => pick(true)}, "Simple"));
}
