/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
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
  "1.230.0#516": `
    cap | Catch up with an AI: a short review after
    say | Apply puts the AI's new lines on today's page.
    # One spotlight from the first callout to the end: it moves from part to
    # part, never back to everything. A part first, to read it, then its words,
    # 1.5 s + 0.3 s a word (callout and part). After a click it moves to the result.
    + pg col
    + h h > pg | Friday 27 November
    + hd ln > pg | ✦ Catch-up from AI · 14:05
    + a ln d1 > pg | Book the venue [[Office move]]
    + b ln d1 > pg | Client liked the draft [[Website refresh]]
    + c ln d1 > pg | Renew the parking permit
    w 2500
    o o hd right
    w 1500
    o o hd right | One heading: the AI wrote these
    w 4800
    o o a right
    w 1500
    o o a right | Linked to its project
    w 4500
    say | Then Quick asks about each line: something to do, or a note?
    o o a right
    c a +lit
    + ai chip acc > a | ✦ Written by AI
    + r row > pg
    + n btn > r | ✎ Just a note
    + t btn pri > r | ⚡ Something to do
    w 1500
    o o ai below | Says who wrote it
    w 3900
    o o t+a right
    w 1000
    o o t+a right | Makes this line a to-do
    w 5000
    p t
    - ai
    c a -lit +task
    o o a right
    w 1200
    c b +lit
    o o n+b right
    w 1000
    o o n+b right | Keeps this line as a note
    w 5000
    p n
    c b -lit
    o o b right
    w 1200
    c c +lit
    o o t+c right
    w 1200
    p t
    c c -lit +task
    o o c right
    w 1200
    say | Then each to-do gets only what it still lacks, such as a context.
    - r
    c c +lit
    + q col > pg
    + qq quiet > q | Where, or with what, can you do it?
    + r2 row > q
    + x chip ctx > r2 | @Phone
    + y chip ctx > r2 | @Errands
    o o q right
    w 1500
    o o q right | Only what is missing is asked
    w 4500
    p y
    + cc chip ctx > c | @Errands
    c c -lit
    o o c right
    w 1500
    say | It ends with what became of them.
    - q
    + s card > pg | 3 lines sorted: 2 to-dos, 1 note
    o o s above
    w 1500
    o o s above | A summary of what you sorted
    w 5100`,
  "1.229.0#527": `
    cap | Waiting for: + who
    say | A waiting-for that names nobody shows + who.
    + pg col
    + h h > pg | Waiting for
    + a ln task > pg | Quote from the printer
    + aw chip wait > a | Person A · 3 days
    + b ln task > pg | Reply on the offer
    + bw chip acc > b | + who
    w 2500
    o o b right
    w 1500
    o o bw+b right | Nobody is named: who owes it?
    w 4500
    p bw
    + m menu > pg | Waiting on whom?
    s m | top:54px;left:150px
    + mf field > m | Filter people
    + m1 item > m | Person A
    + m2 item > m | Person B
    + m3 item quiet > m | someone else…
    o o m right
    w 1500
    o o m right | Pick from your people, or type a name
    w 4800
    p m2
    - m
    - bw
    + bp chip wait > b | Person B
    say | The line names Person B and asks for no context.
    o o b right
    w 1200
    o o b right | Named on the line
    w 4000`,
  "1.228.0#523": `
    cap | Clarify, Quick: to do or note
    say | Quick shows each loose line in its day, lit up.
    # The day's outline, one line lit; two answers under it. Every press
    # comes right after a callout on that same part.
    + pg col
    + h h > pg | Monday 23 November
    + a ln dim > pg | Supplier meeting with Lars
    + b ln lit d1 > pg | New price list for the cold store
    + c ln dim d2 > pg | They want two quotes
    + r row > pg
    + n btn > r | ✎ Just a note
    + t btn pri > r | ⚡ Something to do
    w 1500
    o o b right
    w 1500
    o o b right | The line being asked about, in its day
    w 4200
    say | One question: something to do, or just a note?
    o o t below
    w 1500
    o o t below | Makes it a to do. You sort it later
    w 4200
    p t
    - o
    t b | ☐ New price list for the cold store
    c b -lit
    c c +lit -dim
    w 900
    o o c right
    w 1500
    o o c right | Then the next line is asked
    w 3600
    say | Click the words to change them.
    o o c right | Click the words to add to them
    w 3900
    p c
    - o
    ty c | , ours and Havbris
    w 1200
    say | Only something to know? Keep it as a note.
    o o n below
    w 1500
    o o n below | Stays on the day as it is
    w 3900
    p n
    - o
    c c -lit
    w 1500`,
};
