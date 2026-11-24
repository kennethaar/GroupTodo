/* Next › Board by state (#500): To do · Doing · Waiting. A context board says
   again what the list's headers say; a state board shows flow, and that Doing
   is meant to stay small (three at most is the aim, said, never enforced).
   Dropping a card on a column sets its state; Undo puts it back. The card's
   context chip opens the context picker. */
function nextStateBoard(acts) {
  const mine = myOpen().filter(a => a.state === "WAIT");
  const cols = [["TODO", "To do", acts.filter(a => a.state === "TODO")],
    ["DOING", "Doing", acts.filter(a => a.state === "DOING")],
    ["WAIT", "Waiting", mine]];
  BOARD_ITEMS = new Map();
  const board = el("div", {class: "board stateboard"});
  for (const [st, label, items] of cols) {
    const over = st === "DOING" && items.length > 3;
    const col = boardColumn(
      el("div", {class: "bcol-head"}, el("span", {}, label),
        el("span", {class: "n" + (over ? " over" : ""), title: st === "DOING" ? "Three at most keeps you finishing" : null},
          String(items.length) + (st === "DOING" ? " / 3" : ""))),
      (kind, x) => kind === "task" && x.action.state !== st,
      x => {
        const a = x.action, prev = a.state;
        inSpace(a.space, () => setBlockState(a.path, a.block, st));
        return () => inSpace(a.space, () => setBlockState(a.path, a.block, prev));
      });
    col.append(fillBoardColumn(el("div", {class: "bcol-body", data: {keepScroll: "next:st:" + st}}), items, "next:st:" + st, boardCard));
    board.append(col);
  }
  return boardMarquee(el("div", {class: "boardwrap boardscroll", data: {keepScroll: "nextboard"}}, board), "task");
}
