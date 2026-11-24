/* Is this level of Your toolkit on (#497)? Lists always is. */
function kitOn(id) {
  const k = kitState();
  // An add-on you never set follows the vault: Book is on where there is a book.
  if (id === "book" && k.book === undefined) return hasBook();
  return id === "lists" || !!k[id];
}
