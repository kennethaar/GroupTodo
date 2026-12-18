/* The small bug in the corner: one tap shows what will be sent, the user
   writes what went wrong, then sends it by email (no account needed) or on
   GitHub. The box shows the added text letter by letter as it is sent, so
   nobody has to wonder what else goes along. */
const bugReportBody = (what, extra) => trim(what) + "\n\n---\n" + extra;
/* What it takes to see the same thing again: sizes, look and how the app runs. */
function bugReportExtra() {
  const at = Date.now(), px = n => Math.round(n), main = $("#content"), yes = q => matchMedia(q).matches;
  const kept = {fs: "a folder on this device", http: "serve.py", idb: "the browser", ls: "the browser", memory: "memory only"};
  return ["Last 30 seconds (clicks as x, y):", clickTrailText(at), "",
    "Errors since the app started:", ...(ERROR_TRAIL.length ? ERROR_TRAIL.map(e => px((at - e.t) / 1000) + " s ago  " + e.k) : ["(none)"]), "",
    "GroupToDo v" + APP_VERSION + (yes("(display-mode: browser)") ? ", in a browser tab" : ", as an app"),
    "Screen in the app: " + trailView(),
    "Window: " + innerWidth + " x " + innerHeight + ", display: " + screen.width + " x " + screen.height + ", pixel ratio: " + Math.round(devicePixelRatio * 100) / 100,
    "Scrolled down: " + px(Math.max(scrollY, main ? main.scrollTop : 0)) + ", text size: " + parseFloat(getComputedStyle(document.body).fontSize) + " px",
    "Theme: " + themeSide() + ", touch: " + (yes("(pointer: coarse)") ? "yes" : "no") + ", online: " + (navigator.onLine ? "yes" : "no"),
    "Language: " + navigator.language + (PREF.get("lang", "") ? ", app translated" : ", app in English"),
    "Notes kept in: " + (kept[V.backend && V.backend.kind] || "other"),
    "Browser: " + navigator.userAgent].join("\n");
}
/* An email link holds about 1800 characters. A longer report is copied whole
   for them to paste, never cut. */
function bugReportMail(text) {
  const url = b => "mailto:" + REPORT_MAIL + "?subject=" + encodeURIComponent("GroupToDo problem") + "&body=" + encodeURIComponent(b);
  const copy = url(text).length > 1800;
  return {copy, url: copy ? url("Paste the report here (Ctrl+V).") : url(text)};
}
function bugReport() {
  const extra = bugReportExtra();
  const what = el("textarea", {class: "mst-ta", placeholder: "What went wrong? What did you expect?", "aria-label": "What went wrong"});
  const body = () => bugReportBody(what.value, extra);
  const mail = async () => {
    const m = bugReportMail(body());
    if (m.copy) {
      try { await navigator.clipboard.writeText(body()); }
      catch { notify("The report could not be copied. Select the text in the box and copy it into an email to " + REPORT_MAIL + ".", "warn"); return; }
    }
    location.href = m.url; closeModal();
    notify(m.copy ? "The report is copied. Paste it into the email that opens, or into one to " + REPORT_MAIL + "."
      : "Your email app should open now. If it does not, write to " + REPORT_MAIL + ".");
  };
  const gh = () => { window.open(REPO_URL + "/issues/new?title=" + encodeURIComponent("Bug: ") + "&body=" + encodeURIComponent(body()), "_blank", "noopener"); closeModal(); };
  modal({center: true, title: "Report a problem",
    body: el("div", {class: "mst-body"}, what,
      el("details", {class: "bugtrail-d"}, el("summary", {}, "See exactly what else is sent"),
        el("p", {}, "This text is added to your message exactly as shown. It lists where you clicked, which parts of the app ran, and your window and browser. It does not include your tasks, notes or anything else you typed in the app."),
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
