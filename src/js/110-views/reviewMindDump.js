/* Empty your head, on its step's own screen (#508): one field, Enter puts
   the line under Mind dump on today's Journal and keeps the field for the
   next. What is written so far is listed under it; prompts for a blank
   head are folded away. */
function reviewMindDump(step) {
  const dump = mindDumpHead(false), lines = dump ? dump.head.children : [];
  const field = el("input", {type: "text", "aria-label": "One thing on your mind", placeholder: "Type, then Enter for the next…",
    onkeydown: e => {
      if (e.key !== "Enter" || e.isComposing || !trim(field.value)) return;
      e.preventDefault();
      addMindDumpLine(field.value);
      keepFocus(".rdump input");
      render();
    }});
  setTimeout(() => { if (field.isConnected && (document.activeElement === document.body || !document.activeElement)) field.focus(); }, 0);
  return el("div", {class: "rdump"}, field,
    lines.length ? el("div", {class: "card"}, ...lines.map(b => el("div", {class: "dash-item rdump-line", translate: "no", html: renderInline(b.title || "")}))) : null,
    lines.length ? el("p", {class: "rstrip-also rdump-where"}, "In today's Journal under ",
      el("button", {class: "textbtn", type: "button", onclick: () => goReviewDoor(step, "today")}, MIND_DUMP)) : null,
    el("details", {class: "rdump-think"}, el("summary", {}, "Stuck? Think of…"),
      el("div", {class: "rdump-chips"}, ...MIND_DUMP_THINK.map(t => el("span", {class: "chip"}, t)))));
}
