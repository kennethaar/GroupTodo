/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.259.0#568": `
    cap | Use GroupToDo as an app
    say | Its own window and icon, installed from the list or from Settings.
    # No example lines here: only the app's own labels. The stage is 190px.
    # Every press comes right after a callout on that same part. The last
    # question is the browser's own, so it is drawn plain.
    + pn card
    s pn | width:310px
    + hd h > pn | Getting started
    + r1 row > pn
    s r1 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r1a > r1 | Bring notes from another app
    + r1b btn > r1 | Open
    + r2 row > pn
    s r2 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r2a > r2 | Use as an app
    + r2b btn > r2 | Install or open
    + r3 row > pn
    s r3 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r3a > r3 | Write a line and press Enter
    + r3b btn > r3 | Go
    w 1500
    o o r2b below
    w 1200
    o o r2b below | New: GroupToDo in a window of its own
    w 3600
    p r2b
    - o
    c pn +gone
    + dl card
    s dl | width:250px;margin:14px auto 0;box-shadow:var(--shadow)
    + dh h > dl | Install app
    + dn > dl | GroupToDo
    + db row > dl
    s db | margin-top:12px;justify-content:flex-end
    + dy btn pri > db | Install
    + dc btn > db | Cancel
    w 1500
    o o dy below | Your browser asks first
    w 3200
    p dy
    - o
    c dl +gone
    + wn win
    s wn | width:310px
    + wb bar > wn | GroupToDo
    + wt h > wn | Journal
    s wt | padding:8px 12px 44px
    w 1500
    o o wb below | No tabs, no address bar
    w 3400
    - o
    say | Back in the browser? Press Install or open in Settings to open it again.
    w 4500`,
  "1.258.1#567": `
    cap | Play a recording from a time
    say | A ▶ time on a line plays its recording from there, as in a video.
    # Examples here (allotment, rain barrel, seed potatoes, compost bin) are
    # used by no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + h h > pg | 🎙 08:14 Allotment · rain barrel · seeds
    + l1 ln task > pg
    + l1a > l1 | Empty the rain barrel
    + l1b link > l1 | ▶ 0:04
    + l2 ln task > pg
    + l2a > l2 | Order seed potatoes
    + l2b link > l2 | ▶ 0:11
    + l3 ln task > pg
    + l3a > l3 | Mend the compost bin lid
    + l3b link > l3 | ▶ 0:19
    w 1200
    o o l2b right
    w 1200
    o o l2b right | New: where in the recording you said it
    w 3800
    p l2b
    - o
    s l2b | font-weight:700;text-decoration:underline
    + bar row > pg
    s bar | gap:10px;align-items:center;padding:4px 10px;border:1px solid var(--border);border-radius:12px;font-size:12px
    + bp > bar | ⏸
    + bl > bar
    s bl | display:inline-block;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent) 40%,var(--border) 40%)
    + bt quiet > bar | 0:11 / 0:27
    + bx btn > bar | ✕
    w 1200
    o o bar above | It plays from 0:11, in a player at the bottom
    w 4200
    - o
    o o l3b right | Another time jumps there
    w 3400
    p l3b
    - o
    s l2b | font-weight:400;text-decoration:none
    s l3b | font-weight:700;text-decoration:underline
    t bt | 0:19 / 0:27
    s bl | display:inline-block;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent) 70%,var(--border) 70%)
    w 2500
    o o bx left | ✕ closes the player
    w 3200
    p bx
    - o
    - bar
    s l3b | font-weight:400;text-decoration:none
    say | A recording dropped on a line plays from the start instead of downloading.
    w 4000`,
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
