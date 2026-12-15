/* #503 The Projects list: one line each (projectLine). Arrows move between
   projects and Enter opens one; a letter goes to Find, so typing a name
   finds it (P6: letters search, arrows move). On a project every plain
   letter goes to Find, also g or v: chords still work from anywhere else. */
function projectList(rows) {
  return el("div", {class: "card plist", onkeydown: e => {
    if (!e.target.classList?.contains("pname")) return;
    const names = [...e.currentTarget.closest("#content, body").querySelectorAll(".plist .pname")];
    const i = names.indexOf(e.target);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const to = names[i + (e.key === "ArrowDown" ? 1 : -1)];
      if (to) { e.preventDefault(); e.stopPropagation(); to.focus(); }
      return;
    }
    if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const box = document.querySelector("#content .projbar .searchbox input");
      if (!box) return;
      e.preventDefault(); e.stopPropagation();
      box.focus();
      box.value += e.key;
      box.dispatchEvent(new Event("input", {bubbles: true}));
    }
  }}, ...rows.map(projectLine));
}
