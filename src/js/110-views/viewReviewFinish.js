/* The end of the weekly review (#508): what got done, in plain counts, the
   steps skipped a click away, when the next one is, and Mark the review
   done. It can be marked done with steps left: the review is yours. */
function viewReviewFinish() {
  const all = reviewSteps().flatMap(g => g.steps), ticks = reviewTicks();
  const done = all.filter(s => ticks.has(s.key)).length, left = all.filter(s => !ticks.has(s.key));
  const reviewed = visibleProjects("1").filter(r => {
    const d = dateIn(inS(r, () => getPage(r.path)?.props?.reviewed));
    return d && dateDiffDays(d, todayISO()) < 7;
  }).length;
  const stat = (n, say) => el("div", {}, el("b", {}, String(n)), " " + say);
  return el("div", {class: "wrap rstepview rfinish"},
    el("div", {class: "vback"}, el("button", {class: "textbtn", type: "button", onclick: () => go("review", {sub: "steps"})}, "‹ Weekly review")),
    reviewRail("finish"),
    el("div", {class: "rwhere"}, el("b", {}, "Finish")),
    el("h1", {class: "rstep-h"}, "This week"),
    el("div", {class: "rsum"}, stat(done + " of " + all.length, "steps done"), stat(reviewed, reviewed === 1 ? "project reviewed" : "projects reviewed")),
    left.length ? el("div", {class: "card"}, ...left.map(s => el("div", {class: "dash-item rskip"},
      el("span", {style: "flex:1", translate: "no", html: "Skipped: " + renderInline(s.text)}),
      el("button", {class: "fix", type: "button", onclick: () => goReviewStep(s)}, "Go back to it")))) : null,
    el("div", {class: "rfoot"},
      el("span", {class: "plain"}, "Next review: " + humanDate(shiftISO(todayISO(), CFG.reviewEveryDays))),
      el("span", {class: "rfoot-sp"}),
      el("button", {class: "textbtn", type: "button", title: "Confetti when you tick, the starfield after the review",
        onclick: () => { PREF.set("review.celebrate", {on: "quiet", quiet: "off", off: "on"}[PREF.get("review.celebrate", "on")] || "on"); render(); }},
        "Celebrations: " + {on: "on", quiet: "no sound", off: "off"}[PREF.get("review.celebrate", "on")]),
      el("button", {class: "btn primary", type: "button", onclick: markReviewDone}, "Mark the review done")));
}
