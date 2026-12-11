/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.247.0#555": `
    cap | The Report opens on projects
    say | The Report now lists the projects worked on, not each task.
    # Examples here (greenhouse, choir concert, yearly tax return, bicycle
    # shed) are used by no other animation. The stage is 190px: at most
    # 6 lines at once. Every press comes right after a callout on that part.
    + pg col
    + f row > pg
    s f | gap:6px
    + fw field > f | Month
    + sgt btn > f | Tasks
    + sgp btn pri > f | Projects
    + s1 quiet > pg | 3 projects worked on · 1 finished · 9 tasks done
    w 1200
    o o sgp below
    w 1200
    o o sgp below | New: the Report opens on Projects
    w 3800
    - o
    + hf quiet > pg | FINISHED  1
    + r1 ln > pg | Yearly tax return
    + r1s quiet > pg | ✓ Finished 2 Dec
    s r1s | margin-left:14px;font-size:12px
    w 1200
    o o r1+r1s right
    w 1200
    o o r1+r1s right | Finished: the day it closed
    w 3800
    - o
    - hf
    - r1
    - r1s
    + hg quiet > pg | STILL GOING  2
    + r2 ln > pg | Greenhouse frame
    + r2s row > pg
    s r2s | margin-left:14px;font-size:12px;gap:6px;align-items:center
    + r2b > r2s
    s r2b | display:inline-block;width:60px;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--ok) 60%,var(--border) 60%)
    + r2t quiet > r2s | 6 done · 4 to do
    + r3 ln > pg | Choir spring concert
    + r3s row > pg
    s r3s | margin-left:14px;font-size:12px;gap:6px;align-items:center
    + r3b > r3s
    s r3b | display:inline-block;width:60px;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--ok) 25%,var(--border) 25%)
    + r3t quiet > r3s | 2 done · 6 to do
    w 1200
    o o r2s right
    w 1200
    o o r2s right | Still going: done, and what is left
    w 4200
    - o
    o o sgt below
    w 1200
    o o sgt below | Tasks shows each task, as before
    w 3200
    p sgt
    - o
    c sgt +pri
    c sgp -pri
    - s1
    - hg
    - r2
    - r2s
    - r3
    - r3s
    + t1 ln task > pg | Glue the bicycle shed hinges
    + t2 ln task > pg | Print the concert programme
    w 1500
    say | Copy as text and Export to Excel give the list you see.
    w 3500`,
};
