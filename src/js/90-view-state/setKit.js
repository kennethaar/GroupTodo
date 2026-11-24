/* Turn a level of Your toolkit on or off (#497), then show the app as it now is. */
function setKit(id, on) {
  if (id === "lists") return;
  const k = Object.assign({}, kitState(), {[id]: !!on});
  PREF.set("kit", JSON.stringify(k));
  applyKit();
  renderNav();
  render();
}
