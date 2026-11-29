function setHelp(on) {
  HELP_SIDE = on ? "page" : null;
  if (on) HELP_HINT_NOW = null;
  else helpMarks(false);
  $("#pagePane").scrollTop = 0;
  drawSidePage();
  roundOfferDraw();
}
