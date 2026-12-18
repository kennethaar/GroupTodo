/* Once per device, a tip points at the bug button: a few seconds after the
   app settles, or straight after an import, when a problem is likeliest.
   Got it, ✕ or the bug itself puts it away for good. It waits while a
   window or another hint is up, so only one thing talks at a time. */
function bugTip(now = false) {
  if (PREF.get("tip.bug", "") === "1" || $("#bugTip") || !$("#bugBtn")) return;
  const busy = () => $("#modalRoot .modal") || HELP_HINT_NOW || GS_CARD?.isConnected;
  if (busy()) { setTimeout(() => bugTip(now), 4000); return; }
  const done = () => { PREF.set("tip.bug", "1"); $("#bugTip")?.remove(); $("#bugBtn")?.classList.remove("pulse"); };
  const tip = el("div", {id: "bugTip", role: "status"},
    el("button", {class: "x", "aria-label": "Close", onclick: done}, "✕"),
    el("strong", {}, "Something wrong? Tell us here"),
    el("p", {}, "Tap the small bug in the corner. Say what happened and send it by email. Your tasks stay private."),
    el("button", {class: "btn primary sm", onclick: done}, "Got it"));
  document.body.append(tip);
  const b = $("#bugBtn");
  b.classList.add("pulse"); setTimeout(() => b.classList.remove("pulse"), 10000);
  b.addEventListener("click", done, {once: true});
}
