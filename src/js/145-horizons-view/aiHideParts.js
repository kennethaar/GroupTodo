/* The texts that go into a prompt, names hidden in all of them alike, so the
   prompt's own words are never taken for a name: {parts, on, hid, linked, bare}.
   hid is [token, name] for each one hidden here, its short forms left out.
   Hidden names are those of space. real: the texts as they are. */
function aiHideParts(space, parts, recipient = "", real = false) {
  if (real) return {parts, on: false, hid: [], linked: new Set(), bare: new Set()};
  const keys = Object.keys(parts), sep = "\n\uE002\n", map = aiHideKeys();
  const r = inSpace(space, () => askHide(keys.map(k => parts[k]).join(sep), recipient, map)), hid = r.text.split(sep);
  aiHideKeep(r.used);
  return {parts: Object.fromEntries(keys.map((k, i) => [k, hid[i]])), on: true, linked: r.linked, bare: r.bare,
    hid: [...new Set([...r.used].map(t => t.replace(/[a-z]$/, "")))].map(t => [t, map.get(t)])};
}
