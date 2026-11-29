/* All answers | Simple for a review step, remembered in pref (#532). Simple
   is where a step starts (v1.238.0): a stored "" is somebody who pressed All
   answers, so that stays theirs. Somebody who was on All answers only because
   it came first is told once, beside the switch, where it went (simpleDefault). */
function qkMode(pref, aria, then = null) {
  const quick = simpleOn(pref), note = PREF.get("simple.note." + pref, "") === "1";
  const pick = on => { PREF.set(pref, on ? "1" : ""); PREF.set("simple.note." + pref, ""); CL.editing = null; if (then) then(on); else render(); };
  const seg = el("div", {class: "vseg clmode", role: "group", "aria-label": aria},
    el("button", {"aria-pressed": String(!quick), onclick: () => pick(false)}, "All answers"),
    el("button", {"aria-pressed": String(quick), onclick: () => pick(true)}, "Simple"));
  if (!note) return seg;
  const f = document.createDocumentFragment();
  f.append(seg, el("div", {class: "simplenote", role: "note"},
    el("span", {}, "This step starts in Simple now: one question at a time. To see every answer at once, press All answers."),
    el("button", {class: "btn sm ghost", type: "button", "aria-label": "Got it", title: "Got it",
      onclick: () => { PREF.set("simple.note." + pref, ""); render(); }}, "✕")));
  return f;
}
