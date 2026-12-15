/* The answer pasted into Catch up and the choices made on its changes (#516
   follow-up), kept on this device per area, so a reload or another area
   loses neither. With value ({answer, choices}), saved; with null, cleared;
   without, read. choices is one {choice, nextOn, why} per change, in order. */
function catchUpDraft(value) {
  const key = "catchup.draft:" + (V.space || "");
  if (value === null) { PREF.set(key, ""); return null; }
  if (value) { PREF.set(key, JSON.stringify(value)); return value; }
  try { return JSON.parse(PREF.get(key, "") || "null") || {answer: "", choices: null}; } catch (_) { return {answer: "", choices: null}; }
}
