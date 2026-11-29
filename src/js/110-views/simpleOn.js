/* Is a review step in Simple? Simple unless All answers was pressed (v1.238.0). */
function simpleOn(pref) {
  return PREF.get(pref, "1") !== "";
}
