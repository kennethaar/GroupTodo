/* Coming from Microsoft To Do? (#498) Three steps, one main button and Back
   on each (P17): bring your lists (paste, or CSV files from Outlook Tasks,
   where To Do lists also appear), say what each becomes, keep them safe. You
   land on Today with your lists in the sidebar. */
function openTodoImport() {
  const S = {step: 0, lists: [], how: {}, completed: false, important: true};
  const total = () => S.lists.reduce((n, l) => n + l.tasks.filter(t => S.completed || !t.done).length, 0);
  const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const onDisk = () => V.backend && (V.backend.kind === "fs" || V.backend.kind === "http");
  const land = () => {
    const res = todoImport(S.lists.map(l => ({list: l, as: S.how[l.name] || "list"})), {completed: S.completed, important: S.important});
    closeModal();
    go("today", {todayDay: null});
    notify("Brought in " + plural(res.tasks, "task") + " in " + plural(res.lists, "list") + ". Your To Do is unchanged.", "info");
  };
  const foot = (back, main) => el("div", {class: "tdfoot"}, back, main);
  const draw = () => {
    closeModal();
    let title, body;
    if (S.step === 0) {
      title = "Coming from Microsoft To Do?";
      const file = el("input", {type: "file", accept: ".csv,text/csv", multiple: true, hidden: true, onchange: async e => {
        S.lists = [];
        for (const f of e.target.files) S.lists.push(...todoParseCsv(await f.text(), f.name.replace(/\.csv$/i, "")));
        if (S.lists.some(l => l.tasks.length)) { S.step = 2; draw(); } else notify("No tasks found in that file.", "warn");
      }});
      body = el("div", {class: "tdimport"},
        el("p", {}, "Bring your lists along. Nothing changes in To Do."),
        pickRow("1", "Paste a list", "Copy the tasks from a To Do list and paste them here", () => { S.step = 1; draw(); }),
        pickRow("2", "Choose a CSV file", "Exported from Outlook Tasks, where To Do lists also appear", () => file.click()),
        file,
        foot(el("button", {class: "textbtn", onclick: () => closeModal()}, "Not now"), null));
    } else if (S.step === 1) {
      title = "Paste a list";
      const name = el("input", {type: "text", class: "tdname", placeholder: "List name", value: "My list", "aria-label": "List name"});
      const area = el("textarea", {class: "tdpaste", rows: 10, "aria-label": "Your tasks",
        placeholder: "One task per line. Indent a line to make it a step.\nA line ending in : starts a new list."});
      body = el("div", {class: "tdimport"}, name, area,
        foot(el("button", {class: "btn ghost", onclick: () => { S.step = 0; draw(); }}, "◂ Back"),
          el("button", {class: "btn primary", onclick: () => {
            S.lists = todoParsePaste(area.value, trim(name.value) || "My list");
            if (!S.lists.length) { notify("Paste a task or two first.", "warn"); return; }
            S.step = 2; draw();
          }}, "Next")));
      requestAnimationFrame(() => area.focus());
    } else if (S.step === 2) {
      title = "Here is what we found";
      const done = S.lists.reduce((n, l) => n + l.tasks.filter(t => t.done).length, 0);
      const steps = S.lists.reduce((n, l) => n + l.tasks.reduce((m, t) => m + t.steps.length, 0), 0);
      const imp = S.lists.reduce((n, l) => n + l.tasks.filter(t => t.important).length, 0);
      const main = el("button", {class: "btn primary"}, "Bring in " + plural(total(), "task"));
      const sel = (label, value, opts, set) => fselect(label, value, opts, v => { set(v); main.textContent = "Bring in " + plural(total(), "task"); });
      body = el("div", {class: "tdimport"},
        el("p", {}, "Say what each list becomes. You can change it later."),
        el("table", {class: "tdmap"},
          ...S.lists.map(l => el("tr", {}, el("td", {}, l.name), el("td", {}, plural(l.tasks.length, "task")),
            el("td", {}, sel(l.name + " becomes", S.how[l.name] || "list",
              [["list", "A list"], ["project", "A project"], ["area", "A responsibility"]], v => { S.how[l.name] = v; })))),
          steps ? el("tr", {}, el("td", {}, "Steps"), el("td", {}, String(steps)), el("td", {}, "sub-tasks")) : null,
          imp ? el("tr", {}, el("td", {}, "Important ★"), el("td", {}, String(imp)),
            el("td", {}, sel("Important becomes", "keep", [["keep", "#important"], ["drop", "Leave out"]], v => { S.important = v === "keep"; }))) : null,
          done ? el("tr", {}, el("td", {}, "Completed"), el("td", {}, String(done)),
            el("td", {}, sel("Completed tasks", "drop", [["drop", "Leave out"], ["keep", "Bring as done"]], v => { S.completed = v === "keep"; }))) : null),
        foot(el("button", {class: "btn ghost", onclick: () => { S.step = 0; draw(); }}, "◂ Back"), main));
      main.onclick = () => { if (onDisk()) land(); else { S.step = 3; draw(); } };
    } else {
      title = "Keep them safe?";
      body = el("div", {class: "tdimport"},
        el("p", {}, "Your tasks live in this browser for now. Pick a folder (OneDrive, Dropbox…) to have them on every device. You can do this later."),
        pickRow("1", "Choose a folder", "Plain files you own", () => { land(); openSpaceStorageSetup(); }),
        foot(el("button", {class: "btn ghost", onclick: () => { S.step = 2; draw(); }}, "◂ Back"),
          el("button", {class: "btn primary", onclick: () => land()}, "Later – show my lists")));
    }
    modal({title, hint: S.step < 3 ? "Step " + (S.step === 0 ? 1 : S.step === 1 ? 1 : 2) + " of 3" : "Step 3 of 3", center: true, body});
  };
  draw();
}
