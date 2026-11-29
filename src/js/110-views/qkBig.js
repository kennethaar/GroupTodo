// One of Quick's two big answers (#523 #532): N the other, T the main one.
function qkBig(key, label, small, onclick, main = false) {
  return el("button", {class: "qcbig " + (main ? "qcdo" : "qcnote"), "aria-keyshortcuts": key === "T" ? "T ArrowRight" : "N ArrowLeft", onclick},
    el("b", {}, label), small ? el("small", {translate: "no"}, small) : null, el("kbd", {}, key));
}
