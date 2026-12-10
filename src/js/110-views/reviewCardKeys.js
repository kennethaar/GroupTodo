/* The letter keys of a review card (#508): answers, keyed by lower-case
   letter. A key it takes goes no further, so no shortcut of the app's own
   acts on it too. Enter is left to the focused button. */
function reviewCardKeys(answers) {
  return e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const act = e.key.length === 1 && answers[e.key.toLowerCase()];
    if (act) { e.preventDefault(); e.stopPropagation(); act(); }
  };
}
