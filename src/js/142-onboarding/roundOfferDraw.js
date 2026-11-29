/* First visit to a page, on this device: "Show me round? (N parts)" under its
   title, with what the page is for (the help topic's hint). Shown once: Not
   now, the round, doing the page's job or leaving the page ends it. It waits
   while anything else talks: a dialog, the help, a rule card, a round. */
function roundOfferDraw() {
  const c = $("#content");
  if (!c) return;
  const id = helpTopicHere(), t = id && HELP[id];
  const old = c.querySelector(".roundask");
  const quiet = !helpHintsOn() || !PREF.get("onboarded") || helpOpen() || ROUND_RUN ||
    document.querySelector("#modalRoot .modal") || c.querySelector(".gsrule");
  const parts = t && t.hint ? roundParts(id) : [];
  if (!quiet && parts.length && PREF.get("help.seen." + id, "") !== "1") { PREF.set("help.seen." + id, "1"); HELP_HINT_NOW = id; }
  if (HELP_HINT_NOW !== id || quiet || !parts.length) {
    if (old) old.remove();
    if (HELP_HINT_NOW !== id) HELP_HINT_NOW = null;
    return;
  }
  if (old) return;
  const done = () => { HELP_HINT_NOW = null; roundOfferDraw(); };
  const n = parts.length;
  gsUnderTitle(c, el("div", {class: "roundask", role: "note"},
    el("span", {class: "roundsay"}, t.hint),
    el("span", {class: "roundacts"},
      el("button", {class: "btn sm ghost", type: "button", onclick: done}, "Not now"),
      el("button", {class: "btn sm primary", type: "button", onclick: () => { done(); roundPlay(id); }},
        "Show me round (" + n + (n === 1 ? " part)" : " parts)")))));
}
