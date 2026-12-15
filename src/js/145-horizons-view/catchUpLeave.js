/* Catch up's Leave out (#516 follow-up): your rules for what the AI is not to
   offer, one per line, kept per area, such as a reason given with Not an
   answer. Saved with value; read without. */
function catchUpLeave(value) {
  const key = "catchup.leave:" + (V.space || "");
  if (value !== undefined) PREF.set(key, String(value));
  return PREF.get(key, "") || "";
}
