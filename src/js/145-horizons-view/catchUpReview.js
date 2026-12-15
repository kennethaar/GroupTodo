/* The catch-up's changes (#516), one list by kind (#516 follow-up): first the
   answers to what you wait for, each on Still waiting until you pick Got it or
   Wrong message (which asks, optionally, what to leave out next time); Got
   it offers the next action the answer brings. Then work done, new dates,
   new waiting-fors, notes, and last every new line (next action, to-do,
   project, a project's progress) with a tick only: Apply puts them on today's
   page and starts a mini review of them. A change to what you have starts on
   the likely choice, so Apply needs no click; a project left with no next
   action says so. Apply counts only what is chosen: an answer left on Still
   waiting is saved on its task, but changes nothing. Back returns to the
   prompt and answer, which are kept with the choices. */
function catchUpReview(rows) {
  const day = iso => new Date(iso + "T12:00:00").toLocaleDateString(appLocale(), {weekday: "short", day: "numeric", month: "short"});
  const isNew = r => ["project", "todo", "next"].includes(r.kind) || (r.kind === "note" && !r.block);
  const chosen = r => r.kind === "reply" ? r.choice !== "still" : r.choice !== "skip";
  const proj = r => r.proj && getPage(r.proj) ? pageTitle(r.proj) : "";
  const newWords = r => ({
    next: () => r.text + (r.ctx ? " @" + r.ctx : ""),
    todo: () => r.text + (r.ctx ? " @" + r.ctx : "") + (r.date ? " · " + day(r.date) : ""),
    note: () => r.text,
    project: () => "Project: " + r.text + (r.outcome ? " — " + r.outcome : "") + (r.next ? " · first: " + r.next : ""),
  })[r.kind]();
  const apply = el("button", {class: "btn primary", onclick: () => {
    closeModal();
    CATCHUP_DRAFT = {space: V.space, answer: "", refs: null};
    catchUpDraft(null);
    applyCatchUp(rows);
  }});
  const list = el("div", {class: "cu cu-list"});
  let seq = 0;
  const tick = (r, label) => {
    const box = el("input", {type: "checkbox", class: "cu-take", "aria-label": label});
    box.checked = chosen(r);
    box.addEventListener("change", () => { r.choice = box.checked ? (isNew(r) ? "take" : "keep") : "skip"; draw(); });
    return box;
  };
  const pick = (r, label, options) => {
    const s = el("select", {class: "cu-do", "aria-label": label}, ...options.map(([v, n]) => el("option", {value: v}, n)));
    s.value = r.choice;
    s.addEventListener("change", () => { r.choice = s.value; draw(); });
    return s;
  };
  // A project is stuck when what is settled or done leaves it with nothing open that moves it on.
  const shuts = r => r.block && r.proj && ((r.kind === "done" && chosen(r)) || (r.kind === "reply" && r.choice === "got"));
  const stuck = r => {
    if (!shuts(r)) return false;
    const closing = rows.filter(x => x.proj === r.proj && shuts(x));
    if (closing[closing.length - 1] !== r) return false;
    const shut = new Set(closing.map(x => x.block));
    const adding = rows.some(x => x.proj === r.proj && chosen(x) && (["next", "wait"].includes(x.kind) || (x.kind === "reply" && x.nextOn)));
    return !adding && !projectActions({space: V.space, path: r.proj}).some(a => OPEN_STATES[a.state] && !shut.has(a.block));
  };
  const row = (r, control, words, ...under) => {
    // A tick's words are its label, so the whole line takes the tap.
    const id = control && control.type === "checkbox" ? (control.id = "cu-r" + (++seq)) : null;
    const main = el("div", {class: "cu-main"}, id ? el("label", {for: id, class: "cu-words"}, words) : el("div", {}, words),
      ...under.filter(Boolean).map(u => typeof u === "string" ? el("div", {class: "hint"}, u) : u));
    const n = el("div", {class: "cu-row" + (chosen(r) || r.kind === "reply" ? "" : " off")}, control, main,
      // Where the AI found it, to check before you choose.
      r.url ? el("a", {href: r.url, target: "_blank", rel: "noopener noreferrer"}, "↗ " + catchUpLinkKind(r.url)) : null);
    if (stuck(r)) {
      const add = el("input", {class: "cu-add", placeholder: "Next action", "aria-label": "Next action for " + proj(r), style: "display:none"});
      add.addEventListener("keydown", e => {
        if (e.key !== "Enter" || !trim(add.value)) return;
        e.preventDefault();
        rows.push({kind: "next", proj: r.proj, path: r.proj, block: null, text: trim(add.value), ctx: "", url: null, choice: "take"});
        draw();
      });
      const btn = el("button", {class: "textbtn", type: "button", onclick: () => { btn.remove(); add.style.display = ""; add.focus(); }}, "+ Add next action");
      main.append(el("div", {class: "cu-stuck"}, el("span", {}, "⚠ No next action left"), btn, add));
    }
    return n;
  };
  const answerRow = (r, i) => {
    const seg = el("div", {class: "cu-seg", role: "radiogroup", "aria-label": "What to do with the answer"},
      ...CATCHUP_CHOICES.reply.map(([v, n]) => {
        const b = el("input", {type: "radio", name: "cu-reply-" + i, value: v});
        b.checked = r.choice === v;
        b.addEventListener("change", () => {
          r.choice = v;
          r.nextOn = v === "got" && !!r.next;
          draw();
          list.querySelector("input[name=\"cu-reply-" + i + "\"]:checked")?.focus();
        });
        return el("label", {class: r.choice === v ? "on" : ""}, b, n);
      }));
    let why = null;
    if (r.choice === "wrong") {
      const w = el("input", {class: "cu-why", placeholder: "Such as: newsletters from a supplier", "aria-label": "Leave out next time"});
      w.value = r.why || "";
      w.addEventListener("input", () => {
        r.why = w.value;
        const d = catchUpDraft();
        if (d.answer && d.choices) catchUpDraft({answer: d.answer, choices: rows.map(x => ({choice: x.choice, nextOn: !!x.nextOn, why: x.why || ""}))});
      });
      why = el("label", {class: "cu-field"}, "Leave out next time (optional)", w);
    }
    let next = null;
    if (r.next && r.choice === "got") {
      const b = el("input", {type: "checkbox", class: "cu-next", "aria-label": "Next: " + r.next});
      b.checked = r.nextOn;
      b.addEventListener("change", () => { r.nextOn = b.checked; draw(); });
      next = el("label", {class: "cu-nextline"}, b, "Next: " + r.next);
    }
    return row(r, null, r.text,
      el("div", {class: "cu-said"}, el("b", {}, r.who), ", " + day(r.day) + ": " + r.said + (r.part ? " (part of it)" : "")),
      proj(r), seg, why, next);
  };
  const draw = () => {
    const sec = (title, l, f, note) => l.length ? [el("div", {class: "cu-group"},
      el("h3", {}, title + " (" + l.length + ")", note ? el("span", {class: "hint"}, " " + note) : null), ...l.map(f))] : [];
    const of = (...k) => rows.filter(r => k.includes(r.kind) && !isNew(r));
    const fresh = rows.filter(isNew);
    const freshSec = sec("New lines", fresh, r => row(r, tick(r, "Take “" + r.text + "”"), newWords(r),
      r.kind !== "project" && proj(r) ? "→ " + proj(r) : null), "go on today's page; you sort them next");
    // New lines: one tick for all of them.
    if (freshSec.length) freshSec[0].querySelector("h3").append(el("label", {class: "cu-allbox"},
      Object.assign(el("input", {type: "checkbox", class: "cu-all", "aria-label": "Take all new lines"}), {
        checked: fresh.every(chosen), onchange: e => { for (const r of fresh) r.choice = e.target.checked ? "take" : "skip"; draw(); }}),
      "All " + fresh.length));
    list.replaceChildren(
      ...sec("Answers you were waiting for", rows.filter(r => r.kind === "reply"), answerRow, "stay waiting until you press Got it"),
      ...sec("Done", of("done", "did"), r => row(r, tick(r, "Done: " + r.text), r.text,
        [day(r.day), proj(r) || "No project"].join(" · "))),
      ...sec("New dates", of("due"), r => row(r, pick(r, "What the date is", [["deadline", "Due"], ["start", "Starts"], ["skip", "Skip"]]),
        plainTitle(r.block.title) + ": " + day(r.date), proj(r))),
      ...sec("Waiting for", of("wait"), r => row(r, tick(r, "Waiting for " + r.who),
        r.block ? plainTitle(r.block.title) + " — " + r.who : r.who + ": " + r.text,
        [r.date ? "by " + day(r.date) : "", proj(r)].filter(Boolean).join(" · "))),
      ...sec("Notes", of("note"), r => row(r, tick(r, "Note: " + r.text), "“" + r.text + "”", plainTitle(r.block.title))),
      ...freshSec);
    const d = catchUpDraft();
    if (d.answer) catchUpDraft({answer: d.answer, choices: rows.map(r => ({choice: r.choice, nextOn: !!r.nextOn, why: r.why || ""}))});
    // What you chose, counted: changes, and new lines apart, as they are not done with yet.
    const f = rows.filter(r => isNew(r) && chosen(r)).length + rows.filter(r => r.kind === "reply" && r.choice === "got" && r.nextOn).length;
    const n = rows.filter(r => !isNew(r) && chosen(r)).length;
    const waiting = rows.some(r => r.kind === "reply");
    apply.textContent = f ? (n ? "Apply " + n + ", sort " + f + " new ›" : "Sort " + f + " new ›")
      : n ? (n === 1 ? "Apply 1 change" : "Apply " + n + " changes") : waiting ? "Save the answers" : "Apply";
    apply.disabled = !f && !n && !waiting;
  };
  draw();
  modal({
    center: true, title: "Catch up with an AI",
    body: list,
    foot: [
      el("button", {class: "btn ghost", onclick: openCatchUp}, "◂ Back"),
      el("div", {style: "flex:1"}),
      el("button", {class: "btn ghost", onclick: closeModal}, "Cancel"),
      apply,
    ],
  });
}
