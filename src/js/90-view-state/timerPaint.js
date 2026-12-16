/* Redraw just the timer, not the whole sidebar, once a second. */
function timerPaint(drag) {
  const b = $(".nav-item.timer");
  if (!b) return;
  drag ??= b._drag;   // the dial's minutes being set, kept through the ticks
  const left = timerLeft(), dragging = drag != null;
  // #499 float bottom right only while running or ringing; idle, return to the sidebar.
  const float = $("#timerFloat"), home = $("#timerHome");
  const wantFloat = !!float && matchMedia("(min-width:641px)").matches && (left > 0 || !!TIMER_DUE);
  const hadFocus = document.activeElement === b;
  const moving = (wantFloat && b.parentElement !== float) || (!wantFloat && home && b.parentElement === float);
  const from = moving ? b.getBoundingClientRect() : null;
  if (wantFloat && b.parentElement !== float) float.prepend(b);
  else if (!wantFloat && home && b.parentElement === float) home.after(b);
  if (hadFocus && document.activeElement !== b) b.focus();
  if (from && from.width > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches && b.animate) {
    const to = b.getBoundingClientRect();
    const dx = from.left - to.left, dy = from.top - to.top;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      b._glide?.cancel();
      const pin = !wantFloat;
      const clear = () => { if (pin) b.style.cssText = ""; };
      if (pin) Object.assign(b.style, {position: "fixed", left: to.left + "px", top: to.top + "px", width: to.width + "px", zIndex: "60", margin: "0"});
      const a = b.animate(
        [{transform: "translate(" + dx + "px," + dy + "px)"}, {transform: "translate(0,0)"}],
        {duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)"}
      );
      b._glide = a;
      a.onfinish = a.oncancel = () => { clear(); if (b._glide === a) b._glide = null; };
    }
  }
  const bell = on => on ? " \u{1F514}\uFE0E" : " \u{1F515}\uFE0E";
  // Rung and not yet clicked away: the length it was set to, and the time since.
  const due = !dragging && left <= 0 && TIMER_DUE ? Math.max(0, Date.now() - TIMER_DUE) : -1;
  b.classList.toggle("running", left > 0 && !dragging);
  b.classList.toggle("dragging", dragging);
  b.classList.toggle("overdue", due >= 0);
  b.querySelector(".lbl").textContent = dragging ? drag.minutes + " min" + bell(drag.sound)
    : left > 0 ? clock(left) + bell(TIMER_SOUND)
    : due >= 0 ? Math.round(TIMER_LEN / 60000) + " min +" + clock(due) + bell(TIMER_SOUND) : "Timer";
  if (b.classList.contains("dial")) return timerPaintDial(b, drag, left, due);
  b.querySelector(".fill").style.width = (dragging ? drag.minutes / timerMax()
    : left > 0 && TIMER_LEN ? left / TIMER_LEN : 0) * 100 + "%";
  b.title = due >= 0 ? "The " + Math.round(TIMER_LEN / 60000) + " min alarm rang at "
      + new Date(TIMER_DUE).toLocaleTimeString(appLocale(), {hour: "2-digit", minute: "2-digit"})
      + ", " + clock(due) + " ago. Click to dismiss"
    : timerRinging() ? "Click to silence the alarm"
    : left > 0 ? "Click to stop, or drag to start over"
    : "Click for " + timerDefaultMinutes() + " min. Drag up or Ctrl-drag to ring, down or right to stay silent, up to " + timerMax() + " min";
}
