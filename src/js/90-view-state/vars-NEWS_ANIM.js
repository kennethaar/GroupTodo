/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.257.0#523": `
    cap | Notes, with the lines under it, in Simple
    say | Clarify Simple: one answer for a line and every line under it.
    # Examples here (book club, chapter twelve, cake tin, library hall,
    # winter tyres) are used by no other animation. The stage is 190px: at
    # most 6 lines at once. Every press comes right after a callout on it.
    + pg col
    + l0 ln > pg | Book club evening
    + l1 ln > pg | read chapter twelve next
    s l1 | margin-left:18px
    + l2 ln > pg | the cake tin goes back
    s l2 | margin-left:18px
    + l3 ln > pg | library hall in March
    s l3 | margin-left:18px
    + f row > pg
    s f | gap:6px;margin-top:6px
    + bn btn > f | Just a note  N
    + ba btn > f | Notes, with the 3 under it  0
    + bt btn pri > f | Something to do  T
    w 1500
    o o ba below
    w 1200
    o o ba below | New: the line and all 3 under it, in one go
    w 3800
    p ba
    - o
    - l0
    - l1
    - l2
    - l3
    + l4 ln > pg | Swap the winter tyres
    - ba
    w 1500
    say | One Undo takes all four back. All answers has it on 0 too.
    w 3500`,
};
