/* #450 Weekly review in the sidebar. #503: it left Projects' switch, so the
   sidebar is now its one way in and it is always there; renderNav marks it
   only when it is due. It goes only when you hide it in Settings > Sidebar.
   review.nav and REVIEW_NAV.leaving are no longer used to take it away. */
function reviewInNav() {
  return true;
}
