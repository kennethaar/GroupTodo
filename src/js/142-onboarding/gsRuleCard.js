/* One outline rule, on the page where it applies, once that page's own job is
   done, so only one thing talks at a time. It waits for ▶ Play (P22), and
   watching it ticks it; Tab is ticked by pressing Tab. Got it closes it. */
function gsRuleCard() {
  if (!gsOn()) return null;
  const view = state.view, closed = k => PREF.get("gs.rc." + k, "") === "1";
  const jobDone = GS_JOBS.some(j => j.view === view && gsDone(j.k));
  const here = GS_RULES.filter(x => x.view === view);
  const r = here.find(x => GS_FORCE === x.k)
    || here.find(x => jobDone && GS_CARD?.dataset.rule === x.k && !closed(x.k))
    || here.find(x => jobDone && !gsDone(x.k) && !closed(x.k));
  if (!r) return null;
  if (GS_CARD?.dataset.rule === r.k) return GS_CARD;
  const close = () => {
    PREF.set("gs.rc." + r.k, "1");
    if (GS_FORCE === r.k) GS_FORCE = null;
    GS_CARD = null;
    render();
  };
  const box = el("div", {class: "olbox-outline", "aria-hidden": "true"});
  const play = el("button", {class: "btn sm", type: "button", onclick: () => {
    outlineLessonPlay(box, r.n);
    play.textContent = "▶ Play again";
    if (r.k !== "tab") gsDid(r.k);
  }}, "▶ Play");
  GS_CARD = el("div", {class: "gsrule", role: "region", "aria-label": "Lines inside lines", data: {rule: r.k}},
    el("div", {class: "gsrhead"}, el("b", {}, "Lines inside lines"),
      el("span", {class: "gsrn"}, (r.n + 1) + " of " + GS_RULES.length),
      el("button", {class: "iconbtn", type: "button", "aria-label": "Close", title: "Close", onclick: close}, "✕")),
    el("div", {class: "gsrt"}, OUTLINE_LESSON.rules[r.n]),
    box,
    r.k === "tab" ? el("div", {class: "gsrtry"}, "Try it: click a line under another and press Tab.") : null,
    el("div", {class: "gsracts"}, play, el("div", {style: "flex:1"}),
      el("button", {class: "btn sm ghost", type: "button", onclick: close}, "Got it")));
  outlineLessonPlay(box, r.n, {still: true});
  return GS_CARD;
}
