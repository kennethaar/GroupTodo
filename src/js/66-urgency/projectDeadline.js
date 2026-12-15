/* The deadline:: day on the page of the project a todo belongs to, or null. */
function projectDeadline(a) {
  if (!a.projectPath) return null;
  const props = inSpace(a.space, () => getPage(a.projectPath)?.props || {});
  return dateIn(props.deadline || "") || null;
}
