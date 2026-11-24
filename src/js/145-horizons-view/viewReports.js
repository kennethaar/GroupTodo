/* Reports (#510): what was done, where the time went, and what is planned,
   as one reading of Projects with three tabs -- Done (the report), Time (the
   hours) and Plan (the timeline). It opens with the answer in one sentence,
   then the chart and the list. tab: "done", "time" or "plan". */
function viewReports(tab) {
  const c = el("div", {class: "reports"});
  c.append(el("div", {class: "vseg rtabs", role: "group", "aria-label": "Report"},
    ...REPORT_TABS.map(([k, label]) => el("button", {"aria-pressed": String(tab === k),
      onclick: () => { PREF.set("projects.reportTab", k); go("projects", {sub: "reports"}); }}, label))));
  c.append(el("p", {class: "sumline"}, reportSentence()));
  c.append(tab === "time" ? viewHours() : tab === "plan" ? viewGantt() : viewReport());
  return c;
}
