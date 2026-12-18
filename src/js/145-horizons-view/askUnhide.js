/* The AI's answer with the names back. Inside a [[p/ ]] or [[o/ ]] tag a token
   is the name of the page, whatever form it is; on its own it is a tag again
   where the prompt had one. unknown: tokens no prompt used, and tokens that
   lost their #, so a wrong name is never saved in silence. linked, bare: from
   askHide. */
function askUnhide(text, map, {linked = new Set(), bare = new Set()} = {}) {
  const unknown = new Set(), names = [];   // names go in last, so one is never read as a token
  const put = words => "\uE000" + (names.push(words) - 1) + "\uE001";
  const swap = (s, as) => s.replace(askTokenRe(), (m, kind, n, letter) => {
    const whole = "#" + kind.toLowerCase() + n, t = whole + letter.toLowerCase();
    if (map.has(t) && map.has(whole)) return put(as(whole, t));
    unknown.add(t);
    return put(m);
  });
  const tag = whole => (whole.startsWith("#org") ? "o/" : "p/") + map.get(whole), taggable = /^#(?:person|org)\d+$/;
  const left = swap(String(text || "").replace(/\\#/g, "#").replace(/\[\[([^[\]]*)/g, (m, inner) => {
    const dir = /^\s*[po]\//i.test(inner), alone = /^\s*#\w+\s*$/.test(inner);
    return "[[" + swap(inner, (whole, t) => dir ? map.get(whole) : alone && taggable.test(whole) ? tag(whole) : map.get(t));
  }), (whole, t) => t === whole && linked.has(whole) ? "[[" + tag(whole) + "]]" : map.get(t));
  for (const [m] of left.matchAll(new RegExp("(?<![\\p{L}\\p{N}])(?:" + ASK_HIDE_KINDS + ")\\d{1,4}", "giu")))
    if (map.has("#" + m.toLowerCase()) && !bare.has(m.toLowerCase())) unknown.add(m);
  return {text: left.replace(/\uE000(\d+)\uE001/g, (_, i) => names[i]), unknown: [...unknown]};
}
