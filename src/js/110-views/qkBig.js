// One of Quick's two big answers (#523 #532): key is its letter from QK_KEYS
// (#541), → for the main one, ← for the other.
function qkBig(key, label, small, onclick, main = false) {
  return el("button", {class: "qcbig " + (main ? "qcdo" : "qcnote"), "aria-keyshortcuts": key + (main ? " ArrowRight" : " ArrowLeft"), onclick},
    el("b", {}, label), small ? el("small", {translate: "no"}, small) : null, el("kbd", {}, key));
}
