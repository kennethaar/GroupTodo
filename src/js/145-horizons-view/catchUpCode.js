// A new code for a Catch up prompt (#516 follow-up): four letters and digits that are easy to tell apart.
function catchUpCode() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({length: 4}, () => abc[Math.floor(Math.random() * abc.length)]).join("");
}
