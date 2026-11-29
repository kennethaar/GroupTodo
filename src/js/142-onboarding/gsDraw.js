/* After every redraw: the checklist in the sidebar, the rule card for the
   page, then the page's first-visit offer, which waits while a card talks. */
function gsDraw(linkWait) {
  gsLaunchDraw();
  const c = $("#content");
  const card = !linkWait && !folderAwayShown() ? gsRuleCard() : null;
  if (card) gsUnderTitle(c, card);
  roundOfferDraw();
}
