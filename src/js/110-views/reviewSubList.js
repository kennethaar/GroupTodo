/* The step you are on: its substeps as checkboxes, the last one ticking the
   step (setReviewTick), then + Add a substep, which opens a field that stays
   for the next one until Esc or an empty Enter (#539). A substep's own lines,
   such as one per chat app, are checkboxes under it, with n of m on its row;
   the + on its row adds one there. */
function reviewSubList(step, ticks) {
  const keep = e => e.stopPropagation();
  const field = (sub, ph, label, back) => el("div", {class: "rsubadd", onclick: keep},
    el("input", {type: "text", placeholder: ph, "aria-label": label,
      onkeydown: e => {
        if (e.key === "Escape" || (e.key === "Enter" && !trim(e.target.value))) { REVIEW_SUB_ADD = null; keepFocus(back); render(); }
        else if (e.key === "Enter") {
          const text = trim(e.target.value);
          // A new line is not done yet, so its substep is not either.
          if (addReviewSub(step, text, sub) && sub) setReviewTick(sub.key + " › " + text.toLowerCase(), false);
          keepFocus(".rsubadd input"); render();
        }
        else return;
        e.preventDefault(); e.stopPropagation();
      }}));
  const box = (x, id) => [el("input", {type: "checkbox", id, checked: ticks.has(x.key) ? "" : null, onchange: e => setReviewTick(x.key, e.target.checked)}),
    el("label", {for: id, translate: "no"}, x.text)];
  const list = el("ul", {class: "rsubs", onclick: keep}, ...step.subs.map((x, i) => {
    const id = "rsub-" + i, plus = "Add a line under " + x.text;
    const kids = x.kids.map((k, j) => el("li", {class: ticks.has(k.key) ? "on" : ""}, ...box(k, id + "-" + j)));
    if (REVIEW_SUB_ADD === x.key) kids.push(el("li", {}, field(x, "Another one under " + x.text, plus, ".rsubplus[data-k=\"" + i + "\"]")));
    return el("li", {class: "rsubrow" + (ticks.has(x.key) ? " on" : "")},
      el("div", {class: "rsubline"}, ...box(x, id),
        x.kids.length ? el("span", {class: "plain rsubn"}, x.kids.filter(k => ticks.has(k.key)).length + " of " + x.kids.length) : null,
        el("button", {class: "textbtn rsubplus", type: "button", "data-k": String(i), "aria-label": plus, title: plus,
          onclick: e => { keep(e); REVIEW_SUB_ADD = x.key; keepFocus(".rsubadd input"); render(); }}, "+")),
      kids.length ? el("ul", {class: "rsubs rsubkids"}, ...kids) : null);
  }));
  const add = REVIEW_SUB_ADD === step.key
    ? field(null, "Another substep", "Add a substep to " + step.text, ".rsubbtn")
    : el("button", {class: "textbtn rsubbtn", type: "button",
        onclick: e => { keep(e); REVIEW_SUB_ADD = step.key; keepFocus(".rsubadd input"); render(); }}, "+ Add a substep");
  return el("div", {}, step.subs.length ? list : null, add);
}
