/* The small bug in the corner: one tap shows what will be sent, the user
   writes what went wrong, then sends it by email (no account needed) or on
   GitHub. The clicks are shown in plain words before anything leaves; the
   report itself carries the exact kinds so the steps can be followed. */
function bugReport() {
  const at = Date.now(), trail = clickTrailText(at), about = "GroupToDo v" + APP_VERSION + " · " + navigator.userAgent;
  const what = el("textarea", {class: "mst-ta", placeholder: "What went wrong? What did you expect?", "aria-label": "What went wrong"});
  const body = () => trim(what.value) + "\n\n---\nRecent clicks (button types only, no text):\n" + trail + "\n\n" + about;
  const mail = () => { location.href = "mailto:" + REPORT_MAIL + "?subject=" + encodeURIComponent("GroupToDo problem") + "&body=" + encodeURIComponent(body());
    closeModal(); notify("Your email app should open now. If it does not, write to " + REPORT_MAIL + "."); };
  const gh = () => { window.open(REPO_URL + "/issues/new?title=" + encodeURIComponent("Bug: ") + "&body=" + encodeURIComponent(body()), "_blank", "noopener"); closeModal(); };
  modal({center: true, title: "Report a problem",
    body: el("div", {class: "mst-body"}, what,
      el("details", {class: "bugtrail-d"}, el("summary", {}, "What else is sent"),
        el("p", {}, "We add this so we can follow your steps. It shows which kinds of things you clicked in the last 30 seconds, not what your tasks say."),
        el("pre", {class: "bugtrail"}, clickTrailWords(at) + "\n\n" + about)),
      el("p", {class: "bugtrail-h"}, "No email app? Write to ", el("b", {}, REPORT_MAIL), ".")),
    foot: [el("button", {class: "btn ghost", onclick: gh}, "Use GitHub instead (needs an account)"), el("div", {style: "flex:1"}),
      el("button", {class: "btn ghost", onclick: () => closeModal()}, "Cancel"),
      el("button", {class: "btn primary", onclick: mail}, "Send by email")]});
  setTimeout(() => what.focus(), 30);
}
function bugButton() {
  if ($("#bugBtn")) return;
  clickTrailOn();
  document.body.append(el("button", {id: "bugBtn", title: "Report a problem", "aria-label": "Report a problem", onclick: bugReport}, svgIcon(ICON_LADYBUG)));
  // It sits above the floating timer, however tall that is just now.
  const tf = $("#timerFloat");
  if (tf) new ResizeObserver(() => { const h = tf.offsetHeight; document.body.style.setProperty("--timer-h", (h ? h + 12 : 0) + "px"); }).observe(tf);
  setTimeout(() => bugTip(), 2500);
}
