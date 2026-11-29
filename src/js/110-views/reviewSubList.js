/* The step you are on: its substeps as checkboxes, the last one ticking the
   step (setReviewTick), then + Add a substep, which opens a field that stays
   for the next one until Esc or an empty Enter (#539). */
function reviewSubList(step, ticks) {
  const keep = e => e.stopPropagation();
  const list = el("ul", {class: "rsubs", onclick: keep}, ...step.subs.map((x, i) => {
    const id = "rsub-" + i, on = ticks.has(x.key);
    return el("li", {class: on ? "on" : ""},
      el("input", {type: "checkbox", id, checked: on ? "" : null, onchange: e => setReviewTick(x.key, e.target.checked)}),
      el("label", {for: id, translate: "no"}, x.text));
  }));
  const add = REVIEW_SUB_ADD === step.key
    ? el("div", {class: "rsubadd", onclick: keep},
        el("input", {type: "text", placeholder: "Another substep", "aria-label": "Add a substep to " + step.text,
          onkeydown: e => {
            if (e.key === "Escape" || (e.key === "Enter" && !trim(e.target.value))) { REVIEW_SUB_ADD = null; keepFocus(".rstep.now .rsubbtn"); render(); }
            else if (e.key === "Enter") { addReviewSub(step, e.target.value); keepFocus(".rstep.now .rsubadd input"); render(); }
            else return;
            e.preventDefault(); e.stopPropagation();
          }}))
    : el("button", {class: "textbtn rsubbtn", type: "button",
        onclick: e => { keep(e); REVIEW_SUB_ADD = step.key; keepFocus(".rstep.now .rsubadd input"); render(); }}, "+ Add a substep");
  return el("div", {}, step.subs.length ? list : null, add);
}
