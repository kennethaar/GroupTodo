/* Is this level of Your toolkit on (#497)? Lists always is. */
function kitOn(id) {
  return id === "lists" || !!kitState()[id];
}
