/* Once per device, at start: Simple became where the review steps start
   (v1.238.0). Somebody who had been here before and never pressed either
   button was on All answers because it came first, so each of their steps
   says once, beside the switch, that it moved and where All answers is.
   A new device just starts in Simple and is told nothing. */
function simpleDefault() {
  if (PREF.get("simple.default")) return;
  PREF.set("simple.default", "1");
  if (!PREF.get("onboarded")) return;
  for (const p of SIMPLE_PREFS) if (PREF.get(p) === null) PREF.set("simple.note." + p, "1");
}
