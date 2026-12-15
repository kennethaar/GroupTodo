function showTaskDetail(path, block, space) {
  state.selected = block.id;
  const a = {
    path, block, state: block.state, title: block.title,
    context: blockContext(block), due: dueDate(block),
    age: blockAge(block), added: addedDate(block),
  };
  /* #502 Task details in the shape Microsoft To Do users know: the title with
     its tick, one row each for Add to Today, Remind me, Due and Repeat,
     where it belongs, Steps, Notes and files. What a GTD user reaches for less
     -- state, who has it, priority, chat -- waits under More, and whatever is
     set there shows as one quiet line under the title. No help text: every
     row says what it does. */

  /* The title is edited the way a Journal line is: names and @context read as
     words until it takes focus, then it is the text as written (P12, #317). */
  const titleInput = el("div", {class: "titlebox", contenteditable: "true", spellcheck: "true",
    role: "textbox", "aria-label": "Title", translate: "no", html: lineHtml(block)});
  // A click on a name edits the title here; following it would close the panel.
  keepClickCaret(titleInput, () => block.title);
  titleInput.addEventListener("focus", () => {
    if (titleInput.classList.contains("raw")) return;
    titleInput.classList.add("raw"); titleInput.textContent = block.title;
  });
  titleInput.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.isComposing && !(SUGGEST && SUGGEST.host === titleInput)) { e.preventDefault(); titleInput.blur(); }
  });
  // A fact about the title, on the title: gone once it starts with a verb.
  const verbNudge = el("button", {class: "achip want", style: "margin-top:4px",
    onclick: () => { closeModal(); openVerbPicker(path, block); }}, "Add a verb…");
  const syncVerbNudge = () => { verbNudge.style.display = startsWithVerb(block.title) ? "none" : ""; };
  const notes = el("textarea", {placeholder: "Notes"}); notes.value = (block.body || []).join("\n");
  /* The same names, @ and [[ as the line itself. The chosen key takes one; Escape
     closes the list, not the panel. */
  for (const t of [titleInput, notes]) {
    attachSuggest(t);
    t.addEventListener("keydown", e => { if (suggestKey(e)) e.stopPropagation(); });
  }
  const timeOf = key => timeIn(String(blockProp(block, key) || "").replace(/\[\[[^\]]*\]\]/g, " ")) || "";
  const drop = key => { for (const k of Object.keys(block.props)) if (k.toLowerCase() === key) delete block.props[k]; };
  const commit = (dueWas) => {
    touch(path); noteTodoTouched(); render(); syncPanel();
    if (dueWas !== undefined && dueDate(block) !== dueWas) warnDueConflict(path, block);
  };

  /* No ☆ (#502): in To Do it gathers tasks in Important; here priority only
     nudges the order in Next, so it waits under More with its own control.
     What Add to Today replaced is kept on this device, keyed to the task, so
     pressing again puts it back even after the panel was closed (P7). */
  const undoKey = k => k + ".undo." + block.id;
  // The tick, as on every row: done in one press, every state on a hold.
  const tickHost = el("span", {class: "tdtick"});
  const renderTick = () => tickHost.replaceChildren(holdable(el("button", {class: "tick", data: {state: block.state || ""},
    "aria-label": block.state === "DONE" ? "Not done" : "Done"}, ...tickParts(block.state, block)),
    () => { inSpace(space, () => tapTaskState(path, block)); syncPanel(); }, () => lineStateMenu(path, block, space, false)));
  // "Starts tomorrow", not "Starts Tomorrow".
  const dayWord = d => { const w = humanDate(d); return /^(Today|Tomorrow|Yesterday)$/.test(w) ? w.toLowerCase() : w; };

  /* ---------- the date rows ---------- */
  const schedDay = () => dateIn(blockProp(block, "SCHEDULED"));
  const isHold = () => block.state === "HOLD";
  const holdDay = () => holdValue(blockProp(block, "hold"));
  const onToday = () => !isHold() && schedDay() === todayISO();
  const startWord = () => block.state === "WAIT" ? "Follow up" : "Starts";
  const remindOn = () => !!(schedDay() && timeOf("SCHEDULED") && trim(blockProp(block, "remind") || "") !== "none");
  let picking = null;                         // which row's picker is open
  /* Add to Today starts it today. Pressing again puts back what it had: its own
     start date, or -- when the press took it off hold -- the hold. */
  const todayKey = undoKey("today");
  const pressToday = () => {
    const today = todayISO(), dueWas = dueDate(block);
    if (isHold()) {
      PREF.set(todayKey, JSON.stringify({hold: blockProp(block, "hold") || HOLD_OPEN, sched: blockProp(block, "SCHEDULED") || null}));
      setBlockState(path, block, "TODO");
      drop("hold");
      setBlockProp(block, "SCHEDULED", whenValue(today, timeOf("SCHEDULED")));
    } else if (onToday()) {
      let u = null; try { u = JSON.parse(PREF.get(todayKey) || "null"); } catch (e) { u = null; }
      PREF.set(todayKey, "");
      drop("scheduled");
      if (u && u.sched) setBlockProp(block, "SCHEDULED", u.sched);
      if (u && u.hold) { setBlockState(path, block, "HOLD"); setBlockProp(block, "hold", u.hold); }
    } else {
      PREF.set(todayKey, JSON.stringify({sched: blockProp(block, "SCHEDULED") || null}));
      setBlockProp(block, "SCHEDULED", whenValue(today, timeOf("SCHEDULED")));
    }
    commit(dueWas);
  };
  const remindSel = () => {
    const sel = el("select", {"aria-label": "Reminder", onchange: () => {
      if (sel.value) setBlockProp(block, "remind", sel.value); else drop("remind");
      commit();
    }});
    const usual = (remindUsual() ? leadWords(remindUsual()) + " before" : "At the time") + " (usual)";
    for (const [v, label] of [["", usual], ["0", "At the time"], ["5m", "5 min before"],
                              ["10m", "10 min before"], ["15m", "15 min before"], ["30m", "30 min before"],
                              ["1h", "1 hour before"], ["2h", "2 hours before"], ["1d", "A day before"],
                              ["none", "No reminder"]])
      sel.append(el("option", {value: v}, label));
    const cur = trim(blockProp(block, "remind") || "");
    if (![...sel.options].some(o => o.value === cur)) sel.append(el("option", {value: cur}, cur + " before"));
    sel.value = cur;
    return sel;
  };
  const remindLabel = () => {
    const v = trim(blockProp(block, "remind") || "");
    const o = {"": "", "0": "", "5m": "5 min before", "10m": "10 min before", "15m": "15 min before", "30m": "30 min before",
      "1h": "1 hour before", "2h": "2 hours before", "1d": "a day before"}[v];
    return o === undefined ? v + " before" : o;
  };
  const tdrow = ({ic, label, set, pressed, onPress, onClear, key}) => el("div", {class: "tdrow" + (set ? " set" : "")},
    el("button", {class: "tdrb", "aria-pressed": pressed == null ? null : String(!!pressed), "aria-expanded": key ? String(picking === key) : null, onclick: onPress},
      el("span", {class: "tdic", "aria-hidden": "true"}, ic), el("span", {class: "tdlabel"}, label)),
    set && onClear ? el("button", {class: "tdx", title: "Take it off", "aria-label": "Take it off: " + label, onclick: onClear}, "×") : null);
  const toggle = key => () => { picking = picking === key ? null : key; renderDates(); };
  const dayField = (label, value, onDay) => el("label", {},
    el("span", {}, label), el("input", {type: "date", value: value || "", onchange: e => onDay(e.target.value)}));

  const datesBox = el("div", {class: "tdrows"});
  const renderDates = () => {
    datesBox.textContent = "";
    // Add to Today
    if (isHold()) datesBox.append(tdrow({ic: "☀", label: "Take off hold, do today", pressed: false, onPress: pressToday}));
    else datesBox.append(tdrow({ic: "☀", set: onToday(), pressed: onToday(),
      label: onToday() ? (block.state === "WAIT" ? "Follow up today" : "On Today") : "Add to Today",
      onPress: pressToday, onClear: pressToday}));

    // Remind me: the start date's button. On hold it is the hold row.
    if (isHold()) {
      const d = holdDay(), open = !d || d === HOLD_OPEN;
      datesBox.append(tdrow({ic: "⏸", set: true, key: "rem", label: open ? "On hold until I take it off" : "Hold until " + dayWord(d),
        onPress: toggle("rem"), onClear: open ? null : () => { setBlockProp(block, "hold", HOLD_OPEN); commit(); }}));
      if (picking === "rem") datesBox.append(el("div", {class: "tdpick"},
        dayField("Hold until", open ? "" : d, day => { if (day) setBlockProp(block, "hold", "[[" + day + "]]"); else setBlockProp(block, "hold", HOLD_OPEN); picking = null; commit(); })));
    } else {
      const day = schedDay(), time = timeOf("SCHEDULED"), when = dayWord(day);
      const wait = block.state === "WAIT";
      const set = onToday() ? !!time : !!day;
      const label = !set ? (wait ? "Remind me to follow up" : onToday() ? "Remind me later today" : "Remind me")
        : remindOn() ? (wait ? "Follow up " : "Remind me ") + when + ", " + time + (remindLabel() ? " (" + remindLabel() + ")" : "")
        : startWord() + " " + when + (time ? ", " + time : "");
      datesBox.append(tdrow({ic: !set || remindOn() ? "\u{1F514}" : "\u{1F4C5}", set, key: "rem", label, onPress: toggle("rem"),
        onClear: () => { const dueWas = dueDate(block); if (onToday()) setBlockProp(block, "SCHEDULED", whenValue(todayISO(), "")); else drop("scheduled"); drop("remind"); commit(dueWas); }}));
      if (picking === "rem") {
        const at = clockInput(time, {onchange: () => {
          if (badClock(at)) return;
          const d = schedDay() || todayISO();
          setBlockProp(block, "SCHEDULED", whenValue(d, at.value));
          if (!at.value) drop("remind");
          commit();
        }});
        datesBox.append(el("div", {class: "tdpick"},
          onToday() ? null : dayField(startWord(), day, d => {
            const dueWas = dueDate(block);
            if (!d) { drop("scheduled"); drop("remind"); }
            // A day alone is a reminder at 09:00, as To Do does.
            else if (!timeOf("SCHEDULED")) { setBlockProp(block, "SCHEDULED", whenValue(d, "09:00")); setBlockProp(block, "remind", "0"); }
            else setBlockProp(block, "SCHEDULED", whenValue(d, timeOf("SCHEDULED")));
            commit(dueWas);
          }),
          el("label", {}, el("span", {}, "Time"), at),
          time ? el("label", {}, el("span", {}, "Reminder"), remindSel()) : null));
      }
    }

    // Due
    const due = dateIn(blockProp(block, "DEADLINE")), dueAt = timeOf("DEADLINE");
    datesBox.append(tdrow({ic: "⚑", set: !!due, key: "due", label: due ? "Due " + dayWord(due) + (dueAt ? ", " + dueAt : "") : "Add due date",
      onPress: toggle("due"), onClear: () => { const dueWas = dueDate(block); drop("deadline"); commit(dueWas); }}));
    if (picking === "due") {
      const at = clockInput(dueAt, {onchange: () => {
        if (badClock(at) || !dateIn(blockProp(block, "DEADLINE"))) return;
        setBlockProp(block, "DEADLINE", whenValue(dateIn(blockProp(block, "DEADLINE")), at.value)); commit();
      }});
      datesBox.append(el("div", {class: "tdpick"},
        dayField("Due", due, d => { const dueWas = dueDate(block); if (d) setBlockProp(block, "DEADLINE", whenValue(d, timeOf("DEADLINE"))); else drop("deadline"); commit(dueWas); }),
        el("label", {}, el("span", {}, "Time"), at)));
    }

    // Repeat, always there, as in To Do. It comes round from the start or due day.
    const rep = repeatOf(block);
    const next = rep ? nextRepeatDate(rep, dueDate(block) || todayISO()) : null;
    const repWord = rep ? (REPEAT_WORDS[rep.toLowerCase()] || rep[0].toUpperCase() + rep.slice(1)) : "";
    datesBox.append(tdrow({ic: "↻", set: !!rep, key: "rep", label: rep ? repWord + (next ? " · next " + dayWord(next) : "") : "Repeat",
      onPress: toggle("rep"), onClear: () => { drop(REPEAT_PROP); commit(); }}));
    if (picking === "rep") {
      const setRepeat = spec => {
        if (spec) setBlockProp(block, REPEAT_PROP, spec); else drop(REPEAT_PROP);
        // With no day to come round from, it is due today, as in To Do.
        if (spec && !dueDate(block)) setBlockProp(block, "DEADLINE", whenValue(todayISO(), ""));
        picking = null; commit();
      };
      const own = rep && !Object.keys(REPEAT_WORDS).includes(rep.toLowerCase());
      datesBox.append(el("div", {class: "tdpick"}, el("div", {class: "seg"},
        ...Object.entries(REPEAT_WORDS).map(([v, w]) => el("button", {class: rep.toLowerCase() === v ? "on" : "", onclick: () => setRepeat(v)}, w)),
        el("button", {class: own ? "on" : "", onclick: () => openRecurrenceDialog({title: "Repeat", spec: rep, onSave: ({spec}) => setRepeat(spec)})}, "Custom…"))));
    }
  };

  /* ---------- the label line: what is set under More, one word each ---------- */
  const labelsBox = el("div", {class: "tdlabels"});
  const renderLabels = () => {
    labelsBox.textContent = "";
    const parts = [];
    if (block.state && block.state !== "TODO") parts.push([STATE_WORD[block.state] || block.state, "state"]);
    if (assigneeOf(block)) parts.push([assigneeOf(block), "who"]);
    const pri = priorityOf(block);
    if (pri) parts.push([{H: "High", M: "Medium", L: "Low"}[pri] || pri, "pri"]);
    const n = messagesOf(block).length;
    if (n) parts.push([n + (n === 1 ? " message" : " messages"), "chat"]);
    labelsBox.hidden = !parts.length;
    parts.forEach(([w, f], i) => {
      if (i) labelsBox.append(el("span", {class: "sep", "aria-hidden": "true"}, "·"));
      labelsBox.append(el("button", {onclick: () => openMoreAt(f)}, w));
    });
  };

  /* ---------- More ---------- */
  const more = el("details", {class: "tdmore", open: PREF.get("task.more") === "1" ? "" : null,
    ontoggle: () => PREF.set("task.more", more.open ? "1" : "0")}, el("summary", {}, "More"));
  const openMoreAt = f => {
    more.open = true; PREF.set("task.more", "1");
    const at = more.querySelector("[data-f=" + f + "]");
    if (at) { at.scrollIntoView({block: "nearest"}); const b = at.querySelector("button.on, button, input, textarea, select"); if (b) b.focus(); }
  };

  // Picking a state leaves the panel open. Cancelled and "not a task" are one-way
  // exits, in the ⋯ menu.
  const PRIMARY_STATES = ["TODO", "DOING", "WAIT", "HOLD", "DONE"];
  const seg = el("div", {class: "seg"});
  const stateBtns = [];
  for (const st of PRIMARY_STATES) {
    const btn = el("button", {onclick: () => {
      if ((block.state ?? null) === st) return;
      setBlockState(path, block, st);
      syncPanel();                 // the panel outlives the redraw; its badges must keep up
    }}, STATE_WORD[st]);
    stateBtns.push([st, btn]);
    seg.append(btn);
  }
  const cancelledNote = el("span", {style: "color:var(--fg3);font-size:12.5px;margin-left:8px"}, "Cancelled");
  const reopenBtn = el("button", {class: "btn ghost sm", style: "margin-left:8px",
    onclick: () => { setBlockState(path, block, "TODO"); syncPanel(); }}, "Reopen");

  const whoBox = el("div", {class: "field", "data-f": "who"});
  const renderWho = () => {
    whoBox.textContent = "";
    const current = assigneeOf(block);
    const row = el("div", {class: "seg"});
    const choices = [["", "Me"]].concat(choreCrew().filter(m => !m.me).map(m => [m.name, m.name]));
    for (const [val, label] of choices) {
      const on = val ? samePerson(val, current) : !current;
      row.append(el("button", {class: on ? "on" : "", onclick: () => { closeModal(); assignBlock(path, block, val); }}, label));
    }
    row.append(el("button", {onclick: () => { closeModal(); openAssignOther(path, block); }},
      current && !isMember(current) && !isHousehold(current) ? current : "Someone else…"));
    whoBox.append(el("label", {}, "Who is doing it"), row);
  };
  const priBox = el("div", {class: "field", "data-f": "pri"});
  const renderPri = () => {
    priBox.textContent = "";
    const cur = priorityOf(block) || "";
    priBox.append(el("label", {}, "Priority"), el("div", {class: "seg"},
      ...[["", "None"], ["H", "High"], ["M", "Medium"], ["L", "Low"]].map(([v, w]) => el("button", {class: v === cur ? "on" : "", onclick: () => {
        if (v) setBlockProp(block, "priority", v); else drop("priority");
        commit();
      }}, w))));
  };

  // Chat: the people it names by name, so it is plain who each button reaches.
  const people = inSpace(space, () => linePeople(block));
  const first = n => String(n).split(/\s+/)[0];
  const chatBox = el("div", {class: "field", "data-f": "chat"},
    el("label", {}, svgIcon(ICON_CHAT), " Chat"),
    threadPanel(path, block),
    el("div", {style: "margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"},
      el("button", {class: "btn sm ghost", onclick: () => { closeModal(); informFromLine(path, block, space); }},
        svgIcon(ICON_MAIL), people.length === 1 ? " Update " + first(people[0]) : " Send an update to…"),
      ...(!people.length ? [] : [
        el("button", {class: "btn sm ghost", onclick: () => {
          closeModal();
          if (people.length === 1) openAskForUpdate(people[0], block);
          else chipMenu("Ask who for an update?", null, lettered(people.map(n => [n, null, () => openAskForUpdate(n, block)])));
        }}, svgIcon(ICON_MAIL), people.length === 1 ? " Ask " + first(people[0]) : " Ask…"),
        // Their answer comes back here too, not only on Waiting for (#370).
        el("button", {class: "textbtn", onclick: () => { closeModal(); importUpdatePasted(); }}, "Paste a reply")])),
    informedAt(block) ? el("div", {style: "color:var(--fg3);font-size:12px;margin-top:4px"},
      "Last told " + trim(blockProp(block, INFORMED_PROP)).replace(/\s+\S+$/, "") + " on " + informedAt(block) + ".") : null);

  const until = el("input", {type: "date", value: dateIn(blockProp(block, "until")) || "", onchange: () => {
    if (until.value) setBlockProp(block, "until", "[[" + until.value + "]]"); else drop("until");
    commit();
  }});
  const calBox = el("div", {class: "field"});
  const renderCal = () => {
    calBox.textContent = "";
    if (!dueDate(block)) return;                    // P4: nothing to put in a calendar yet
    calBox.append(el("button", {class: "btn ghost sm", onclick: () => {
      const when = dueDate(block);
      const time = timeOf("SCHEDULED") || timeOf("DEADLINE") || null;
      addToCalendar([Object.assign({}, a, {due: when, time, title: block.title, block})]);
    }}, "Save to my calendar…"));
  };
  more.append(
    el("div", {class: "field", "data-f": "state"},
      el("div", {style: "display:flex;align-items:center;flex-wrap:wrap"}, seg, cancelledNote, reopenBtn)),
    whoBox, priBox, chatBox,
    // Other tasks linked as its children (children::) -- not its own steps.
    el("div", {class: "field", "data-f": "links"}, el("label", {}, "Linked tasks"), factLine(path, childrenFact({path, block, space}))),
    el("div", {class: "field", "data-f": "until"}, el("label", {}, "Cancel if not done by"), until),
    calBox);

  /* ---------- Steps ---------- */
  const kidsList = el("div", {class: "subkids"});
  const openOutline = () => { closeModal(); openPage(path); setBranchFocus(getPage(path), block.id, path); render(); };
  const renderKids = () => {
    kidsList.textContent = "";
    for (const kid of (block.children || []).filter(b => !isMessage(b))) {
      const done = !OPEN_STATES[kid.state];
      const cb = el("input", {type: "checkbox", checked: done, "aria-label": linkWords(kid.title) || "Step", onchange: () => {
        setBlockState(path, kid, cb.checked ? "DONE" : "TODO");
        touch(path); noteTodoTouched(); render(); renderKids();
      }});
      const deeper = (kid.children || []).filter(b => !isMessage(b)).length;
      kidsList.append(el("div", {class: "subkid" + (done ? " done" : "")}, cb,
        el("button", {class: "subkidtitle", onclick: () => { closeModal(); openTaskDetail(path, kid, space); }},
          linkWords(kid.title) || "(untitled)"),
        deeper ? el("button", {class: "textbtn subdeep", onclick: openOutline}, deeper + (deeper === 1 ? " more step ›" : " more steps ›")) : null));
    }
  };
  const addStep = el("input", {class: "subadd", placeholder: "+ Add step", "aria-label": "Add step", onkeydown: e => {
    if (e.key !== "Enter" || e.isComposing || !trim(addStep.value)) return;
    e.preventDefault(); e.stopPropagation();
    (block.children = block.children || []).push(stampAuthor(newBlock({state: "TODO", title: trim(addStep.value), props: {}})));
    addStep.value = "";
    touch(path); noteTodoTouched(); render(); renderKids();
  }});

  /* ---------- Files ---------- */
  const filesBox = el("div", {class: "tdfiles"});
  const renderFiles = () => {
    filesBox.textContent = "";
    for (const f of attachedFiles(block))
      filesBox.append(el("div", {class: "tdrow set"},
        el("a", {class: "tdrb asset-file", "data-asset": f.path, href: "#"},
          el("span", {class: "tdic", "aria-hidden": "true"}, "\u{1F4C4}"), el("span", {class: "tdlabel"}, f.name))));
    const pickIn = el("input", {type: "file", multiple: "", style: "display:none", onchange: async () => {
      const files = Array.from(pickIn.files || []);
      if (files.length && await attachFilesToBlock(path, block, files)) { touch(path); render(); syncPanel(); }
    }});
    filesBox.append(el("div", {class: "tdrow"}, pickIn,
      el("button", {class: "tdrb", onclick: () => {
        if (!canKeepFiles()) { notify("This area has nowhere to keep files yet.", "warn"); return; }
        pickIn.click();
      }}, el("span", {class: "tdic", "aria-hidden": "true"}, "\u{1F4CE}"), el("span", {class: "tdlabel"}, "Add file"))));
    resolveAssets(filesBox);
  };

  /* ---------- the foot ---------- */
  const footWho = el("span", {});
  const fillFoot = () => {
    const closed = blockProp(block, "done_by");
    let s = (a.added ? "Created " + dayWord(a.added) : "Created") + (blockProp(block, "by") ? " by " + blockProp(block, "by") : "");
    if (closed) { const {who, iso} = splitStamp(closed); s += " · closed by " + (who || "someone") + (iso ? " " + formatStamp(iso) : ""); }
    footWho.textContent = s;
  };

  const syncPanel = () => {
    for (const [st, btn] of stateBtns) btn.className = (block.state ?? null) === st ? "on" : "";
    const cancelled = block.state === "CANCELLED";
    cancelledNote.style.display = cancelled ? "" : "none";
    reopenBtn.style.display = cancelled ? "" : "none";
    renderTick();
    renderDates(); renderLabels(); renderWho(); renderPri(); renderCal(); renderFiles(); fillFoot();
    syncVerbNudge();
  };
  syncPanel();
  renderKids();

  // Every field saves itself the moment it changes, so closing loses nothing.
  const saveTitle = () => {
    const val = trim(lineText(titleInput)).replace(/\n/g, " ");
    titleInput.classList.remove("raw");
    if (val === block.title) { titleInput.innerHTML = lineHtml(block); return; }
    const [st, rest] = splitState(val);
    if (st) { block.state = st; block.title = rest; } else { block.title = val; }
    if (block.state) block.title = dotsToEst(block.title);
    createLinkedPages(block.title);
    touch(path); noteTodoTouched(); render(); syncPanel();
    titleInput.innerHTML = lineHtml(block);
  };
  const saveNotes = () => {
    block.body = notes.value.split("\n");
    while (block.body.length && !trim(block.body[block.body.length - 1])) block.body.pop();
    touch(path); noteTodoTouched();
  };
  titleInput.addEventListener("blur", saveTitle);
  notes.addEventListener("blur", saveNotes);

  // The header's ⋯: one-way exits, a small anchored list rather than a dialog
  // (a new dialog would close this very panel).
  let menuBox = null;
  const onDocDown = e => { if (menuBox && !menuBox.contains(e.target) && e.target !== menuBtn) closeMenu(); };
  const onDocKey = e => { if (e.key === "Escape") { closeMenu(); e.stopPropagation(); } };
  const closeMenu = () => {
    if (!menuBox) return;
    menuBox.remove(); menuBox = null;
    document.removeEventListener("mousedown", onDocDown, true);
    document.removeEventListener("keydown", onDocKey, true);
  };
  const menuBtn = el("button", {class: "iconbtn", title: "Cancel, convert or move", "aria-label": "Cancel, convert or move", onclick: () => {
    if (menuBox) { closeMenu(); return; }
    menuBox = el("div", {class: "linkpop", role: "menu"},
      el("button", {class: "pick", onclick: () => { closeMenu(); setBlockState(path, block, "CANCELLED"); syncPanel(); }}, "Cancel task"),
      el("button", {class: "pick", onclick: () => { closeMenu(); setBlockState(path, block, null); syncPanel(); }}, "Convert to note"),
      el("button", {class: "pick", onclick: () => {
        closeMenu(); closeModal();
        openItemSpacePicker({path, space, id: block.id});
      }}, "Move to another area"));
    document.body.append(menuBox);
    const r = menuBtn.getBoundingClientRect();
    menuBox.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 230)) + "px";
    menuBox.style.top = (r.bottom + 4) + "px";
    document.addEventListener("mousedown", onDocDown, true);
    document.addEventListener("keydown", onDocKey, true);
  }}, "⋯");
  const srcBtn = el("button", {class: "btn ghost sm", title: "Open where it is written", onclick: () => { closeModal(); openPage(path); }}, placeName(path) + " ›");
  const copyBtn = el("button", {class: "iconbtn", title: "Copy a link to this task", "aria-label": "Copy a link to this task",
    onclick: () => copyLinkTo(deepLink(path, block), "this task")}, "\u{1F517}");

  const result = modal({
    title: "", hint: "", side: true,
    body: el("div", {class: "tdbody"},
      el("div", {class: "field"}, el("div", {class: "tdtitle"}, tickHost, titleInput), labelsBox, verbNudge),
      el("div", {class: "field"}, datesBox),
      el("div", {class: "field"}, surroundingsGrid(path, block, space)),
      el("div", {class: "field"},
        el("label", {}, "Steps"),
        kidsList, addStep,
        (block.children || []).length ? el("button", {class: "textbtn", onclick: openOutline}, "Open as outline") : null),
      // Notes names itself in the box; its format bar shows while you write in it.
      el("div", {class: "field tdnotes"}, el("div", {class: "fmthead"}, formatBar(notes)), notes),
      el("div", {class: "field"}, filesBox),
      el("div", {class: "field"}, more),
      el("div", {class: "tdfoot"}, footWho,
        el("button", {class: "textbtn tddel", onclick: () => {
          closeModal(); deleteBlockWithUndo(path, block, "Deleted “" + titleForRow(block.title) + "”");
        }}, "Delete"))),
    onKey: e => {
      /* Escape hands the panel over to the grid rather than closing it. Once
         the grid has it, the grid's own Escape hands it back, and the one after
         that closes the panel as it always did, so nothing is taken away. */
      if (e.key === "Escape" && !e.aroundLeft) {
        const grid = $("#modalRoot") && $("#modalRoot").querySelector(".around");
        if (grid && !grid.classList.contains("picking")) return aroundSelect(grid);
      }
      return false;
    },
    onClose: () => closeMenu(),
  });

  // One header: the place takes the title's place; link and ⋯ sit by close (#308).
  const header = result.root.querySelector("header");
  header.replaceChild(srcBtn, header.querySelector("h2"));
  header.insertBefore(copyBtn, header.lastElementChild);
  header.insertBefore(menuBtn, header.lastElementChild);
}
