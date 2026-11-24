/* ---------- to Excel ----------
   A CSV is the one table every spreadsheet opens without asking, so that is
   what leaves. Excel splits on the machine's list separator, which is a
   semicolon wherever the decimal mark is a comma (Norway, Sweden, most of
   Europe), so the file uses whichever this machine would expect, and it starts
   with a byte-order mark so that æøå arrive as æøå and not as mojibake. */
function csvSeparator() {
  // Excel reads the computer's own language, not the app's (#499).
  try { return (1.5).toLocaleString(undefined).includes(",") ? ";" : ","; } catch (_) { return ","; }
}
