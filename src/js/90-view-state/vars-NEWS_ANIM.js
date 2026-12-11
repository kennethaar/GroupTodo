/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.248.0#567": `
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
  "1.244.0#546": `
    cap | Search inside attached files
    say | A word that is only in a file on a line now finds the line.
    # Examples here (heating engineer, boiler pressure, service report,
    # November) are used by no other animation. The stage is 190px: at most
    # 6 lines at once. Every press comes right after a callout on that part.
    + pg col
    + h h > pg | Flat upkeep
    + l1 ln task > pg
    + l1a > l1 | Call the heating engineer
    + l1b link > l1 | 📎 Service report.pdf
    w 1200
    o o l1b right
    w 1200
    o o l1b right | The file says the boiler pressure dropped
    w 3800
    - o
    k /
    w 900
    k
    - h
    - l1
    + f field > pg
    ty f | boiler pressure
    w 600
    k Enter
    w 700
    k
    + wl row > pg
    s wl | font-size:12px;gap:4px
    + wla quiet > wl | 1 PDF is not searched yet.
    + rb link > wl | Read it
    + h1 quiet > pg | RESULTS  0
    + e1 quiet > pg | No line has every word.
    w 1200
    o o rb right
    w 1200
    o o rb right | A PDF is read in a tab of its own, once
    w 4000
    p rb
    - o
    - wl
    - h1
    - e1
    + tb card > pg
    + tb1 h > tb | Reading PDFs for Search
    + tb2 quiet > tb | Reading Service report.pdf (1 of 1)…
    w 1800
    t tb1 | Done
    t tb2 | 1 PDF read. Search finds its words now.
    w 1800
    - tb
    + h1 quiet > pg | RESULTS  1
    + r1 ln task > pg | Call the heating engineer
    + x1 row > pg
    s x1 | margin-left:24px;font-size:12px;gap:4px
    + x1a quiet > x1 | 📎 Service report.pdf ·
    + x1b > x1 | …the
    + x1c mark > x1 | boiler
    + x1d mark > x1 | pressure
    + x1e > x1 | dropped twice in November…
    w 1200
    o o x1 below
    w 1500
    o o x1 below | New: which file, and its words around the find
    w 4500
    - o
    say | Text, Word, LibreOffice, PowerPoint and Excel files are read when attached; PDFs when you say Read.
    w 4500`,
  "1.243.0#545": `
    cap | Close matches in Search
    say | Search no longer leaves out a line that lacks one of your words.
    # Examples here (violin strings, recital, ukulele, Saturday) are used by
    # no other animation. The stage is 190px: at most 6 lines at once.
    + pg col
    + f field > pg
    ty f | violin strings
    w 600
    k Enter
    w 700
    k
    + h1 quiet > pg | RESULTS  1
    + r1 ln task > pg
    + r1a > r1 | Buy
    + r1b mark > r1 | violin
    + r1c mark > r1 | strings
    + r1d > r1 | before the recital
    + h2 quiet > pg | CLOSE MATCHES  2 · most of the words
    + c1 ln task > pg
    + c1a > c1 | Spare
    + c1b mark > c1 | strings
    + c1c > c1 | for the ukulele
    + c2 ln > pg
    + c2a mark > c2 | Violin
    + c2b > c2 | lesson moves to Saturday
    w 1200
    o o h2 below
    w 1500
    o o h2 below | New: lines with most of your words, under the results
    w 4200
    o o c1b right
    w 1200
    o o c1b right | The words each line has are marked
    w 4200
    - o
    say | When no line has every word, Results says so and the close matches come right under it.
    - r1
    - c1
    - c2
    - h1
    - h2
    t f |
    w 600
    ty f | violin recital Saturday
    w 600
    k Enter
    w 700
    k
    + h1 quiet > pg | RESULTS  0
    + e1 quiet > pg | No line has every word.
    + h2 quiet > pg | CLOSE MATCHES  2 · most of the words
    + c1 ln task > pg
    + c1a > c1 | Buy
    + c1b mark > c1 | violin
    + c1c > c1 | strings before the
    + c1d mark > c1 | recital
    + c2 ln > pg
    + c2a mark > c2 | Violin
    + c2b > c2 | lesson moves to
    + c2c mark > c2 | Saturday
    w 1200
    o o e1 below
    w 1200
    o o e1 below | Never a dead end
    w 4000
    - o
    w 1500`,
  "1.241.0#543": `
    cap | Save a talk as an Impress file
    say | Present ▾ now saves the whole talk as a file for LibreOffice Impress.
    # Examples here (harbour festival, ferry, lanterns, volunteers) are used by
    # no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + hd row > pg
    + h h > hd | Harbour festival
    + pr btn > hd | ▶ Present
    + mo btn > hd | ▾
    + l1 ln > pg | Ferry times
    + l2 ln > pg | Lanterns at dusk
    + l3 ln > pg | Thank the volunteers
    w 1500
    o o mo below
    w 1500
    o o mo below | ▾ opens the options for presenting
    w 3600
    p mo
    - o
    - l1
    - l2
    - l3
    + m menu > pg
    + i1 item > m | With presenter window
    + i2 item > m | Full screen in this tab
    + i3 item > m | Count down to the start…
    + i4 item > m | Save as Impress file (.odp)
    + i5 item > m | Save as PowerPoint file (.pptx)
    w 1200
    o o i4 right
    w 1500
    o o i4 right | New: the whole talk as a file
    w 4200
    p i4
    - o
    - m
    + cd card > pg
    + c1 h > cd | Saved: Harbour festival.odp
    + c2 quiet > cd | 4 slides, in your downloads.
    w 1500
    o o cd below
    w 1500
    o o cd below | A tab of its own writes it, then says what it saved
    w 4500
    - o
    say | Open it in Impress: each click lights what it lights here, and the words stay words you can edit.
    w 1500
    o o c1 below | Your notes come along as speaker notes
    w 4800
    - o`,
  "1.240.0#274": `
    cap | Copy a line with every line below it
    say | A line with lines under it can now be copied whole, from its ☰ menu.
    # Examples here (birthday picnic, lemon cake, cousins, folding chairs) are
    # used by no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + l1 ln task > pg | Plan the birthday picnic
    + g1 chip > l1 | #Summer
    + m1 btn > pg | ☰
    s m1 | position:absolute;top:4px;left:0
    s l1 | margin-left:30px
    + l2 ln > pg | Bake the lemon cake
    s l2 | margin-left:52px
    + l3 ln task > pg | Invite the cousins
    s l3 | margin-left:52px
    + l4 ln > pg | Note any allergies
    s l4 | margin-left:74px
    + l5 ln > pg | Borrow folding chairs
    s l5 | margin-left:52px
    w 1500
    o o l1+l2+l3+l4+l5 right
    w 1500
    o o l1+l2+l3+l4+l5 right | A line, and the lines under it
    w 3900
    o o m1 below
    w 1500
    o o m1 below | ☰ opens the line's menu
    w 3300
    p m1
    - o
    + m menu > pg
    s m | top:34px;left:0
    + i1 item > m | Copy embed
    + i2 item > m | Copy text
    + i3 item > m | Copy with lines below
    + i4 item > m | Refile
    w 1200
    o o i3 right
    w 1500
    o o i3 right | New: the line and every line under it
    w 4200
    p i3
    - o
    - m
    + cp quiet > pg | Copied with the lines below.
    w 2200
    - l1
    - l2
    - l3
    - l4
    - l5
    - cp
    say | Paste it in a mail or another app: the same lines, as plain bullets.
    + cd card > pg
    + p1 > cd | - TODO Plan the birthday picnic
    s p1 | white-space:pre;font-family:var(--mono);font-size:12px
    + p2 > cd |   - Bake the lemon cake
    s p2 | white-space:pre;font-family:var(--mono);font-size:12px
    + p3 > cd |   - TODO Invite the cousins
    s p3 | white-space:pre;font-family:var(--mono);font-size:12px
    + p4 > cd |     - Note any allergies
    s p4 | white-space:pre;font-family:var(--mono);font-size:12px
    + p5 > cd |   - Borrow folding chairs
    s p5 | white-space:pre;font-family:var(--mono);font-size:12px
    w 1500
    o o cd right
    w 1500
    o o cd right | Each level two spaces deeper
    w 4200
    o o p1 right
    w 1500
    o o p1 right | Its state comes along. #tags and properties stay behind
    w 5100
    - o`,
  "1.239.0#536": `
    cap | Chores: the next round goes in wherever you tick
    say | Tick a chore on any page, and its next round is set up at once.
    # Examples here (bathroom floor, freezer, Jonas) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Week 49
    + c1 ln task > pg | Mop the bathroom floor
    + x1 chip > c1 | @home/bathroom
    + r1 chip > c1 | ↻ weekly
    + c2 ln task > pg | Defrost the freezer
    + x2 chip > c2 | @home/kitchen
    + r2 chip > c2 | ↻ every 3 months
    w 1500
    o o c1 right
    w 1500
    o o c1 right | Tick it off, here on the week page
    w 3900
    p c1
    c c1 +done
    - o
    + t1 row > pg
    + tt quiet > t1 | ✓ Mop the bathroom floor · next Mon 7 Dec, Jonas
    + u btn > t1 | Undo
    w 900
    o o t1 below
    w 1500
    o o t1 below | The next round is in, for whose turn it is. Undo takes both back
    w 5100
    - o
    - t1
    say | A chore you sometimes skip can ask each time instead.
    o o r2 right
    w 1500
    o o r2 right | Its ↻ opens Repeats
    w 3600
    p r2
    - o
    - h
    - c1
    - c2
    + dt h > pg | Repeats
    + dq quiet > pg | How often
    + dp row > pg
    + d0 btn > dp | Never
    + d1 btn > dp | Daily
    + d2 btn > dp | Every weekday
    + d3 btn > dp | Weekly
    + d4 btn > dp | Monthly
    + d5 btn > dp | Yearly
    + d6 btn on > dp | Custom…
    + pv quiet > pg | “every 3 months” — next Tue 2 Mar, Tue 1 Jun, Wed 1 Sep
    + ab ln box > pg | Ask each time before the next one goes in
    + dr row > pg
    + dc btn > dr | Cancel
    + sv btn pri > dr | Save
    w 1200
    o o ab right
    w 1500
    o o ab right | New: tick Ask each time
    w 3900
    p ab
    c ab +done
    s ab | text-decoration:none;color:var(--fg)
    w 900
    o o sv right
    w 1500
    o o sv right | And Save
    w 2700
    p sv
    - o
    - dt
    - dq
    - dp
    - pv
    - ab
    - dr
    + h2 h > pg | Week 49
    + m2 ln task done > pg | Mop the bathroom floor
    + v2 chip > m2 | @home/bathroom
    + e2 ln task > pg | Defrost the freezer
    + y2 chip > e2 | @home/kitchen
    + z2 chip > e2 | ↻ every 3 months
    w 1200
    say | Ticked, that one asks Again?, and waits until you answer.
    o o e2 right
    w 1500
    o o e2 right | Tick it off
    w 3000
    p e2
    c e2 +done
    - o
    + ag col > pg
    + ah row > ag
    + at h > ah | Again?
    + ax quiet > ah | ✕
    + a1 quiet > ag | “Defrost the freezer” repeats every 3 months. Put the next one on Tue 2 Mar?
    + ar row > ag
    + al btn > ar | Leave it
    + ay btn pri > ar | Yes, Tue 2 Mar
    w 900
    o o ag below
    w 1500
    o o ag below | It stays until you answer, so no round is lost
    w 4500
    o o ay right
    w 1500
    o o ay right | Yes puts it in
    w 3000
    p ay
    - o
    - ag
    + nx quiet > pg | ✓ Defrost the freezer · next Tue 2 Mar
    w 900
    o o nx right
    w 1500
    o o nx right | In for Tue 2 Mar
    w 3600
    - o`,
  "1.238.0#523": `
    cap | The review steps start in Simple
    say | Clarify, Review actions, Review projects and the calendar now start in Simple: one question at a time.
    # Examples here (dry cleaning, October) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + sw row > pg
    + sa btn > sw | All answers
    + ss btn pri > sw | Simple
    + nt row > pg
    + nts quiet > nt | This step starts in Simple now: one question at a time. To see every answer at once, press All answers.
    + nx btn > nt | ✕
    + dh h > pg | Tuesday, October 6
    + l ln lit > pg | Collect the dry cleaning
    + r row > pg
    + n btn > r | ✎ Just a note
    + t btn pri > r | ⚡ Something to do
    w 1500
    o o ss right
    w 1500
    o o ss right | Simple is where each step starts
    w 4200
    o o nt below
    w 1500
    o o nt below | Used All answers before? This is said once, beside the switch
    w 5400
    o o sa right
    w 1500
    o o sa right | Every answer at once is one press away
    w 4500
    p sa
    - o
    - nt
    - r
    c sa +pri
    c ss -pri
    s sa | background:var(--accent);color:#fff;border-color:var(--accent)
    say | All answers: every kind of answer for the line, side by side.
    + g1 quiet > pg | Something to do: To do · Waiting for · Project
    + g2 quiet > pg | Not now: Someday/maybe · Idea to explore
    + g3 quiet > pg | Nothing to do: Done already · Leave it as a note · …
    w 1500
    o o g1+g2+g3 right
    w 1500
    o o g1+g2+g3 right | All the answers, as before
    w 4200
    o o sw right
    w 1500
    o o sw right | Remembered: this step opens this way next time
    w 4800
    - o`
};
