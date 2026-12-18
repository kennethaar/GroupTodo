function openPlanWithAI(src) {
  if (src && src.folded && !trim(src.text)) { notify("Nothing to plan: folded notes and text pasted under a line are not sent. Copy its text onto a line first.", "warn"); return; }
  if (!src || !trim(src.text)) { notify("Nothing to plan: the line is empty.", "warn"); return; }
  const key = [src.space, src.path, ...src.ids].join("\u0000");
  const projPref = "plan.projects:" + (src.space || "");
  const sendProjects = el("input", {type: "checkbox"});
  sendProjects.checked = PREF.get(projPref, "1") === "1";
  const sent = el("div", {class: "hint"}), looked = el("div", {class: "hint"}), detected = el("div", {class: "hint aisays"});
  const answer = el("textarea", {rows: 9, placeholder: "Paste the AI's answer here", "aria-label": "The AI's answer"});
  const plans = () => { const parsed = parsePlanAnswer(answer.value); return (parsed.plans || [parsed]).filter(p => p.actions.length); };
  const count = () => {
    const got = plans(), acts = got.reduce((n, p) => n + p.actions.length, 0);
    detected.textContent = !got.length ? "" : got.length + (got.length === 1 ? " project" : " projects") +
      " and " + acts + (acts === 1 ? " next action" : " next actions") + " detected.";
  };
  if (PLAN_DRAFT.key === key) answer.value = PLAN_DRAFT.answer;

  const back = el("select", {"aria-label": "How far back", style: "width:auto"});
  for (const [v, n] of PLAN_BACK) {
    const o = el("option", {value: v}, n);
    if (v === planBackOf(src.space)) o.selected = true;
    back.append(o);
  }
  const make = real => inSpace(src.space, () => {
    const found = src.project ? {list: [], open: 0, old: 0} : planProjectCandidates(src.text, back.value);
    const cands = sendProjects.checked ? found.list : [];
    // One line only when names of other projects go along; the rest is in the fold.
    sent.textContent = cands.length ? "Also sends " + cands.length + (cands.length === 1 ? " project name: " : " project names: ") + cands.map(c => c.title).join(", ") : "";
    looked.textContent = "Looked at " + found.open + " active or waiting projects and " + found.old + " someday or completed ones. " +
      (found.list.length ? "" : "None looks like this one.");
    return planPromptFor(src, cands, real);
  });
  const dlg = aiDialog({
    title: "Plan it with an AI", space: src.space, make, folded: src.folded, reopen: () => openPlanWithAI(src),
    editPrompt: () => openPlanTemplate(src), answer, notes: [sent], under: [detected],
    folds: src.project ? [] : [el("details", {class: "aifold"}, el("summary", {}, "Projects it may already be"),
      el("label", {class: "aiplain"}, sendProjects, "Send the names of projects it may already be"),
      el("div", {class: "aibar"}, el("span", {class: "hint"}, "Also look at someday and completed ones from"), back), looked)],
    cta: () => src.project && plans().length < 2 ? "Add" : "Create",
    use: () => {
      if (!applyPlanAnswer(src, answer.value)) return;
      PLAN_DRAFT = {key: "", answer: ""};
      closeModal();
    },
  });
  answer.addEventListener("input", () => { PLAN_DRAFT = {key, answer: answer.value}; count(); });
  count();
  back.addEventListener("change", () => { PREF.set("plan.back:" + (src.space || ""), back.value); dlg.refill(); });
  sendProjects.addEventListener("change", () => { PREF.set(projPref, sendProjects.checked ? "1" : "0"); dlg.refill(); });
}
