/* One thing off your mind, as a line under today's Mind dump (#508). It is
   marked as captured, as Catch up's lines are, so Clarify to zero asks about
   it in this review rather than waiting for the day to end. */
function addMindDumpLine(text) {
  text = trim(text);
  if (!text) return;
  const {path, head} = mindDumpHead(true);
  const b = stampAuthor(newBlock({title: linkKnownNames(text), props: {}}));
  head.children.push(b);
  touch(path);
  const was = catchUpCaptured();
  PREF.set(CATCHUP_CAPTURED, JSON.stringify({day: todayISO(), keys: [...was, clKey(path, b)]}));
  clearMemo();
}
