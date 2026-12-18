/* #576 Imports are new: say so before they paste, and give one plain way
   to tell us when a list comes in wrong. The link opens a GitHub issue with
   the version filled in (issueUrl); it never carries their tasks. */
function importBeta(subject, check = "If something looks wrong,") {
  return el("p", {class: "mst-beta"},
    el("b", {}, "Beta:"), " this is new. " + check + " ",
    el("a", {href: "mailto:" + REPORT_MAIL + "?subject=" + encodeURIComponent(subject)}, "email us"),
    " (or ", el("a", {href: issueUrl("todo"), target: "_blank", rel: "noopener"}, "report it on GitHub"), ").");
}
