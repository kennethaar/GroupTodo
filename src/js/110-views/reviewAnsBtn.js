// An answer on a review card, its key beside it: "On hold H" (#508).
function reviewAnsBtn(label, key, act, cls) {
  return el("button", {class: cls || "btn", type: "button", "aria-keyshortcuts": key === "Enter" ? null : key, onclick: act},
    label, " ", el("kbd", {}, key));
}
