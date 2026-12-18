/* Who each token is, for every prompt made on this device: #person3 is the same
   person in all of them, so an answer fits after a reload, or with one more
   name in the text (#345). On this device only, never in the vault. Another
   window may have added names, so what is stored is read again when it has
   changed. The oldest go when there are very many, but none in used. */
const AI_HIDE_MAX = 3000;
let AI_HIDE_KEYS = null, AI_HIDE_RAW = null;
const aiHideKeys = () => {
  const raw = PREF.get("ai.hide.keys") || "[]";
  if (AI_HIDE_KEYS && raw === AI_HIDE_RAW) return AI_HIDE_KEYS;
  AI_HIDE_RAW = raw;
  AI_HIDE_KEYS = AI_HIDE_KEYS || new Map();
  try { for (const [t, words] of JSON.parse(raw)) if (!AI_HIDE_KEYS.has(t)) AI_HIDE_KEYS.set(t, words); } catch (_) { /* unreadable: start again */ }
  return AI_HIDE_KEYS;
};
const aiHideKeep = used => {
  const need = new Set([...used].flatMap(t => [t, t.replace(/[a-z]$/, "")]));
  for (const t of [...AI_HIDE_KEYS.keys()]) { if (AI_HIDE_KEYS.size <= AI_HIDE_MAX) break; if (!need.has(t)) AI_HIDE_KEYS.delete(t); }
  AI_HIDE_RAW = JSON.stringify([...AI_HIDE_KEYS]);
  PREF.set("ai.hide.keys", AI_HIDE_RAW);
};
