function outlineBlock(path, page, b, opts = {}) {
  const kids = b.children || [];
  const ro = !!opts.readonly;
  const node = el("div", {class: "blk" + (kids.length ? " has-kids" : "") + (b.collapsed ? " collapsed" : ""), data: {id: b.id, space: V.space, path}});
  const line = el("div", {class: "line"});
  paintHeadLine(line, b.title, b.state);

  const foldLabel = kids.length ? (b.collapsed ? "Unfold branch" : "Fold branch") : "No lines under this one";
  line.append(el("button", {
    class: "branch-toggle" + (kids.length ? "" : " branch-leaf"),
    title: foldLabel, "aria-label": foldLabel,
    "aria-expanded": String(!b.collapsed), disabled: !kids.length,
    onclick: e => { e.stopPropagation(); if (kids.length) { b.collapsed = !b.collapsed; render(); } },
  }, kids.length ? (b.collapsed ? "\u25B8" : "\u25BE") : ""));
  /* The bullet is the line's handle (#423): drag it to move the line. The zoom
     is the 🔍 beside it and Focus on this line in the ☰ menu. A double click
     on a note's bullet makes it a to do (#400). Alt+Shift+↑/↓ moves by key. */
  const asNote = !b.state && !ro;
  const handle = el("button", {
    class: "bullet", tabindex: "-1",
    title: ro ? "" : asNote ? "Drag to move this line. Double-click: make it a to do" : "Drag to move this line",
    "aria-label": "Move this line",
    onclick: e => {
      e.stopPropagation();
      if (asNote && e.pointerType !== "touch" && e.detail >= 2 && !projectLineToTask(path, b)) setBlockState(path, b, "TODO");
    },
  });
  if (!ro) bulletDrag(handle, path, b);
  // Past the 5th bullet on one slide of a talk: red, and why (#433).
  const crowd = ro ? "" : slideCrowd(path).get(b.id) || "";
  if (crowd) { handle.classList.add("crowded"); handle.title = crowd + "\n" + handle.title; }
  line.append(handle);
  /* The state's square, doing what a task row's tick does: a tap and a hold. The
     menu here also has the way back to a plain note. */
  if (b.state) {
    const stateBtn = el("button", {
      class: "tick", data: {state: b.state}, disabled: ro,
      title: b.state === "DONE" ? "Done. Click to undo, or press and hold for more" : "Mark done, or press and hold for more",
    }, ...tickParts(b.state, b));
    line.append(ro ? stateBtn : holdable(stateBtn, () => {
      keepFocus(idSel(".blk", b.id, ".tick"), stateBtn);
      tapTaskState(path, b);
    }, () => lineStateMenu(path, b, node.dataset.space, true)));
    const sw = stateWord(b.state, b);
    if (sw) line.append(sw);
  }

  /* Off the slides (#467): a closed eye says so where the "_ " would be, named
     for hover, focus and screen readers. A tap puts the line back, and the
     note that says so has Undo, for a touch screen with no hover. */
  if (!b.state && /^_\s/.test(b.title || "")) {
    const tip = "Hidden from slides. Show in Present";
    line.append(el("button", {class: "slidehidebtn", type: "button", title: tip, "aria-label": tip, disabled: ro,
      onclick: e => {
        e.stopPropagation();
        slideHideSet(path, [b]);
        notify("Back on the slides.", "info", {label: "Undo", run: undoLast});
      }}, svgIcon(FLY_HIDE)));
  }
  const lead = meetLead(b);
  if (lead) line.append(lead);
  const txt = el("div", {
    class: "txt", contenteditable: ro ? "false" : "true", spellcheck: "true",
    html: lineHtml(b),
  });
  if (crowd) txt.setAttribute("aria-description", crowd);
  paintSlideBullet(handle, txt, b.title, b);
  if (ro) {
    line.append(txt);
    node.append(line);
    const rows = tableRows(b);
    if (rows) node.classList.add("mdtbl");
    (b.body || []).forEach((l, i) => node.append(el("div", {class: "bodyline" + (i < rows ? " tblrow" : ""), translate: "no", html: renderInline(l)})));
    const shown = liveMacros(path, b);
    if (shown) node.append(shown);
    node.append(...pdfViews(b, path, true));
    if (!b.collapsed) for (const k of shownLines(kids, opts)) node.append(outlineBlock(path, page, k, opts));
    return node;
  }
  attachOutlineUndo(txt,path,b);
  // Clicking a [[link]] or a picture must follow it, not drop into the editor. Focus would
  // replace this line with its raw text and destroy the span mid-click, so
  // refuse focus for that one gesture and let the delegated handler navigate.
  txt.addEventListener("mousedown", e => {
    if (e.target.closest("[data-link], [data-bref], a[href], img.asset, .pdf-fold")) e.preventDefault();
  });
  keepClickCaret(txt, () => b.title);
  txt.addEventListener("focus", () => { line.classList.add("raw"); txt.textContent = b.title; flyShow(txt, path, page, b); });
  // In a chapter, quotes and dashes are set in the book's style as they are typed (#245).
  const style = memo("chapterStyle\u0000" + V.space + "\u0000" + path, () => { const book = bookOfChapter(path); return book ? dialogueStyle(book) : null; });
  if (style) txt.addEventListener("input", e => {
    if (e.isComposing || e.inputType !== "insertText") return;
    const [from, to] = caretOffsets(txt);
    const set = from === to ? typeSet(lineText(txt), from, style) : null;
    if (set) setHostText(txt, set.text, set.caret);
  });
  /* ` and ~ are dead keys on many layouts, and a phone's keyboard names no
     key at all: their keydown says nothing, so the mark is paired here, as it
     goes in (#348). What keydown already paired never gets this far. */
  txt.addEventListener("beforeinput", e => {
    if (e.gtPair || e.isComposing || e.inputType !== "insertText" || !e.data || e.data.length !== 1) return;
    autoPairKey({key: e.data, preventDefault: () => e.preventDefault()}, txt, !style);
  });
  txt.addEventListener("input", () => {
    /* "· " in front of a note is written out as TODO, which the state words
       below then make a to do there and then (#185). */
    if (!b.state && ACTION_DOT_RE.test(txt.textContent))
      txt.textContent = "TODO " + txt.textContent.replace(ACTION_DOT_RE, "");
    keepLineDraft(node.dataset.space, path, b, lineText(txt));
    paintHeadLine(line, lineText(txt), b.state);
  });
  /* Ctrl+S writes the line being typed without leaving it (#337). The words
     stay raw under the caret, as they are while the line is being edited. */
  txt.addEventListener("gtd:commit", () => {
    if (commitLine(txt, path, b)) renderNav();
    dropLineDraft(b.id);
    if (lineText(txt) !== b.title) {
      txt.textContent = b.title;
      const r = document.createRange(); r.selectNodeContents(txt); r.collapse(false);
      getSelection().removeAllRanges(); getSelection().addRange(r);
    }
  });
  txt.addEventListener("blur", () => {
    if (FLY && FLY.txt === txt) flyHide();
    const had = b.state ? assigneeOf(b) : "";
    if (commitLine(txt, path, b)) {
      renderNav();
      /* The pills on the line are drawn with it, so a hand-off undone by
         editing the words redraws them here -- not the whole view, which would
         take the caret from wherever the click that left this line put it. */
      if ((b.state ? assigneeOf(b) : "") !== had) {
        const old = line.querySelector(":scope > .props");
        const fresh = lineMeta(b, path);
        if (old && fresh) old.replaceWith(fresh);
        else if (old) old.remove();
        else if (fresh) line.append(fresh);
      }
      if (!line.querySelector(":scope > .askproj")) {
        const ask = askProjectButton(path, b);
        if (ask) line.querySelector(":scope > .linemenu").before(ask);
      }
    }
    dropLineDraft(b.id);
    line.classList.remove("raw");
    paintHeadLine(line, b.title, b.state);
    paintSlideBullet(handle, txt, b.title, b);
    // The numbers on a line may make the line above it a chart, or no longer one (#482).
    const up = b._parent && node.parentElement?.closest(".blk")?.querySelector(":scope > .line");
    if (up?.querySelector(":scope > .bullet") && up.querySelector(":scope > .txt"))
      paintSlideBullet(up.querySelector(":scope > .bullet"), up.querySelector(":scope > .txt"), b._parent.title, b._parent);
    if (paintTrackerLine(line, txt, path, b)) return;
    /* A line with a dropped picture in it comes back as a path, not a URL, so
       the same pass the redraw runs has to run over the line it just rebuilt --
       otherwise editing a line emptied the picture that was already in it. */
    txt.innerHTML = lineHtml(b);
    resolveAssets(txt);
  });
  /* ---------- pasting a list ----------
     A list that arrives from somewhere else is a list of tasks, so it becomes
     one block per line instead of one block with the whole thing in it. One
     line is still just text at the caret: pasting a word into the middle of a
     sentence has to keep working, and it is the second line that tells us a
     paste was a list. Plain text either way, so a copy out of a web page does
     not bring its fonts and colours with it. */
  /* ---------- dropping a file on a line ----------
     The line is the target, so where the file ends up needs no dialog: it goes
     in assets/ and the line it was dropped on gets the link. */
  txt.addEventListener("dragover", e => {
    if (!Array.from((e.dataTransfer && e.dataTransfer.types) || []).includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    txt.classList.add("dropping");
  });
  txt.addEventListener("dragleave", () => txt.classList.remove("dropping"));
  txt.addEventListener("drop", e => {
    const files = e.dataTransfer && e.dataTransfer.files;
    txt.classList.remove("dropping");
    if (!files || !files.length) return;
    e.preventDefault();
    e.stopPropagation();
    // A folder is linked where it is; Ctrl links a file the same way.
    const folders = droppedFolders(e.dataTransfer);
    if (folders.length || e.ctrlKey) {
      linkLocalToBlock(path, b, e.ctrlKey ? Array.from(files).map(f => f.name) : folders, txt);
      return;
    }
    attachFilesToBlock(path, b, files, txt);
  });
  if (!ro) pinDropTarget(txt, path, "pindrop", nb => {
    const list = siblingsOf(page, b);
    list.splice(list.indexOf(b) + 1, 0, nb);
  });
  txt.addEventListener("paste", e => {
    /* A screenshot in the clipboard arrives as a file, not as text. Words win
       when there are words: a copy out of a spreadsheet carries a picture of
       itself as well, and it is the text that was meant. */
    const raw = e.clipboardData && e.clipboardData.getData("text/plain");
    const files = e.clipboardData ? Array.from(e.clipboardData.files || []) : [];
    if (files.length && !trim(raw || "")) {
      e.preventDefault();
      attachFilesToBlock(path, b, files, txt);
      return;
    }
    if (raw == null) return;
    e.preventDefault();
    if (toDoPasted(raw)) return;
    // An update on your tasks is offered to apply; the paste goes in as text either way (#373).
    offerPastedUpdate(raw);
    if (SUGGEST && SUGGEST.host === txt) suggestClose();
    const whole = lineText(txt);
    const [from, to] = caretOffsets(txt);
    const before = whole.slice(0, from), after = whole.slice(to);

    const lines = raw.replace(/\r\n?/g, "\n").split("\n").filter(l => trim(l) !== "");
    /* Pasted right after ``` on the bullet: a mockup that keeps its lines and
       spaces under it, in the fence, not one bullet per line (#374). */
    const fence = /^(.*?)\s*```\s*$/.exec(before);
    if (lines.length > 1 && fence && before.match(/```/g).length % 2 === 1) {
      const rows = raw.replace(/\r\n?/g, "\n").split("\n").map(l => l.replace(/\s+$/, ""));
      while (rows.length && rows[0] === "") rows.shift();
      while (rows.length && rows[rows.length - 1] === "") rows.pop();
      const words = trim(fence[1]);
      txt.textContent = (words || "```") + (trim(after) ? " " + trim(after) : "");
      txt.blur();
      b.body = [...(words ? ["```"] : []), ...rows, "```", ...(b.body || [])];
      touch(path); noteTodoTouched(); render();
      focusBodyLine(b.id, (words ? 1 : 0) + rows.length - 1, false);
      return;
    }
    if (lines.length < 2) {
      const one = raw.replace(/[\r\n]+/g, " ");
      setHostText(txt, before + one + after, before.length + one.length);
      suggestSync(txt, {dates: true});
      offerLinkTitle(path, b, raw);
      return;
    }

    // A table from a spreadsheet, a document or a web page is one line holding it (#469).
    const grid = pastedTable(e.clipboardData.getData("text/html"), raw);
    const roots = grid ? [tableBlockOf(grid)] : parseOutlineText(raw);
    if (!roots.length) return;
    const inherit = b.state && OPEN_STATES[b.state] ? "TODO" : null;
    const n = grid ? 1 : readyPastedBlocks(roots, {defaultState: inherit});

    const sibs = siblingsOf(page, b);
    let tail = null;
    // What stays on the line is what is outside the selection being pasted over.
    if (trim(before + after) === "" && !(b.children || []).length) {
      // Pasted into the empty block you just opened: the list takes its place
      // rather than leaving a blank line above itself. A block with children
      // under it is not spare like that, so there the list goes after it.
      txt.blur();
      sibs.splice(sibs.indexOf(b), 1, ...roots);
    } else if (trim(before) === "") {
      /* At the very start of a line that has words on it, the list goes above
         and the line keeps them. Emptying it and rebuilding it underneath
         leaves a blank block where the caret used to be, which is the same
         debris Enter-at-the-start already takes care to avoid. A selection
         from the start is pasted over, so only what follows it stays. */
      txt.textContent = after;
      txt.blur();
      sibs.splice(sibs.indexOf(b), 0, ...roots);
    } else {
      txt.textContent = before;
      txt.blur();
      if (trim(after) !== "") {
        const [st, rest] = splitState(after);
        tail = newBlock({state: st || inherit, title: trim(st ? rest : after)});
        if (tail.state) { applyTodoTemplate(tail); stampAddedIfMissing(path, tail); }
      }
      sibs.splice(sibs.indexOf(b) + 1, 0, ...roots, ...(tail ? [tail] : []));
    }
    touch(path); noteTodoTouched(); render();
    /* A long paste -- an email, notes from a book -- can be a page of its
       own instead: the lines then make way for one line that links it. */
    const said = n + " lines pasted, one block each.";
    if (grid) notify("Pasted as a table.", "info", {label: "Keep as text", run: () => tableKeepText(path, roots[0], raw, inherit)});
    else if (lines.length < PASTE_AS_LINES) notify(said);
    else offerPasteAs(raw, said + " Make a page of them instead:", pasteSwapper(path, roots, (kind, link) => {
      const line = newBlock({state: inherit, title: link});
      if (line.state) { applyTodoTemplate(line); stampAddedIfMissing(path, line); }
      return line;
    }), () => openPlanWithAI(planSourceOfLines(path, roots)), roots[roots.length - 1].id);
    focusBlock((tail || roots[roots.length - 1]).id);
  });
  /* Names and dates as you type. A date taken from the list is the line's
     due date at once, and the words that said it go. */
  attachSuggest(txt, {dates: true, commands: true,
  /* A slash command. A state is set on the line there and then; everything
     else opens the matching row of the line menu, which already knows how. */
  onCommand: id => {
    if (OPEN_STATES[id] || id === "DONE" || id === "CANCELLED") {
      commitLine(txt, path, b);
      setBlockState(path, b, id);
      if (id === "WAIT" && !assigneeOf(b)) FLY_OPEN_AFTER = {id: b.id, k: "who"};
      focusBlock(b.id, false);
      return;
    }
    // A stage of a task type: the line takes that type and that stage.
    if (id.startsWith(STAGE_CMD)) {
      const [space, list, name] = id.slice(STAGE_CMD.length).split("\u0001");
      commitLine(txt, path, b);
      setTaskStage(path, b, typeHere({space, path: list}), name);
      focusBlock(b.id, false);
      return;
    }
    if (id === "ttype") { commitLine(txt, path, b); txt.blur(); openTaskTypePicker(path, b); return; }
    // A live list or another page shown here: asked in a dialog, written as a macro.
    if (id === "query" || id === "embed") {
      commitLine(txt, path, b);
      txt.blur();
      if (id === "query") openQueryBuilder({onSave: q => putMacroLine(path, b, "{{query " + q + "}}")});
      else openEmbedPicker(path, b);
      return;
    }
    // Opened after the Enter that picked it, which the picker would take as its choice.
    if (id === "run") {
      commitLine(txt, path, b);
      txt.blur();
      setTimeout(() => openRunHere(path, b), 0);
      return;
    }
    if (id === "inform") {
      commitLine(txt, path, b);
      txt.blur();
      setTimeout(() => informFromLine(path, b), 0);
      return;
    }
    /* Somebody came or went: asked in a dialog, written as a #timelog line.
       Opened once the Enter that picked the command is over, or the dialog
       takes that same Enter as Save before anything could be changed. */
    if (id === "in" || id === "out") {
      commitLine(txt, path, b);
      txt.blur();
      setTimeout(() => {
        if (id === "out") timeLogLeave({path, block: b});
        else if (isTimeLog(b)) openTimeForm(path, b);
        else openTimeForm(null, null, {from: {path, block: b}});
      }, 0);
      return;
    }
    // Kill your darlings (#252): at the start of the line the line, else the sentence here.
    if (id === "darling") {
      const t = lineText(txt), [at] = caretOffsets(txt);
      txt.blur();
      if (!trim(t.slice(0, at))) cutLineToDarlings(path, b); else cutSentenceToDarlings(path, b, t, at);
      return;
    }
    if (!FLY || FLY.txt !== txt) flyShow(txt, path, page, b);
    flyHead(id);
  },
  onDate: (iso, words, r) => {
    commitLine(txt, path, b);
    flyMakeTask(path, b);
    // A time picked after a day goes on that day: "neste onsdag", then "kl 13".
    if (r && r.time && !r.now && dueDate(b)) iso = dueDate(b);
    const kind = r && r.kind;
    if (kind === "until") setBlockProp(b, "until", "[[" + iso + "]]");
    else if (kind === "SCHEDULED") setBlockProp(b, "SCHEDULED", whenValue(iso, r.time));
    else setDue(b, iso, r && r.time);
    if (r && r.now) setBlockProp(b, "remind", "0");
    touch(path); render(); focusBlock(b.id);
    const label = kind === "until" ? "Until " : kind === "SCHEDULED" ? "Starts " : "Due ";
    if (!warnDueConflict(path, b))
      notify(label + humanWhen(iso, r && r.time).toLowerCase() + (r && r.now ? ", reminded then." : "."));
  },
  /* "tracker-" at the start of a line offers the trackers already in use,
     and the wizard for a new one. */
  trackers: true,
  onTrackerWizard: () => {
    txt.blur();
    openTrackerWizard((title, when) => insertTracker(path, b, title, when), path, {path, block: b});
  }});
  /* Typing a state word and a space at the start of a line makes it that kind
     of line there and then -- "TODO " a todo, "WAIT " a waiting-for -- the way
     it already reads once saved, instead of only when you leave the line. */
  txt.addEventListener("input", () => {
    const m = /^(TODO|DOING|WAIT|WAITING|DONE|CANCELLED|CANCELED|LATER|NOW)[\s ]/.exec(txt.textContent);
    if (!m) return;
    const st = STATE_ALIAS[m[1]] || m[1];
    if (FLY && FLY.txt === txt) flyHide();
    b.title = lineText(txt).replace(/^\S+[\s ]+/, "");
    txt.textContent = b.title;
    setBlockState(path, b, st);
    if (st === "WAIT" && !assigneeOf(b)) FLY_OPEN_AFTER = {id: b.id, k: "who"};
    focusBlock(b.id, false);
  });
  txt.addEventListener("input", () => { if (FLY && FLY.txt === txt) { FLY.box.hidden = flyHidden(); flyPlace(); } });
  txt.addEventListener("input", () => keepCaretInSight(txt));
  txt.addEventListener("keydown", e => {
    // The menu under the line, then the suggestion list, own their keys first.
    if (flyKey(e)) return;
    if (suggestKey(e)) return;
    if (autoPairKey(e, txt, !style)) return;
    // In a table row Enter makes the next row and Tab goes to the next cell (#269).
    if (tableTab(e, path, b, -1, txt)) return;
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && tableEnter(path, b, -1, txt)) { e.preventDefault(); return; }
    /* Enter at the end of a bullet that opens a ``` fence writes a line under
       the bullet instead of a new bullet: the next line is in the fence (#374). */
    const opensFence = () => !(b.body || []).length && /^\s*```/.test(lineText(txt)) &&
      caretOffsets(txt)[0] === lineText(txt).length;
    /* Shift+Enter opens a notepad box under the line (#392). */
    if (e.key === "Enter" && e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openNoteBox(path, b, txt);
      return;
    }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey && opensFence()) {
      e.preventDefault();
      const whole = lineText(txt);
      const [from, to] = caretOffsets(txt);
      // Blur is what writes the line back, so hand it the half that stays.
      txt.textContent = whole.slice(0, from);
      txt.blur();
      (b.body || (b.body = [])).unshift(trim(whole.slice(to)));
      touch(path); render();
      focusBodyLine(b.id, 0, false);
      centerNewLine(`.blk[data-id="${b.id}"] > .bodyline[data-bi="0"]`);
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      /* Enter cuts the line where the caret is: what is behind the caret stays
         here and what is in front of it goes to the new block. At the end of a
         line -- where Enter usually gets pressed -- that is the same empty new
         block as before, so the familiar case is untouched and the middle of a
         sentence now works too. */
      e.preventDefault();
      const sibs = siblingsOf(page, b);
      const whole = lineText(txt);
      const [from, to] = caretOffsets(txt);
      const before = whole.slice(0, from), after = whole.slice(to);
      const inherit = b.state && OPEN_STATES[b.state] ? "TODO" : null;
      /* Enter on an empty task line ends the run of tasks, as a list ends in a
         word processor: the line turns plain and no line is added (#511). */
      if (inherit && !trim(whole) && !(b.children || []).length) {
        txt.blur();
        endTaskRun(path, b);
        return;
      }
      if (from === 0 && to === 0 && trim(whole) !== "") {
        // At the very start: open a line above and leave this one as it is,
        // rather than emptying it and carrying its words down.
        txt.blur();
        const nb = newBlock({state: inherit});
        if (nb.state) { applyTodoTemplate(nb); stampAddedIfMissing(path, nb); }
        sibs.splice(sibs.indexOf(b), 0, nb);
        touch(path); lineDone(); render(); focusBlock(nb.id);
        centerNewLine(`.blk[data-id="${nb.id}"] .txt`);
        return;
      }
      // Blur is what writes a block's text back, so hand it the half that stays.
      txt.textContent = before;
      txt.blur();
      const [st, rest] = splitState(after);
      const nb = newBlock({state: st || inherit, title: trim(st ? rest : after)});
      if (nb.state) { applyTodoTemplate(nb); stampAddedIfMissing(path, nb); }
      if (nb.title) createLinkedPages(nb.title);
      sibs.splice(sibs.indexOf(b) + 1, 0, nb);
      touch(path); lineDone(); render();
      // Caret where the cut was, which is the start of what moved down.
      focusBlock(nb.id, false);
      centerNewLine(`.blk[data-id="${nb.id}"] .txt`);
    } else if (e.key === "Tab") {
      e.preventDefault(); txt.blur();
      const sibs = siblingsOf(page, b), i = sibs.indexOf(b);
      if (e.shiftKey) {
        const par = parentOf(page, b);
        if (par) {
          const gsibs = siblingsOf(page, par);
          sibs.splice(i, 1);
          gsibs.splice(gsibs.indexOf(par) + 1, 0, b);
          touch(path); render(); focusBlock(b.id);
        }
      } else if (i > 0) {
        const prev = sibs[i - 1];
        sibs.splice(i, 1);
        (prev.children || (prev.children = [])).push(b);
        prev.collapsed = false;
        if (isJournalPath(path)) gsDid("tab");     // Getting started (#540)
        touch(path); render(); focusBlock(b.id);
      }
    } else if (e.altKey && e.shiftKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      /* Move the line among its own siblings, children and all, the way every
         outliner does it. Alt-shift rather than plain alt: the arrows alone
         already walk the blocks, and a key that both moves the caret and
         rearranges the document depending on a modifier you forgot you were
         holding is how a plan gets reordered by accident. */
      e.preventDefault();
      txt.blur();
      if (shiftBlocks(page, [b], e.key === "ArrowUp" ? -1 : 1)) { touch(path); noteTodoTouched(); render(); }
      focusBlock(b.id);
    } else if (e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey &&
               (e.key === "ArrowUp" ? caretAtEdge(txt).first : e.key === "ArrowDown" && caretAtEdge(txt).last)) {
      /* Shift and an arrow at the top or bottom of the line has no more text to
         take in, so it goes on and takes in lines instead. */
      e.preventDefault();
      txt.blur();
      lineSelFrom(path, b.id);
      lineSelMove(e.key === "ArrowUp" ? -1 : 1, true);
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      // Back into the same line afterwards, so ctrl-enter twice means two steps.
      // The line stays where it is on the screen; the page does not follow it.
      e.preventDefault();
      const top = txt.getBoundingClientRect().top;
      txt.blur(); cycleState(path, b);
      if ($(`.blk[data-id="${b.id}"] .txt`)) editBarRefocus(b.id, top); else focusBlock(b.id);
    } else if (e.key === "Backspace" && txt.textContent === "" && !(b.children || []).length) {
      e.preventDefault();
      const sibs = siblingsOf(page, b), i = sibs.indexOf(b);
      const prev = i > 0 ? sibs[i - 1] : null;
      sibs.splice(i, 1);
      touch(path); render();
      if (prev) focusBlock(prev.id);
    } else if (e.key === "Backspace" && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey &&
               caretOffsets(txt).join() === "0,0" && pullUpLine(txt, path, page, b)) {
      e.preventDefault();
    } else if (e.key === "ArrowUp" && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      // Only once there is no line left above inside this block.
      if (caretAtEdge(txt).first && moveToBlock(txt, -1)) e.preventDefault();
    } else if (e.key === "ArrowDown" && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (caretAtEdge(txt).last && moveToBlock(txt, 1)) e.preventDefault();
    } else if (e.key === "Escape") {
      // Out of the words and onto the line itself, so shift and the arrows can
      // pick more lines and alt-shift and the arrows can move them.
      txt.blur();
      lineSelFrom(path, b.id);
    }
  });
  line.append(txt);
  const ask = askProjectButton(path, b);
  if (ask) line.append(ask);
  const titled = linkTitleButton(path, b);
  if (titled) line.append(titled);
  /* Pressing it must not take the caret out of the line, or the blur would
     close the very menu it is opening. With a mouse, the ☰ and a 🔍 sit in the
     gutter left of the fold arrow and show on the line pointed at (#395); the
     zoom focuses on the line; the bullet beside it is a handle (#423). */
  line.append(el("button", {class: "linemenu", tabindex: "-1", title: "Line menu (Ctrl+.)", "aria-label": "Line menu",
    "aria-haspopup": "menu", "aria-expanded": "false",
    onmousedown: e => e.preventDefault(),
    onclick: e => { e.stopPropagation(); flySummon(txt, e.currentTarget); }, html: SVG("icon-menu")}));
  line.append(el("button", {class: "linezoom", tabindex: "-1", title: "Focus on this line", "aria-label": "Focus on this line",
    onmousedown: e => e.preventDefault(),
    onclick: e => { e.stopPropagation(); setBranchFocus(page, b.id, path); }, html: SVG("icon-zoom")}));
  paintTrackerLine(line, txt, path, b);
  node.append(line);

  // On the line, at its right end, so a line with pills takes one row, not two.
  const meta = lineMeta(b, path, ro);
  if (meta) line.append(meta);
  /* A ``` fence under the line is one notepad box (#392); a fence the bullet
     itself opens, or one left open, stays line by line (#374). */
  const body = b.body || [], fence = l => (/^\s*```/).test(l), titleOpens = fence(b.title || "");
  for (let i = 0; i < body.length; i++) {
    const end = !titleOpens && fence(body[i]) ? body.findIndex((l, k) => k > i && fence(l)) : -1;
    if (end > i) { node.append(noteBoxEl(path, b, i, end)); i = end; }
    else node.append(bodyLineEl(path, b, i));
  }
  tableWatch(node, txt, b, path);
  const shown = liveMacros(path, b);
  if (shown) node.append(shown);
  node.append(...pdfViews(b, path));

  if (!b.collapsed) for (const k of shownLines(kids, opts)) node.append(outlineBlock(path, page, k, opts));
  // A long paste's offer stays under the pasted lines through a redraw (#449).
  if (PASTE_OFFER.id === b.id && PASTE_OFFER.el) node.append(PASTE_OFFER.el);
  return node;
}
