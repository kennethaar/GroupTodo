/* A date as Outlook writes it, in whatever language it ran in: 2026-11-28,
   28.11.2026, 28/11/2026 or 11/28/2026. Day first, as most of the world
   writes it; month first when the second number is over 12, or when the file
   shows it writes month first (monthFirst). ISO, or "" for no date. */
function todoDate(s, monthFirst = false) {
  const t = trim(String(s || ""));
  if (!t) return "";
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  if (m) return m[1] + "-" + m[2].padStart(2, "0") + "-" + m[3].padStart(2, "0");
  m = /^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/.exec(t);
  if (!m) return "";
  let a = +m[1], b = +m[2], y = +m[3];
  if (y < 100) y += 2000;
  const mf = b > 12 || (monthFirst && a <= 12);
  const day = mf ? b : a, month = mf ? a : b;
  if (month < 1 || month > 12 || day < 1 || day > 31) return "";
  return y + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
}
