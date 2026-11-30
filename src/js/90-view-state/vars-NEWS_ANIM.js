/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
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
    - o`,
  "1.237.0#534": `
    cap | Calendar, Simple: two weeks back, four ahead
    say | The calendar step can be Simple too: six weeks in a strip, then one meeting at a time.
    # Examples here (broker, Lisbon…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + st row > pg
    + w1 chip > st | W10
    + w2 chip acc > st | W11
    s w2 | background:var(--accent);color:#fff;border-color:var(--accent)
    + w3 chip > st | W12
    + w4 chip > st | W13
    + w5 chip > st | W14
    + w6 chip > st | W15
    + h h > pg | Thursday 12 March
    + m1 ln dim > pg | 09:00 Team stand-up
    + m2 ln lit > pg | 14:00 Insurance review with the broker
    + q quiet > pg | Anything left to do from it?
    + r row > pg
    + n btn > r | Nothing
    + t btn pri > r | A to do
    w 1500
    o o st below
    w 1500
    o o st below | Two weeks back, four ahead. The week asked about is marked
    w 5100
    o o m2 right
    w 1500
    o o m2 right | Back: each meeting, its notes left out
    w 4200
    o o t below
    w 1500
    o o t below | Something came out of it? Type the to do
    w 4200
    p t
    - o
    - q
    - r
    + f field > pg
    ty f | Send the broker the meter photos
    k Enter
    w 700
    k
    - f
    + k1 ln task > pg | Send the broker the meter photos
    s k1 | margin-left:22px
    w 900
    o o k1 right
    w 1500
    o o k1 right | A to do, under the meeting
    w 3900
    - o
    say | Then ahead: each week asks if anything needs preparing.
    - m1
    - m2
    - k1
    c w2 -acc
    s w2 | background:none;color:var(--fg2);border-color:var(--border2)
    c w3 +acc
    s w3 | background:var(--accent);color:#fff;border-color:var(--accent)
    t h | 16 to 22 March
    + a1 ln > pg | Tue 19:00 Parents' evening
    + a2 ln > pg | Fri 07:30 Flight to Lisbon
    + q2 quiet > pg | Anything to prepare for this week?
    + r2 row > pg
    + n2 btn > r2 | Nothing
    + t2 btn pri > r2 | A to do
    w 1500
    o o w3+h right
    w 1500
    o o w3+h right | The week and what is on it
    w 3900
    o o n2 below
    w 1500
    o o n2 below | Nothing to get ready? On to the next week
    w 4200
    p n2
    - o
    c w3 -acc
    s w3 | background:none;color:var(--fg2);border-color:var(--border2)
    c w4 +acc
    s w4 | background:var(--accent);color:#fff;border-color:var(--accent)
    t h | 23 to 29 March
    - a1
    - a2
    - q2
    - r2
    + e quiet > pg | No meetings on the calendar.
    + q4 quiet > pg | Anything to prepare for this week?
    + r4 row > pg
    + n4 btn > r4 | Nothing
    + t4 btn pri > r4 | A to do
    w 2500`,
  "1.236.0#533": `
    cap | Review projects, Simple: what done looks like, then Someday or Active
    say | Review projects can be Simple too: one project at a time, with its page.
    # Examples here (allotment, compost, seed potatoes…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Allotment plot
    + nb chip acc > h | New from Clarify
    s nb | display:inline-block;width:auto;margin-left:8px;vertical-align:2px
    + l1 ln > pg | Turn the compost
    + l2 ln > pg | Order seed potatoes
    + l3 ln > pg | Fix the gate latch
    + q quiet > pg | What does done look like?
    + f field > pg
    w 1500
    o o h right
    w 1500
    o o h right | New projects from Clarify come first
    w 4200
    o o l1+l2+l3 right
    w 1500
    o o l1+l2+l3 right | Its page, to scroll for the context
    w 4200
    o o q+f right
    w 1500
    o o q+f right | First: what does done look like?
    w 4200
    - o
    ty f | Beds dug, seeded and watered
    k Enter
    w 700
    k
    - q
    - f
    + o2 quiet > pg | Done when: Beds dug, seeded and watered
    + r row > pg
    + n btn > r | Someday
    + t btn pri > r | Active
    say | Enter keeps it. Then one question: Someday, or Active?
    w 1200
    o o t right
    w 1500
    o o t right | Active: on this week
    w 3900
    p t
    - o
    - h
    - l1
    - l2
    - l3
    - o2
    - r
    say | It is marked reviewed, and the next project comes.
    + h2 h > pg | Loft insulation
    + x1 ln > pg | Measure the joists
    + x2 ln > pg | Hire a skip for the old boards
    + o3 quiet > pg | Done when: Warm loft, boarded over
    + r3 row > pg
    + n3 btn > r3 | Someday
    + t3 btn pri > r3 | Active
    + lt quiet > pg | ✓ Last: “Allotment plot” → Active · Undo that
    w 1200
    o o o3+r3 right
    w 1500
    o o o3+r3 right | It knows what done looks like, so only its status is asked
    w 5100
    - x1
    - x2
    o o lt right
    w 1500
    o o lt right | What the last answer did, and Undo
    w 4200
    - o`,
  "1.235.0#532": `
    cap | Review actions, Simple: only what is missing
    say | Review actions can be Simple: one action at a time, in its page, and only what it lacks is asked.
    # Examples here (electrician, fuse box, water pipes) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Holiday cottage
    + a ln dim > pg | Drain the water pipes
    + b ln lit > pg | the electrician about the fuse box
    + q quiet > pg | Missing: a verb · then a context
    + r row > pg
    + n btn > r | Another verb…
    + t btn pri > r | Ask: “Ask the electrician about the fuse box”
    w 1500
    o o b right
    w 1500
    o o b right | The action, lit in its page
    w 3900
    o o q right
    w 1500
    o o q right | Only what it lacks: a verb, then a context
    w 4500
    o o t below
    w 1500
    o o t below | T: the likeliest, shown as the line will read
    w 4500
    p t
    - o
    t b | Ask the electrician about the fuse box
    t q | Missing: a context
    t n | Another context…
    t t | @computer
    w 1500
    o o n below
    w 1500
    o o n below | N: another, from a short list
    w 3900
    p n
    - o
    + m menu > pg | Another context
    s m | top:60px;left:40px
    + m1 item > m | @calls
    + m2 item > m | @errands
    + m3 item > m | @home
    + m4 item quiet > m | New context…
    w 1200
    o o m1 right
    w 1500
    o o m1 right | The one that fits
    w 3600
    p m1
    - o
    - m
    + bc chip ctx > b | @calls
    - q
    - r
    + lt quiet > pg | ✓ Last: “the electrician about the fuse box” → @calls · Undo that
    c b -lit +dim
    c a +lit -dim
    + q3 quiet > pg | Missing: a context
    say | Both are written on the line. The next action without a context is asked.
    w 1500
    o o a+q3 right
    w 1500
    o o a+q3 right | It has its verb, so only the context is asked
    w 4500
    - o
    w 300
    o o lt right
    w 1500
    o o lt right | What the last answer did, and Undo
    w 4500
    - o`,
  "1.233.0#540": `
    cap | Getting started: learn each page by using it
    say | Getting started sits at the foot of the sidebar: a short list of first jobs.
    # Examples here (piano tuner) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on the same button, and the way from page to page is shown.
    + pg col
    + lb btn > pg | Getting started · 0 of 10
    s lb | align-self:flex-start
    w 1500
    o o lb right
    w 1500
    o o lb right | 10 first jobs. Click to see them
    w 4200
    p lb
    - o
    - lb
    say | One job for each page. Each one ticks itself when you do it.
    + h h > pg | Getting started
    + i ln box > pg | Bring notes from another app
    + io btn > i | Open
    + ix btn > i | ✕
    + a ln box > pg | Write a line and press Enter
    + ag btn > a | Go
    + b ln box > pg | Tick an action off
    + bg btn > b | Go
    + c ln box > pg | Chase one: ask for an update
    + cg btn > c | Go
    w 1500
    o o i right
    w 1500
    o o i right | First, if you have notes in another app. ✕ if not
    w 5100
    o o a+ag right
    w 1500
    o o a+ag right | Go opens the page where the job is done
    w 4800
    p ag
    - o
    - h
    - i
    - a
    - b
    - c
    say | The first time you open a page, it offers to show you round.
    + dn h > pg | ‹  Monday 7 December  ›
    + rq quiet > pg | This is your Journal. Due tasks are on top. Write your day below.
    + rr row > pg
    + rn btn > rr | Not now
    + rs btn pri > rr | Show me round (3 parts)
    w 1500
    o o rs below
    w 1500
    o o rs below | Lights up the page's parts, one at a time
    w 4500
    p rs
    - o
    - rq
    - rr
    + du chip > pg | Due 2 · late 1
    s du | align-self:flex-start
    + jh quiet > pg | Work
    w 900
    o o dn below
    w 1500
    o o dn below | 1 of 3 · The day. Step back or forward, or tap the date.
    w 5100
    o o du right
    w 1500
    o o du right | 2 of 3 · Due and late: open, done and late counts.
    w 5100
    o o jh right
    w 1500
    o o jh right | 3 of 3 · One journal per area.
    w 4200
    - o
    say | Now the job itself: write a line and press Enter.
    + l1 ln > pg
    ty l1 | Book the piano tuner
    k Enter
    w 700
    k
    + l2 ln > pg
    + lb btn > pg | Getting started · 1 of 10
    s lb | align-self:flex-start;margin-top:6px
    w 1200
    o o lb right
    w 1500
    o o lb right | Counted: 1 of 10. Open the list again
    w 4500
    p lb
    - o
    - dn
    - du
    - jh
    - l1
    - l2
    - lb
    say | Write a line is ticked. Nothing to press. The next job is waiting.
    + h h > pg | Getting started
    + i ln box > pg | Bring notes from another app
    + io btn > i | Open
    + ix btn > i | ✕
    + a ln box done > pg | Write a line and press Enter
    + ad quiet > a | Done · Journal
    s ad | text-decoration:none;display:inline-block;margin-left:8px
    + b ln box > pg | Tick an action off
    + bg btn > b | Go
    + sec quiet > pg | Lines inside lines
    + r1 ln box > pg | Tab puts a line under the one above
    + r1s btn > r1 | Show
    w 1500
    o o a right
    w 1500
    o o a right | Done when you did it, and it says where
    w 4500
    o o sec+r1 right
    w 1500
    o o sec+r1 right | The four outline rules. Show plays each on its page
    w 5400
    - o`,
  "1.232.0#539": `
    cap | Weekly review: a checklist inside a step
    say | Some steps cover several places. Papers means the tray, your notebook, your wallet.
    # Examples here (glovebox, tray, wallet…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + b ln > pg | 2  Papers
    + sl col > pg
    + s1 ln box > sl | Inbox tray
    + s2 ln box > sl | Notebook or paper journal
    + s3 ln box > sl | Wallet and pockets
    s sl | margin-left:22px
    + ad btn > pg | + Add a substep
    s ad | margin-left:22px;align-self:flex-start
    + c ln > pg | 3  Phone messages
    + cc chip > c | 0 of 3
    w 1500
    o o b+s1+s2+s3 right
    w 1500
    o o b+s1+s2+s3 right | The step you are on shows its checklist
    w 4200
    say | Tick each place as you clear it.
    o o s1 right
    w 1500
    o o s1 right | Tick a place once it is clear
    w 3600
    p s1
    c s1 +done
    w 600
    o o s2 right
    w 1200
    o o s2 right | And the next one
    w 2700
    p s2
    c s2 +done
    w 900
    - o
    say | A place missing? Add it. It is there next week too.
    o o ad right
    w 1500
    o o ad right | A new line on this step's list
    w 3900
    p ad
    - o
    - c
    + s4 ln box > sl
    ty s4 | Glovebox
    w 900
    - ad
    say | Tick the rest. The last box ticks the step itself.
    o o s3 right
    w 1500
    o o s3 right | Tick the rest
    w 2700
    p s3
    c s3 +done
    w 600
    o o s4 right
    w 1200
    o o s4 right | The last box
    w 2700
    p s4
    c s4 +done
    w 500
    c b +done
    o o b right
    w 1200
    o o b right | And the step is ticked with it
    w 3600
    - o
    + c2 ln > pg | 3  Phone messages
    + cc2 chip > c2 | 0 of 3
    w 1200
    o o c2 right
    w 1500
    o o c2 right | Next up, with how far its list has come
    w 4500
    - o`,
  "1.231.0#537": `
    cap | Weekly review: the step you are on stays on screen
    say | The weekly review is a list of steps. Some steps open another page to do the work.
    # The stage waits for Play, so the headline and this intro are read first.
    # Each callout: the part first, to read it (1.5 s), then its words
    # (1.5 s + 0.3 s a word).
    + pg col
    + h h > pg | Weekly review
    + a ln done > pg | 4  Downloads folder
    + b ln > pg | 5  Clarify: what on your day pages is a to do?
    + bn quiet > pg | Each loose line, one at a time.
    + r row > pg
    + bb btn > r | Clarify day pages ›
    w 1500
    o o b+bn right
    w 1500
    o o b+bn right | You are on step 5 of 14
    w 3600
    o o bb right
    w 1500
    o o bb right | Opens Clarify, where you sort the lines
    w 3600
    p bb
    - o
    - h
    - a
    - b
    - bn
    - r
    say | Until now, that button took you away from the review. Now the step stays on top while you work.
    + s card > pg
    s s | background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 25%,transparent)
    + sk quiet > s | Weekly review · 5 of 14
    + st > s | Clarify: what on your day pages is a to do?
    + sr row > s
    + sb btn > sr | ‹ Review
    + sd btn pri > sr | Done, next step
    + h2 h > pg | Clarify
    + j1 ln lit > pg | Call the dentist
    w 1500
    o o st+sk right
    w 1500
    o o st+sk right | The step you are on, and how far you have come
    w 4800
    - o
    say | Do the step here, as always.
    o o j1 right
    w 1500
    o o j1 right | Sort each line
    w 3600
    c j1 -lit +task
    w 1200
    say | Done, next step ticks step 5 and opens step 6.
    o o sd below
    w 1500
    o o sd below | Ticks this step and opens the next
    w 4200
    p sd
    - o
    t sk | Weekly review · 6 of 14
    t st | Next actions: still yours, a verb, a context, a home
    t h2 | Review actions
    - j1
    + c3 ln > pg | Call the plumber
    w 2500
    say | ‹ Review takes you back to the list of steps.
    w 1200
    o o sb below
    w 1500
    o o sb below | Back to the list, any time
    w 4200
    - o`,
};
