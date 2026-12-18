/* What is new, for a toast: each thing's first sentence, which says what it
   is, under its head, which says where it lives ("Weekly review"): the
   sentence alone often does not say which page it means. */
function newsHeads(entries) {
  return entries.flatMap(e => e.items).map(x => ({head: x.head, lead: x.lead}));
}
