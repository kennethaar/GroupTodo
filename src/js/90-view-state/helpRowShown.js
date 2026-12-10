/* A legend row marked {only: true} is there only while its thing is on the
   screen: the row for one mode of a switch speaks of that mode alone (#508).
   Read away from its screen, the topic shows every row. */
function helpRowShown(id, row) {
  return !(row[2] && row[2].only) || !helpOnScreen(id) || !!helpFind(row[0]);
}
