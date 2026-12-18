/* The small bug in the corner: one tap shows what will be sent, the user
   writes what went wrong, then sends it by email (no account needed) or on
   GitHub. The box shows the added text letter by letter as it is sent, so
   nobody has to wonder what else goes along. */
const bugReportBody = (what, extra) => trim(what) + "\n\n---\n" + extra;
function bugReport() {
  const extra = "Clicks in the last 30 seconds (x, y):\n" + clickTrailText() + "\n\nGroupToDo v" + APP_VERSION
    + "\nWindow: " + innerWidth + " x " + innerHeight + "\nBrowser: " + navigator.userAgent;
  const what = el("textarea", {class: "mst-ta", placeholder: "What went wrong? What did you expect?", "aria-label": "What went wrong"});
  const body = () => bugReportBody(what.value, extra);
  const mail = () => { location.href = "mailto:" + REPORT_MAIL + "?subject=" + encodeURIComponent("GroupToDo problem") + "&body=" + encodeURIComponent(body());
    closeModal(); notify("Your email app should open now. If it does not, write to " + REPORT_MAIL + "."); };
  const gh = () => { window.open(REPO_URL + "/issues/new?title=" + encodeURIComponent("Bug: ") + "&body=" + encodeURIComponent(body()), "_blank", "noopener"); closeModal(); };
  modal({center: true, title: "Report a problem",
    body: el("div", {class: "mst-body"}, what,
      el("details", {class: "bugtrail-d"}, el("summary", {}, "See exactly what else is sent"),
        el("p", {}, "This text is added to your message exactly as shown. It lists where you clicked and which part of the app's code ran. Your tasks, notes and anything else you typed in the app are not in it."),
        el("pre", {class: "bugtrail"}, extra)),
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
  setTimeout(() => bugTip(), 2500);
}
