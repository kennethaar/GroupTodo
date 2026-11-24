/* What a level that is off takes away is said on the body, so CSS can hide
   its buttons wherever they are drawn: kit-no-outline, kit-no-present (#497). */
function applyKit() {
  for (const l of [...KIT_LEVELS, ...KIT_ADDONS])
    document.body.classList.toggle("kit-no-" + l.id, !kitOn(l.id));
}
