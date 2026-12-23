/* A tick that lands: the ring fills from the middle, pops, and the check draws
   itself, about 0.3 s. It is drawn over the spot where the circle was, so a row
   that re-sorts or leaves at once does not cut it short, and the state is
   saved straight away. Only when one to do is ticked by hand: bulk ticks and
   un-ticks stay quiet. With reduced motion nothing moves; the tick just shows. */
function tickFx(rect) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const d = Math.max(rect.width, rect.height), ns = "http://www.w3.org/2000/svg";
  const fx = el("div", {class: "tickfx", "aria-hidden": "true"});
  fx.style.cssText = "left:" + (rect.left + rect.width / 2 - d / 2) + "px;top:" + (rect.top + rect.height / 2 - d / 2) +
    "px;width:" + d + "px;height:" + d + "px";
  const svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", "0 0 20 20");
  path.setAttribute("d", "M5.5 10.5l3 3 6-7");
  svg.append(path);
  fx.append(svg);
  document.body.append(fx);
  setTimeout(() => fx.remove(), 700);
}

/* Confetti for a to do ticked by hand, while Celebrations is on: a small burst
   off the circle, at most one every 2 s, and a big one when that tick empties
   Today or is the 10th this week (counted on this device). */
let TICK_CHEER_AT = 0;
function tickCheer(rect, emptiedToday) {
  if (PREF.get("review.celebrate", "on") === "off") return;
  const [w, y] = isoWeek(todayISO()) || [0, 0], wk = y + "-" + w;
  const [was, n0] = String(PREF.get("cheer.week", "")).split(":");
  const n = (was === wk ? +n0 || 0 : 0) + 1;
  PREF.set("cheer.week", wk + ":" + n);
  if (emptiedToday || n % 10 === 0) { TICK_CHEER_AT = Date.now(); confetti(true); return; }
  if (Date.now() - TICK_CHEER_AT < 2000) return;
  TICK_CHEER_AT = Date.now();
  confetti(false, {x: rect.left + rect.width / 2, y: rect.top + rect.height / 2});
}

/* How many your own Today's Tasks card counts as open (late ones live in Needs
   you, as viewToday counts them); null when it cannot tell. */
function todayOpenCount() {
  try { return myOpen().filter(a => dayCome(a) && !isLate(a.block)).length; } catch { return null; }
}

/* Around a tap on a round tick: a tap on one that is not done always makes it
   done (tapTaskState, rowSetState), so that is when it lands. */
function tickTap(btn, onTap) {
  const lands = btn.classList.contains("tick") && btn.dataset.state !== "DONE";
  if (!lands) return onTap();
  const rect = btn.getBoundingClientRect(), before = todayOpenCount();
  const id = btn.closest("[data-id]")?.dataset.id, ghost = tickGhost(btn);
  onTap();
  const after = todayOpenCount();
  // Only where the row has left; a row that stays shows its own tick.
  if (ghost && !(id && document.querySelector('[data-id="' + CSS.escape(id) + '"]'))) document.body.append(ghost);
  tickFx(rect);
  tickCheer(rect, before > 0 && after === 0);
}

/* The ticked row, held where it stood, ticked and struck through, then faded
   out: a list that drops the row at once would otherwise slide the next one
   under the landing tick, as if that one had been ticked. Only to look at,
   and only where the row has left. */
function tickGhost(btn) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const row = btn.closest("[data-id]");
  if (!row || row === document.body) return null;
  const r = row.getBoundingClientRect();
  if (!r.width || !r.height || r.height > 160) return null;
  let bg = "", n = row;
  for (; n && !bg; n = n.parentElement) {
    const c = getComputedStyle(n).backgroundColor;
    if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) bg = c;
  }
  const g = row.cloneNode(true);
  for (const x of [g, ...g.querySelectorAll("[id], [data-id]")]) { x.removeAttribute("id"); x.removeAttribute("data-id"); }
  // The copy is ticked too: its ring must not read as un-ticked while it fades.
  const t = g.querySelector(".tick");
  if (t) { t.dataset.state = "DONE"; t.replaceChildren(...tickParts("DONE")); }
  g.classList.add("tickghost");
  g.setAttribute("aria-hidden", "true");
  g.inert = true;
  Object.assign(g.style, {left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px",
    background: bg || "var(--bg2)", margin: "0", boxSizing: "border-box"});
  setTimeout(() => g.remove(), 800);
  return g;
}
