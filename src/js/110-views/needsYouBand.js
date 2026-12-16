/* #495 Needs you band (A2): urgent rows first (calendar sync, late tasks,
   overdue waiting-fors), softer maintenance nudges folded into one "Also" row
   when urgent items exist, shown directly when only soft nudges remain, and
   absent on a calm day. Each item stays until dealt with (P19). */
function needsYouBand(needs) {
  if (!needs || !needs.any) return null;

  const phone = typeof PHONE !== "undefined" && PHONE.matches;
  const nyRow = ({key, dot, title, sub, verb, onAct, expanded}) => {
    if (phone) {
      return el("button", {
        type: "button", class: "ny-tap", data: {ny: key},
        "aria-expanded": expanded != null ? String(expanded) : null,
        onclick: onAct,
      },
        el("span", {class: "ny-dot" + (dot ? " " + dot : ""), "aria-hidden": "true"}),
        el("span", {class: "ny-text"},
          el("span", {class: "ny-title"}, title),
          sub ? el("span", {class: "ny-sub"}, sub) : null),
        el("span", {class: "ny-verb"}, verb + (expanded == null ? " ›" : "")));
    }
    return el("div", {class: "ny-row", data: {ny: key}},
      el("span", {class: "ny-dot" + (dot ? " " + dot : ""), "aria-hidden": "true"}),
      el("div", {class: "ny-text"},
        el("div", {class: "ny-title"}, title),
        sub ? el("div", {class: "ny-sub"}, sub) : null),
      el("button", {
        type: "button", class: "btn sm ny-act",
        "aria-expanded": expanded != null ? String(expanded) : null,
        onclick: onAct,
      }, verb));
  };

  const moveLateToToday = (a, rowEl) => {
    const prevD = blockProp(a.block, "DEADLINE");
    const prevS = blockProp(a.block, "SCHEDULED");
    const doMove = () => {
      inSpace(a.space, () => {
        setDue(a.block, todayISO());
        touch(a.path);
      });
      clearMemo();
      render();
      notify("Moved to today.", "info", {label: "Undo", run: () => {
        inSpace(a.space, () => {
          setBlockProp(a.block, "DEADLINE", prevD || "");
          setBlockProp(a.block, "SCHEDULED", prevS || "");
          touch(a.path);
        });
        clearMemo();
        render();
      }});
    };
    if (rowEl) rowEl.classList.add("leaving");
    doMove();
  };

  const urgent = [];
  if (needs.cal) {
    urgent.push(nyRow({
      key: "cal", dot: "red",
      title: needs.cal.count === 1 ? "Calendar did not sync" : needs.cal.count + " calendars did not sync",
      sub: needs.cal.sub,
      verb: "Try again",
      onAct: () => syncCalendars({quiet: false}),
    }));
  }

  if (needs.late.length) {
    const n = needs.late.length;
    const preview = TODAY_UI.lateOpen ? "" : (
      needs.late.slice(0, 2).map(a => plainTitle(a.block.title)).join(" · ")
      + (n > 2 ? " · +" + (n - 2) + " more" : "")
    );
    urgent.push(nyRow({
      key: "late", dot: "red",
      title: n === 1 ? "1 late task" : n + " late tasks",
      sub: preview,
      verb: TODAY_UI.lateOpen ? "Hide ▴" : "Show ▾",
      expanded: TODAY_UI.lateOpen,
      onAct: () => { TODAY_UI.lateOpen = !TODAY_UI.lateOpen; render(); },
    }));
    if (TODAY_UI.lateOpen) {
      const list = el("div", {class: "ny-late-list"});
      for (const a of needs.late.slice(0, 5)) {
        const row = taskRow(a, {journal: true, todayImplied: true});
        const moveBtn = el("button", {
          type: "button", class: "btn sm ny-move",
          onclick: e => { e.stopPropagation(); moveLateToToday(a, row); },
        }, "Move to today");
        if (phone) {
          const body = row.querySelector(".t-body") || row;
          body.append(el("div", {class: "ny-move-phone"}, moveBtn));
        } else {
          row.append(moveBtn);
        }
        list.append(row);
      }
      if (n > 5) {
        list.append(el("button", {
          type: "button", class: "ny-seeall",
          onclick: () => go("next", {sub: "agenda"}),
        }, "See all " + n + " in Next", el("span", {"aria-hidden": "true"}, "›")));
      }
      urgent.push(list);
    }
  }

  if (needs.waiting.length) {
    const n = needs.waiting.length;
    const labelOf = a => {
      const who = waitName(a);
      const name = who === WAIT_NOBODY ? "Unassigned" : who;
      const days = waitAgeDays(a);
      if (days != null && days > 0) return name + " (" + days + "d)";
      if (a.block && isLate(a.block)) return name + " (past due)";
      return name;
    };
    const sub = needs.waiting.slice(0, 2).map(labelOf).join(" · ") + (n > 2 ? " · +" + (n - 2) + " more" : "");
    urgent.push(nyRow({
      key: "waiting", dot: needs.waitingRed ? "red" : "amber",
      title: n + " waiting past follow-up",
      sub,
      verb: "Follow up",
      onAct: () => { WAIT_DECK.idx = 0; go("waiting", {sub: "list", waitFollow: true, waitWho: null}); },
    }));
  }

  const routine = [];
  if (needs.projects.length) {
    const n = needs.projects.length;
    const reasonOf = ({r, n: pn}) => {
      const name = inSpace(r.space, () => pageTitle(r.path));
      const why = pn.pastDeadline ? "past deadline"
        : pn.late ? pn.late + " late"
        : pn.noNext ? "no next action"
        : pn.staleWeeks + "w unreviewed";
      return name + " (" + why + ")";
    };
    const sub = needs.projects.slice(0, 2).map(reasonOf).join(" · ") + (n > 2 ? " · +" + (n - 2) + " more" : "");
    routine.push({
      short: n === 1 ? "1\u00a0project to check" : n + "\u00a0projects to check",
      node: () => nyRow({
        key: "projects", dot: "amber",
        title: n === 1 ? "1 project needs attention" : n + " projects need attention",
        sub,
        verb: "Open",
        onAct: () => { PREF.set("projects.status", "1"); PREF.set("projects.need", "1"); go("projects", {sub: "list", statusCode: "1"}); },
      }),
    });
  }

  if (needs.review) {
    routine.push({
      short: "Weekly review due",
      node: () => nyRow({
        key: "review", dot: "soft",
        title: "Weekly review is due",
        sub: needs.review.last ? "Last done " + humanDate(needs.review.last) : "Not done yet",
        verb: "Start",
        onAct: () => go("review"),
      }),
    });
  }

  if (needs.feedback) {
    const n = needs.feedback;
    routine.push({
      short: n === 1 ? "1\u00a0reply" : n + "\u00a0replies",
      node: () => nyRow({
        key: "feedback", dot: "soft",
        title: n === 1 ? "1 unread reply" : n + " unread replies",
        sub: "Feedback since your last visit",
        verb: "Read",
        onAct: () => openFeedbackReview(),
      }),
    });
  }

  const body = [...urgent];
  if (urgent.length && routine.length) {
    const summary = routine.map(x => x.short).join(" · ");
    body.push(el("button", {
      type: "button", class: "ny-also",
      "aria-expanded": String(TODAY_UI.alsoOpen),
      onclick: () => { TODAY_UI.alsoOpen = !TODAY_UI.alsoOpen; render(); },
    },
      TODAY_UI.alsoOpen
        ? el("span", {}, el("b", {}, "Also"))
        : el("span", {}, el("b", {}, "Also"), " · " + summary),
      el("span", {class: "ny-verb"}, TODAY_UI.alsoOpen ? "Hide ▴" : "Show ▾")));
    if (TODAY_UI.alsoOpen) for (const rt of routine) body.push(rt.node());
  } else {
    for (const rt of routine) body.push(rt.node());
  }

  return el("section", {
    class: "needsyou sev-" + needs.sev,
    id: "needsYou",
    "aria-label": "Needs you",
  },
    el("div", {class: "ny-head"}, el("b", {}, "Needs you")),
    ...body);
}
