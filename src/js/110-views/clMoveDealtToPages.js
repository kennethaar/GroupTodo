/* At start: the lines this device answered before the answers were kept on
   the day page are written there now, so a new copy or another device has
   them too (#95). What finds no page yet, such as a folder still loading,
   stays on the device and is tried again at the next start. */
function clMoveDealtToPages() {
  let keys;
  try { keys = JSON.parse(PREF.get("clarify.dealt", "") || "null")?.keys; } catch (_) { return; }
  if (!Array.isArray(keys) || !keys.length) return;
  const left = [];
  for (const k of keys) {
    const at = String(k).indexOf("|"), path = String(k).slice(0, at), words = String(k).slice(at + 1);
    let hit = null;
    if (at > 0 && V.pages.has(path)) walkBlocks(getPage(path).blocks, b => { if (!hit && plainTitle(b.title || "") === words) hit = b; });
    if (hit) clDeal(path, hit); else left.push(k);
  }
  PREF.set("clarify.dealt", left.length ? JSON.stringify({week: solWeek(), keys: left}) : "");
}
