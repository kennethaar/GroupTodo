/* Something Getting started asks for was just done. Doing a page's job also
   answers that page's Show me round offer: one voice at a time (P24). */
function gsDid(k) {
  if (k !== "import" && !gsOn()) return;
  if (PREF.get("gs." + k, "") === "1") return;
  PREF.set("gs." + k, "1");
  if (GS_JOBS.some(j => j.k === k)) HELP_HINT_NOW = null;
  gsLaunchDraw();
}
