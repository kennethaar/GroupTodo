// A page's guide goes under its title, in the page, never over it.
function gsUnderTitle(c, node) {
  const head = c.querySelector(".todayhead, .vhead");
  if (head) head.after(node); else c.prepend(node);
}
