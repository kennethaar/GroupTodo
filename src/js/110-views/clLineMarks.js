// The marks in a day page's clarified_lines:: (#95).
function clLineMarks(page) {
  return new Set(String(page?.props?.clarified_lines || "").split(/[\s,]+/).filter(Boolean));
}
